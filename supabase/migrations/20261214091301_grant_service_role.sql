-- Give the server (secret key = service_role) access to the app tables.
-- This project does not grant table privileges to API roles automatically, so without this
-- even the secret key gets "permission denied". anon and authenticated still get nothing.
grant usage on schema public to service_role;

grant select, insert, update, delete on table
  public.doctors, public.services, public.leads, public.bookings, public.faqs, public.clinic_settings
  to service_role;
