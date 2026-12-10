# Activate website form email notifications

Contact and Business Growth & Discovery submissions are saved to the Supabase `prospects` table. This workflow sends an internal alert to the administrator and a receipt acknowledgement to the person who submitted the form.

## What is included

- `supabase/functions/prospect-email/index.ts`: authenticated Supabase webhook handler for Contact and Business Discovery.
- `supabase/google-apps-script/Code.gs`: Gmail sender that runs under your Google account.
- `supabase/config.toml`: Edge Function JWT configuration.

**Repository code alone does not activate email.** The Apps Script web app, Supabase Edge Function, function secrets and database webhook must all be configured in the live services.

## 1. Configure the Google mailer

1. Sign in to the Google account that should send Martinez Knight emails. The setup has previously used `martinezknightlimited@gmail.com`; use it only if you still control it.
2. Open [Google Apps Script](https://script.google.com/) and create a new project.
3. Replace the editor contents with the complete current `supabase/google-apps-script/Code.gs` file from this repository.
4. Open **Project Settings → Script Properties → Add script property**.
5. Set the property name to `MK_MAILER_SECRET` and its value to a long, random secret. Do not put the secret in the source code or share it.
6. Save the project.

## 2. Deploy the Google mailer

1. Select **Deploy → New deployment** and choose **Web app**.
2. Set **Execute as** to **Me**.
3. Set access to **Anyone**. The endpoint checks the private shared secret before sending messages.
4. Deploy and complete Google's authorisation prompts.
5. Copy the Web App URL ending in `/exec`. Keep it private.

If you change the Apps Script code later, create a new version through **Deploy → Manage deployments → Edit → New version → Deploy**. Keep the same deployment URL where possible.

## 3. Deploy the Supabase Edge Function

From the repository root, after installing the Supabase CLI and signing in:

```bash
supabase login
supabase link --project-ref fpzpjhlwnaatvvcwzntr
supabase functions deploy prospect-email
```

## 4. Configure Supabase Function Secrets

In Supabase Dashboard → Project → Edge Functions → Secrets, set:

| Secret | Value |
|---|---|
| `GOOGLE_APPS_SCRIPT_URL` | The Apps Script Web App URL ending in `/exec` |
| `GOOGLE_APPS_SCRIPT_SECRET` | The exact value of Apps Script property `MK_MAILER_SECRET` |
| `ADMIN_NOTIFICATION_EMAIL` | The administrator inbox for new-submission alerts |
| `WEBHOOK_SECRET` | A second, different long random secret for the database webhook |

Never put these values in frontend code, public repository files, or website environment variables.

## 5. Configure the prospects database webhook

In Supabase Dashboard → Database → Webhooks, create or verify this webhook:

- Name: `prospect-email-notifications`
- Table: `public.prospects`
- Event: **INSERT** only
- Type: **Supabase Edge Functions**
- Function: `prospect-email`
- Method: `POST`
- Header: `x-webhook-secret: [the exact WEBHOOK_SECRET value]`

Do not create a second active INSERT webhook for the same function/table combination unless you intend to send duplicate emails.

## 6. Test both public forms

Use clearly labelled test submissions and inboxes you can access. For each form, verify:

1. A row is created in Supabase Table Editor → `prospects`.
2. The administrator receives the internal alert.
3. The submitting email address receives the acknowledgement.
4. The internal alert contains the actual submitted fields and a working private-pipeline link.
5. The record appears in the private pipeline after administrator sign-in.

The notification code uses a record-specific send-once guard to reduce duplicate messages if Supabase retries a webhook. Gmail accepting a send request is not proof of final inbox delivery; inspect Inbox, Spam and Apps Script → **Executions**. Also inspect Supabase Edge Function logs if the database row exists but a message is missing.

The website's success screen confirms that the database accepted the submission. It does not claim that email has been delivered.

## Routes

- Contact: https://martinezknight.com/contact
- Business Growth & Discovery: https://martinezknight.com/business-discovery
- Private prospect pipeline: https://martinezknight.com/internal/prospects

The private pipeline still requires an authorised Supabase Auth account and the existing Row Level Security policies.