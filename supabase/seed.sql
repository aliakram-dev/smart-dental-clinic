-- Seed data for Smile Care Dental (DEMO – fictional business).
-- Copied from src/data/clinic.ts. Leads and bookings are not seeded.
-- Every insert skips rows that already exist, so running it again adds no duplicates.

-- Doctors (PMDC numbers are demo values)
insert into public.doctors (slug, name, qualification, specialty, pmdc_number, photo_url, sort_order)
values
  ('ayesha-khan', 'Dr. Ayesha Khan', 'BDS, FCPS (Orthodontics)', 'Orthodontist', '12345-D', '/assets/doctor-ayesha.jpg', 1),
  ('hamza-raza', 'Dr. Hamza Raza', 'BDS', 'General Dentist', '67890-D', '/assets/doctor-hamza.jpg', 2)
on conflict (slug) do nothing;

-- Services (PKR). Fixed price: max = min. "From" price: max is null.
insert into public.services (slug, name, description, price_min, price_max, image_url, sort_order)
values
  ('checkup', 'Dental checkup & consultation', 'A full exam of your teeth and gums with a clear treatment plan.', 1500, 1500, '/assets/service-checkup.jpg', 1),
  ('scaling', 'Scaling & polishing', 'Removes plaque and stains to keep your gums healthy.', 4000, 4000, '/assets/service-scaling.jpg', 2),
  ('filling', 'Tooth filling', 'Repairs cavities with tooth-coloured fillings that blend in.', 3500, 6000, '/assets/service-filling.jpg', 3),
  ('root-canal', 'Root canal treatment', 'Saves an infected tooth and relieves pain, under local anaesthesia.', 15000, 25000, '/assets/service-root-canal.jpg', 4),
  ('extraction', 'Tooth extraction', 'Gentle removal of damaged or wisdom teeth, with aftercare advice.', 3000, 8000, '/assets/service-extraction.jpg', 5),
  ('whitening', 'Teeth whitening', 'Brightens your smile by several shades in a single visit.', 20000, 20000, '/assets/service-whitening.jpg', 6),
  ('braces', 'Braces', 'Straightens teeth and corrects your bite, planned by our orthodontist.', 80000, null, '/assets/service-braces.jpg', 7)
on conflict (slug) do nothing;

-- FAQs, in the order shown on the FAQ page
insert into public.faqs (question, answer, sort_order)
values
  ('Do I need to book an appointment?', 'Booking ahead is best. Send a request with the booking form or on WhatsApp and we will confirm your time slot.', 1),
  ('What are your opening hours?', 'Monday to Saturday, 10:00 AM to 9:00 PM. The clinic is closed on Sundays.', 2),
  ('How much does a checkup cost?', 'A dental checkup and consultation costs PKR 1,500. Your dentist explains any treatment you need and its price before anything starts.', 3),
  ('Which payment methods do you accept?', 'Cash, debit and credit cards, JazzCash, Easypaisa and bank transfer. Braces can be paid in monthly instalments. (Demo payment details.)', 4),
  ('Is root canal treatment painful?', 'It is done under local anaesthetic, so most patients feel pressure rather than pain. Tell your dentist if you feel nervous and they will take it slowly.', 5),
  ('What should I do in a dental emergency?', 'Call the clinic right away. During opening hours we keep time free to see emergencies the same day.', 6),
  ('Where is the clinic?', 'We are in Gulberg III, Lahore. The Contact page has the map and a link for directions.', 7)
on conflict (question) do nothing;

-- Clinic settings: the single row (id = 1)
insert into public.clinic_settings (id, phone, whatsapp, address, timings, emergency_text)
values (
  1,
  '+923000000000',
  '+923000000000',
  'Gulberg III, Lahore, Pakistan',
  '[
    {"days": "Monday – Saturday", "hours": "10:00 AM – 9:00 PM"},
    {"days": "Sunday", "hours": "Closed"}
  ]'::jsonb,
  'Call us straight away. During opening hours we keep time free to see emergencies the same day.'
)
on conflict (id) do nothing;
