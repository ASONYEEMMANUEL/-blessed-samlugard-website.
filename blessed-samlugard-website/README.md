# Blessed Samlugard website

A Vercel-ready business site for Blessed Samlugard Global Ventures Nig. Ltd.

## Deploy free on Vercel

1. Create a GitHub repository and upload this folder.
2. In Vercel, select **Add New → Project**, then import the repository.
3. Leave the framework preset as **Other** and click **Deploy**.

## Connect the database and email

The part-request form stores every request in Supabase and emails a notification through Resend. Both offer free starter plans.

### 1. Create the database

1. Create a free project at [Supabase](https://supabase.com).
2. Open **SQL Editor**, create a new query, paste the contents of `supabase-schema.sql`, and click **Run**.
3. Go to **Project Settings → API** and copy the **Project URL** and the `service_role` key. Keep the service-role key private.

### 2. Set up the notification email

1. Create a free account at [Resend](https://resend.com) and verify a sending domain/email as prompted.
2. Create an API key under **API Keys**.

### 3. Add environment variables in Vercel

In the Vercel project, open **Settings → Environment Variables** and add these values for Production, Preview, and Development:

| Variable | Value |
| --- | --- |
| `SUPABASE_URL` | Your Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase `service_role` key |
| `RESEND_API_KEY` | Your Resend API key |
| `NOTIFICATION_EMAIL` | `blessedsamlugard1@gmail.com` |
| `SENDER_EMAIL` | A verified Resend sender, e.g. `Blessed Samlugard <requests@yourdomain.com>` |

Redeploy the project after saving the variables. Each request will then be saved in the `part_requests` table and sent to the notification email.
