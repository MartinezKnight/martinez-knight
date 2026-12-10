/**
 * Martinez Knight notification mailer.
 * Deploy as a Web App that executes as your Google account.
 *
 * Set MK_MAILER_SECRET in Apps Script Project Settings > Script Properties.
 * The secret must match GOOGLE_APPS_SCRIPT_SECRET in Supabase Edge Function Secrets.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const sharedSecret = PropertiesService.getScriptProperties().getProperty("MK_MAILER_SECRET");
    if (!sharedSecret || data.secret !== sharedSecret) return json({ success: false, error: "Unauthorized" });

    if (!data.adminEmail || !data.prospectEmail || !data.recordId) {
      return json({ success: false, error: "Missing recipient or record identifier" });
    }

    const adminAccepted = sendOnce(
      `mk_admin_${data.recordId}`,
      data.adminEmail,
      data.adminSubject || `New website submission: ${data.recordId}`,
      data.internalText || "A new website form submission has been received.",
      data.internalHtml || "",
      data.prospectEmail
    );
    const acknowledgementAccepted = sendOnce(
      `mk_ack_${data.recordId}`,
      data.prospectEmail,
      data.acknowledgementSubject || "We have received your submission | Martinez Knight",
      data.acknowledgementText || "Thank you. We have received your submission and will review it.",
      data.acknowledgementHtml || "",
      data.adminEmail
    );

    return json({
      success: adminAccepted && acknowledgementAccepted,
      adminAccepted,
      acknowledgementAccepted,
    });
  } catch (error) {
    console.error(error);
    return json({ success: false, error: String(error) });
  } finally {
    try { lock.releaseLock(); } catch (_) { /* lock was not acquired */ }
  }
}

function sendOnce(key, recipient, subject, body, htmlBody, replyTo) {
  const cache = CacheService.getScriptCache();
  if (cache.get(key) === "sent") return true;

  GmailApp.sendEmail(recipient, subject, body, {
    htmlBody: htmlBody || body,
    name: "Martinez Knight",
    replyTo: replyTo,
  });
  // Cache briefly to suppress immediate webhook retries without growing Script Properties forever.
  // Gmail accepting the message does not prove final inbox delivery.
  cache.put(key, "sent", 21600);
  return true;
}

function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}