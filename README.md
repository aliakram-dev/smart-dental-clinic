# Smile Care Dental

A website for a fictional dental clinic in Lahore, built as a portfolio project. Patients can browse treatments and prices, meet the dentists, read the FAQ and request an appointment from a phone in under a minute. Requests and chat call-backs are saved to a Supabase database.

> **Demo project.** The clinic, doctors, phone numbers, PMDC numbers and reviews are made up. Photos are from [Pexels](https://www.pexels.com).

![Home page on desktop](docs/screenshots/home-desktop.png)

<p>
  <img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" width="32%">
  <img src="docs/screenshots/doctors-mobile.png" alt="Doctors page on a phone" width="32%">
  <img src="docs/screenshots/prices-mobile.png" alt="Price list on a phone" width="32%">
</p>

## Features

- **Seven pages:** Home, Services, Doctors, Prices, FAQ, Contact and Book appointment.
- **Booking form** with checks as you type (no past dates, closed on Sundays, valid phone number). Requests are saved to the database, and the confirmation screen can send the same details to the clinic on WhatsApp.
- **Chat popup** that answers with a canned reply and asks once for a phone number, which is saved as a call-back lead.
- **Content from the database:** services, prices, doctors, FAQs, contact details, opening hours and the emergency text. Pages refresh at most once a minute, and fall back to built-in content if the database is unreachable.
- **Phone first:** a sticky Call / WhatsApp bar on phones, tap-to-call links and layouts checked from 320 px to 1440 px wide.
- **Accessible:** keyboard-friendly menus and forms, visible focus, error messages linked to their fields and screen reader labels.
- **Search engines:** page titles and descriptions, Open Graph tags, schema.org `Dentist` and `FAQPage` data, `sitemap.xml` and `robots.txt`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, Fraunces + Figtree fonts, Lucide icons |
| Database | Supabase (Postgres), managed with the Supabase CLI and SQL migrations |

## How the database is used

![Booking page](docs/screenshots/book-desktop.png)

The schema lives in [`supabase/migrations`](supabase/migrations) and the starting content in [`supabase/seed.sql`](supabase/seed.sql).

| Table | Holds |
| --- | --- |
| `services` | Treatments with lowest and highest price in PKR |
| `doctors` | Dentists with qualification, specialty and PMDC number |
| `faqs` | Questions and answers, in display order |
| `clinic_settings` | One row: phone, WhatsApp, address, opening hours, emergency text |
| `bookings` | Appointment requests, linked to a service and an optional doctor |
| `leads` | Phone numbers left in the chat |

**Security:**

- Row Level Security is on for every table, with no policies. The public API keys can't read or write anything.
- Only the website's server uses the secret key, through [`src/lib/supabase-server.ts`](src/lib/supabase-server.ts). That file imports `server-only`, so the build fails if browser code ever imports it.
- Bookings and leads are saved by Server Actions ([`src/app/actions`](src/app/actions)), which check every field again on the server, matching the database's own checks.
- The booking form has a hidden field that catches spam bots.

## Run it locally

You need Node.js 20.9 or newer and a free [Supabase](https://supabase.com) project.

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in both values. They're under **Project Settings → API** in the Supabase dashboard:

   ```bash
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_...
   ```

3. Create the tables and add the starting content:

   ```bash
   npx supabase login
   npx supabase link --project-ref your-project-ref
   npx supabase db push --remote --include-seed
   ```

4. Start the site at http://localhost:3000:

   ```bash
   npm run dev
   ```

Without the database the site still runs, using the built-in content from `src/data/clinic.ts`. Bookings can't be saved in that case.

## Project structure

```
src/
  app/            Pages, metadata, sitemap, robots and Server Actions
  components/     Page sections and shared UI
  data/clinic.ts  Page text and fallback content
  lib/            Supabase client, data loading and phone number helpers
supabase/
  migrations/     Database schema
  seed.sql        Starting content
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
