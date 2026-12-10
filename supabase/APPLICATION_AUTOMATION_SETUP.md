# Career and Training application email automation

The public Career and Training forms write to separate, RLS-protected tables. They do not enter the sales prospect pipeline. Each new submission should generate an internal administrator alert and an acknowledgement to the applicant.

**The repository code does not prove the live automation is deployed.** Complete and verify every step below in the connected Google and Supabase projects.

## 1. Confirm the application tables

In Supabase Dashboard → SQL Editor, run the complete contents of `application_forms.sql` if the two application tables and their policies have not already been created.

## 2. Configure the shared Google mailer

Use the same Google Apps Script project and Web App deployment described in `EMAIL_SETUP.md`.

The current `supabase/google-apps-script/Code.gs` reads the secret from Apps Script **Project Settings → Script Properties**, property name `MK_MAILER_SECRET`. The matching value must be stored in Supabase as `GOOGLE_APPS_SCRIPT_SECRET`.

If the Apps Script code changes, deploy a new version of the existing Web App deployment. Do not create a second mailer unless intentionally replacing the endpoint.

## 3. Deploy both Supabase Edge Functions

From the repository root:

```bash
supabase functions deploy prospect-email
supabase functions deploy application-email
```

Both functions use the existing Supabase Function Secrets:

- `WEBHOOK_SECRET`
- `GOOGLE_APPS_SCRIPT_URL`
- `GOOGLE_APPS_SCRIPT_SECRET`
- `ADMIN_NOTIFICATION_EMAIL`

The `config.toml` entries disable JWT verification for these database-webhook endpoints. Each function independently checks the `x-webhook-secret` header. Do not expose any secret in the website.

## 4. Configure the two application database webhooks

In Supabase Dashboard → Database → Webhooks, create or verify:

| Table | Event | Edge Function |
|---|---|---|
| `public.candidate_applications` | INSERT | `application-email` |
| `public.training_applications` | INSERT | `application-email` |

For both webhooks, use method `POST`, header `x-webhook-secret` with the exact `WEBHOOK_SECRET` value, and `Content-Type: application/json`.

Keep the existing `public.prospects` INSERT webhook connected to `prospect-email`. Do not replace it.

## 5. Access control

The application tables permit public INSERT only when consent is true. Only authenticated users listed in `public.admin_users` can SELECT application records. No public SELECT, UPDATE or DELETE policy is created.

## 6. Test Career and Training independently

Use clearly labelled test submissions and inboxes you can access. For each form, confirm:

1. The row appears in its matching Supabase table.
2. The administrator inbox receives an alert with the submitted details.
3. The applicant inbox receives the correct acknowledgement.
4. The message is not only in Spam.
5. Apps Script → **Executions** and Supabase Edge Function logs show successful processing.

The notification code uses a record-specific send-once guard to reduce duplicate messages during webhook retries. A successful Gmail send call means Gmail accepted the message for processing; it does not prove final inbox delivery.

The website success screen confirms database submission only. It is not a delivery receipt.