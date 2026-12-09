# Neon availability setup

1. Set DATABASE_URL to your Neon Postgres connection string in the server environment. Keep it out of dist and source control.
2. Run npm ci, then npm run db:setup with DATABASE_URL available. This creates the batch_availability table without modifying existing tables.
3. In Google Cloud, create an OAuth web client. Add the actual deployed website origin under Authorized JavaScript origins.
4. In Vercel, set DATABASE_URL and GOOGLE_CLIENT_ID, then deploy.
5. Open /admin.html on the deployed website. Click the Google sign-in button and use shinsei.enterprises@gmail.com or abhinavvamsi2004@gmail.com.
6. Select a month, load its current count, enter remaining batches and save.

A batch holds 1–4 participants. Counts are shared across program durations. Enquiries do not reserve or decrement batches. Administrators update counts after confirmed bookings or cancellations. Zero means full. Unconfigured months show availability awaiting confirmation.

The API validates the Google token and administrator email on every write. The Neon connection stays on the server. Static file previews cannot run the API. Database creation and live sign-in must be verified after credentials are configured.

Saving replaces the current count, so administrators should coordinate simultaneous edits.
