-- Smile Care Dental: initial schema.
-- Tables for leads, bookings, doctors, services, FAQs and clinic settings,
-- plus a public storage bucket for photos.
--
-- Security model: Row Level Security is ON for every table with NO policies,
-- and the anon/authenticated roles have no table privileges. Only the server,
-- using the secret key (which bypasses RLS), can read or write.

-- ---------------------------------------------------------------------------
-- Helper: keep updated_at current on every UPDATE
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = '' -- fixed search_path so the function can't be hijacked by other schemas
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Nobody calls this directly; it only runs as a trigger.
revoke execute on function public.set_updated_at() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- doctors: dentists shown on the website
-- ---------------------------------------------------------------------------
create table public.doctors (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,                       -- used in links like /book?doctor=ayesha-khan
  name          text not null check (char_length(name) between 2 and 100),
  qualification text not null,                              -- e.g. "BDS, FCPS (Orthodontics)"
  specialty     text not null,                              -- e.g. "Orthodontist"
  pmdc_number   text unique,                                -- Pakistan Medical & Dental Council registration
  photo_url     text,
  is_active     boolean not null default true,              -- hide a doctor without deleting history
  sort_order    int not null default 0,                     -- display order on the site
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- services: treatments and their prices (PKR)
-- ---------------------------------------------------------------------------
create table public.services (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,                         -- used in links like /book?service=root-canal
  name        text not null check (char_length(name) between 2 and 100),
  description text not null,
  price_min   int not null check (price_min >= 0),
  -- Fixed price: price_max = price_min. "From X": price_max is null. A range: price_max > price_min.
  price_max   int check (price_max is null or price_max >= price_min),
  image_url   text,
  is_active   boolean not null default true,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- leads: enquiries from the chatbot or the contact form
-- ---------------------------------------------------------------------------
create table public.leads (
  id         uuid primary key default gen_random_uuid(),
  name       text check (char_length(name) between 2 and 100), -- nullable: a chat visitor may not give a name
  phone      text not null check (phone ~ '^\+?[0-9]{10,15}$'),  -- digits only, optional leading +
  message    text check (char_length(message) <= 500),
  source     text not null check (source in ('chat', 'form')),
  status     text not null default 'new'
             check (status in ('new', 'contacted', 'booked', 'closed')),
  created_at timestamptz not null default now()
);

-- Staff view: newest leads per status first.
create index leads_status_created_at_idx on public.leads (status, created_at desc);

-- ---------------------------------------------------------------------------
-- bookings: appointment requests from the booking form
-- ---------------------------------------------------------------------------
create table public.bookings (
  id             uuid primary key default gen_random_uuid(),
  name           text not null check (char_length(name) between 2 and 100),
  phone          text not null check (phone ~ '^\+?[0-9]{10,15}$'),
  -- A service with bookings can't be deleted (deactivate it with is_active instead).
  service_id     uuid not null references public.services (id) on delete restrict,
  -- Null means "no preference". If a doctor is deleted, their bookings stay with no doctor.
  doctor_id      uuid references public.doctors (id) on delete set null,
  preferred_date date not null,
  preferred_time text not null,                             -- time slot label from the form
  notes          text check (char_length(notes) <= 500),
  status         text not null default 'pending'
                 check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at     timestamptz not null default now()
);

-- Staff view: bookings per status in date order.
create index bookings_status_preferred_date_idx on public.bookings (status, preferred_date);
-- Foreign key lookups (Postgres doesn't index these automatically).
create index bookings_service_id_idx on public.bookings (service_id);
create index bookings_doctor_id_idx on public.bookings (doctor_id);

-- ---------------------------------------------------------------------------
-- faqs: questions and answers for the FAQ page
-- ---------------------------------------------------------------------------
create table public.faqs (
  id         uuid primary key default gen_random_uuid(),
  question   text not null unique check (char_length(question) <= 200), -- unique so the seed can't duplicate
  answer     text not null check (char_length(answer) <= 1000),
  is_active  boolean not null default true,
  sort_order int not null default 0
);

-- ---------------------------------------------------------------------------
-- clinic_settings: contact details and hours, exactly one row
-- ---------------------------------------------------------------------------
create table public.clinic_settings (
  id             int primary key default 1 check (id = 1), -- the check makes a second row impossible
  phone          text check (phone ~ '^\+?[0-9]{10,15}$'),
  whatsapp       text check (whatsapp ~ '^\+?[0-9]{10,15}$'),
  address        text,
  timings        jsonb not null default '[]'::jsonb,        -- [{ "days": "...", "hours": "..." }]
  emergency_text text,
  updated_at     timestamptz not null default now()
);

create trigger clinic_settings_set_updated_at
  before update on public.clinic_settings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Lock every table down: RLS on, no policies, no grants for public roles
-- ---------------------------------------------------------------------------
alter table public.doctors         enable row level security;
alter table public.services        enable row level security;
alter table public.leads           enable row level security;
alter table public.bookings        enable row level security;
alter table public.faqs            enable row level security;
alter table public.clinic_settings enable row level security;

-- Extra layer: even if a policy were added by mistake, the public API roles have no table access.
revoke all on table
  public.doctors, public.services, public.leads, public.bookings, public.faqs, public.clinic_settings
  from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Storage: public bucket for doctor and service photos
-- ---------------------------------------------------------------------------
-- Public = anyone can view a file by its URL. Uploads still need the secret key (no storage policies).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'clinic-images',
  'clinic-images',
  true,
  5242880,                                                 -- 5 MB per file
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;
