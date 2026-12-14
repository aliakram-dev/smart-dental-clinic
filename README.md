# Smile Care Dental

A website for a fictional dental clinic in Lahore, built as a portfolio project. Patients can browse treatments and prices, meet the dentists, read the FAQ and request an appointment from a phone in under a minute. Requests and chat call-backs are saved to a Supabase database, the front desk gets an email for each one, and staff manage them on a password-protected admin page.

> **Demo project.** The clinic, doctors, phone numbers, PMDC numbers and reviews are made up. Photos are from [Pexels](https://www.pexels.com).

![Home page on desktop](docs/screenshots/home-desktop.png)

<p>
  <img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" width="32%">
  <img src="docs/screenshots/doctors-mobile.png" alt="Doctors page on a phone" width="32%">
  <img src="docs/screenshots/prices-mobile.png" alt="Price list on a phone" width="32%">
</p>

## Features

- **Eight public pages:** Home, Services, Doctors, Prices, FAQ, Contact, Book appointment and Privacy policy.
- **Booking form** with checks as you type (no past dates, closed on Sundays, valid phone number). Requests are saved to the database, and the confirmation screen can send the same details to the clinic on WhatsApp.
- **Chat assistant** that answers questions about prices, treatments, opening hours, location, dentists and emergencies from the clinic's own data (rule-based, no AI and no running cost). When it can't answer, it offers a call-back, and a phone number typed in the chat is saved as a lead.
- **Email alerts:** the front desk gets an email for every booking and call-back request, sent through [Resend](https://resend.com).
- **Staff admin (`/admin`):** staff sign in with Supabase Auth and see bookings and call-backs by status, with one-click Confirm, Cancel, Mark visited and Call / WhatsApp buttons.
- **Content manager:** staff add and edit treatments (prices, "What to expect", photo) and dentists (bio, PMDC number, photo), hide either without losing past bookings, and add or remove staff logins. Changes show on the site straight away.
- **Content from the database:** services, prices, doctors, FAQs, contact details, opening hours and the emergency text. Pages refresh at most once a minute, and fall back to built-in content if the database is unreachable.
- **Phone first:** a sticky Call / WhatsApp bar on phones, tap-to-call links and layouts checked from 320 px to 1440 px wide.
- **Accessible:** keyboard-friendly menus and forms, visible focus, error messages linked to their fields and screen reader labels.
- **Search engines:** page titles and descriptions, Open Graph tags, schema.org `Dentist` and `FAQPage` data, `sitemap.xml` and `robots.txt`.
- **Checked:** Lighthouse scores 100 for accessibility, best practices and SEO on every page tested; performance 99–100 on desktop and 73–84 on Lighthouse's slow-phone simulation. ESLint (Next.js Core Web Vitals and TypeScript rules) passes with no problems.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React 19 |
| Language | TypeScript 6 |
| Styling | Tailwind CSS 4, Fraunces + Figtree fonts, Lucide icons |
| Database | Supabase (Postgres), managed with the Supabase CLI and SQL migrations |
| Auth | Supabase Auth with `@supabase/ssr` cookies, refreshed in `src/proxy.ts` |
| Email | Resend REST API |
| Quality | ESLint (`eslint-config-next`), Lighthouse |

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
| `staff` | Email addresses allowed into `/admin` |
| `rate_limits` | Request counts per visitor, for spam protection |

**Security:**

- Row Level Security is on for every table, with no policies. The public API keys can't read or write anything.
- Only the website's server uses the secret key, through [`src/lib/supabase-server.ts`](src/lib/supabase-server.ts). That file imports `server-only`, so the build fails if browser code ever imports it.
- Bookings and leads are saved by Server Actions ([`src/app/actions`](src/app/actions)), which check every field again on the server, matching the database's own checks.
- **Spam protection:** each visitor may send 5 bookings an hour, 3 call-backs an hour, 30 chat messages in 10 minutes and 10 staff login attempts in 15 minutes. Visitors are told apart by a hash of their IP address; the address itself is never stored. The booking form also has a hidden field that catches bots.
- **Admin access:** a Supabase account alone isn't enough. The email must be confirmed and listed in the `staff` table, and every admin page and action checks this on the server.

## Run it locally

You need Node.js 20.9 or newer and a free [Supabase](https://supabase.com) project.

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill it in. The Supabase values are under **Project Settings → API Keys** in the Supabase dashboard; the email settings are optional:

   ```bash
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_...
   SUPABASE_PUBLISHABLE_KEY=sb_publishable_...   # staff login
   RESEND_API_KEY=re_...                         # email alerts
   ALERT_EMAIL_TO=you@example.com
   ```

3. Create the tables and add the starting content:

   ```bash
   npx supabase login
   npx supabase link --project-ref your-project-ref
   npx supabase db push --remote --include-seed
   ```

4. Add a staff login: in the Supabase dashboard go to **Authentication → Users → Add user**, create a user with **Auto Confirm User** ticked, then let that email into the admin (SQL Editor):

   ```sql
   insert into public.staff (email, name) values ('you@example.com', 'Your Name');
   ```

5. Start the site at http://localhost:3000 (staff sign in at http://localhost:3000/admin):

   ```bash
   npm run dev
   ```

Without the database the site still runs, using the built-in content from `src/data/clinic.ts`. Bookings can't be saved in that case.

## Managing the site

Everything below is done in the admin, no code or database access needed.

| Task | Where | Notes |
|---|---|---|
| Add or edit a treatment | **Services** | Fixed price, range or "From" price. Photos are shrunk in the browser (max 2000 px, WebP) and stored in the `clinic-images` bucket |
| Stop offering a treatment | **Services → Hide** | It leaves the site, booking form and chat; old bookings keep its name |
| Add or edit a dentist | **Doctors** | Shows on the Home and Doctors pages and in the booking form |
| Add a staff member | **Staff** | Creates their login with a password you choose (8+ characters) and gives them access |
| Remove a staff member | **Staff → Remove** | Deletes their login. You can't remove yourself, so there is always someone left |

## Deploy to Vercel

1. Push the repository to GitHub and import it at [vercel.com/new](https://vercel.com/new).
2. In **Settings → Environment Variables**, add the same values as in `.env.local`.
3. Deploy. The sitemap, canonical links and search data use the Vercel production address automatically; set `SITE_URL` if you add your own domain.

## Project structure

```
src/
  app/(site)/     Public pages, sharing the navbar, footer and chat
  app/admin/      Staff login, requests, services, doctors and staff pages
  app/actions/    Server Actions: booking, chat, call-backs, admin
  proxy.ts        Keeps staff sessions fresh on /admin
  components/     Page sections and shared UI
  data/clinic.ts  Page text and fallback content
  lib/            Supabase clients, data loading, chat answers, rate limits, email alerts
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
| `npm run lint` | Check the code with ESLint |
