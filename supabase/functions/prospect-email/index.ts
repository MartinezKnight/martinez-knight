// Supabase Database Webhook handler: forwards a new prospect to a private Google Apps Script mailer.
const corsHeaders = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type, x-webhook-secret", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const clean = (value: unknown) => String(value ?? "").trim() || "Not provided";
const html = (value: unknown) => clean(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] as string);
const display = (value: unknown) => Array.isArray(value) ? value.map(clean).join(", ") : clean(value);
const humanize = (value: string) => value.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: corsHeaders });

  const webhookSecret = Deno.env.get("WEBHOOK_SECRET");
  if (!webhookSecret || request.headers.get("x-webhook-secret") !== webhookSecret) {
    return new Response("Unauthorized", { status: 401, headers: corsHeaders });
  }

  const mailerUrl = Deno.env.get("GOOGLE_APPS_SCRIPT_URL");
  const mailerSecret = Deno.env.get("GOOGLE_APPS_SCRIPT_SECRET");
  const adminEmail = Deno.env.get("ADMIN_NOTIFICATION_EMAIL");
  if (!mailerUrl || !mailerSecret || !adminEmail) {
    return new Response("Email service is not fully configured.", { status: 503, headers: corsHeaders });
  }

  try {
    const payload = await request.json();
    if (payload.type !== "INSERT" || payload.table !== "prospects" || payload.schema !== "public") {
      return new Response("Ignored event.", { status: 200, headers: corsHeaders });
    }

    const lead = payload.record ?? {};
    if (!lead.id || !lead.business_name || !lead.email) return new Response("Invalid prospect record.", { status: 400, headers: corsHeaders });

    const form = lead.form_data ?? {};
    const isContactEnquiry = String(lead.source ?? "").toLowerCase().includes("contact form");
    const submissionLabel = isContactEnquiry ? "contact enquiry" : "business discovery submission";
    const contactForm = form.contactForm ?? {};
    const dashboardUrl = "https://martinezknight.com/internal/prospects";
    const email = String(lead.email).trim();

    const details = isContactEnquiry
      ? [
          ["Enquiry type", form.mainPriority],
          ["Company / organisation", lead.business_name],
          ["Contact", lead.contact_name],
          ["Email", email],
          ["Phone", lead.phone],
          ["Service / area of interest", form.mainPriority],
          ["Message", contactForm.message],
          ["Original source", lead.source],
        ]
      : [
          ["Business", lead.business_name],
          ["Contact", lead.contact_name],
          ["Email", email],
          ["Phone", lead.phone],
          ["Industry", lead.industry],
          ["Location", lead.location],
          ...Object.entries(form)
            .filter(([key]) => !["consent", "contactForm"].includes(key))
            .map(([key, value]) => [humanize(key), display(value)]),
        ];

    const detailText = details.map(([label, value]) => `${label}: ${clean(value)}`);
    const detailHtml = details.map(([label, value]) => `<p><strong>${html(label)}:</strong> ${html(value)}</p>`).join("");
    const internalText = [
      `A new ${submissionLabel} has been submitted.`, "",
      ...detailText, "",
      `Review this record in the private prospect pipeline: ${dashboardUrl}`,
    ].join("\n");
    const internalHtml = `<h2>New ${html(submissionLabel)}</h2>${detailHtml}<p><a href="${dashboardUrl}">Open the private prospect pipeline</a></p>`;

    const acknowledgementText = [
      `Hello ${clean(lead.contact_name)},`, "",
      isContactEnquiry
        ? "Thank you for contacting Martinez Knight. We have received your enquiry and our team will review your message and respond using the contact details you provided."
        : "Thank you for taking the time to share information about your business with Martinez Knight. We have received your business discovery submission. Our team will review the information and get back to you through your preferred contact channel to discuss relevant next steps.",
      "", "Thank you for considering Martinez Knight.", "", "Regards,", "Martinez Knight",
    ].join("\n");
    const acknowledgementHtml = `<p>Hello ${html(lead.contact_name)},</p><p>${isContactEnquiry
      ? "Thank you for contacting Martinez Knight. We have received your enquiry and our team will review your message and respond using the contact details you provided."
      : "Thank you for taking the time to share information about your business with Martinez Knight. We have received your business discovery submission. Our team will review the information and get back to you through your preferred contact channel to discuss relevant next steps."}</p><p>Thank you for considering Martinez Knight.</p><p>Regards,<br><strong>Martinez Knight</strong></p>`;

    const response = await fetch(mailerUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: mailerSecret,
        recordId: lead.id,
        adminEmail,
        prospectEmail: email,
        adminSubject: isContactEnquiry ? `New website enquiry: ${clean(lead.contact_name)}` : `New business discovery: ${clean(lead.business_name)}`,
        acknowledgementSubject: isContactEnquiry ? "We have received your enquiry | Martinez Knight" : "Thank you for sharing your business goals | Martinez Knight",
        internalText, internalHtml, acknowledgementText, acknowledgementHtml,
      }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success !== true || result.adminAccepted !== true || result.acknowledgementAccepted !== true) {
      console.error("Prospect email service did not accept both messages:", JSON.stringify(result));
      return new Response("One or more email notifications were not accepted. The prospect record remains saved.", { status: 502, headers: corsHeaders });
    }

    return new Response(JSON.stringify({ success: true, adminAccepted: true, acknowledgementAccepted: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Prospect email handler failed:", error instanceof Error ? error.message : "Unknown error");
    return new Response("Unable to process prospect notification.", { status: 500, headers: corsHeaders });
  }
});