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

-- ---------- Long text, lists and photo sizes (columns added in the manage_content migration) ----------
update public.services set details = $t$Your dentist examines your teeth, gums and bite, checks for cavities and gum problems, and talks you through anything that needs attention. You leave with a clear plan and a written price for any treatment.$t$, expect = $t$["Full examination of teeth and gums","Discussion of any pain or concerns","Treatment plan with prices before anything starts"]$t$::jsonb, featured = true,
  image_width = 1600, image_height = 1067, image_alt = $t$Dentist checking a smiling patient's teeth with a mouth mirror$t$
where slug = $t$checkup$t$;

update public.services set details = $t$Hardened plaque (tartar) is removed from above and just below the gum line, then your teeth are polished to remove surface stains. Regular cleaning helps prevent gum disease and bad breath.$t$, expect = $t$["Removal of tartar and plaque","Polishing to lift surface stains","Advice on brushing and flossing at home"]$t$::jsonb, featured = false,
  image_width = 1600, image_height = 1067, image_alt = $t$Gloved hand holding a dental scaler used to clean teeth$t$
where slug = $t$scaling$t$;

update public.services set details = $t$The decayed part of the tooth is gently removed and the space is filled with tooth-coloured material, so the tooth is strong again and the filling blends in with your smile.$t$, expect = $t$["Local anaesthetic so you stay comfortable","Tooth-coloured filling material","Usually completed in one visit"]$t$::jsonb, featured = false,
  image_width = 1600, image_height = 1067, image_alt = $t$Curing light setting a tooth filling while the patient wears protective glasses$t$
where slug = $t$filling$t$;

update public.services set details = $t$When the nerve inside a tooth is infected, root canal treatment cleans and seals the inside of the tooth. It relieves the pain and lets you keep your natural tooth instead of losing it.$t$, expect = $t$["Done under local anaesthesia","Infection cleaned out and the canals sealed","Usually one to two visits, depending on the tooth"]$t$::jsonb, featured = true,
  image_width = 1600, image_height = 1067, image_alt = $t$Dentist showing a patient their dental X-ray on a tablet$t$
where slug = $t$root-canal$t$;

update public.services set details = $t$If a tooth is too damaged to save, or a wisdom tooth is causing problems, it can be removed gently under local anaesthesia. You get clear aftercare instructions to help you heal quickly.$t$, expect = $t$["Numbing before the procedure","Gentle removal of the tooth","Written aftercare instructions"]$t$::jsonb, featured = false,
  image_width = 1600, image_height = 1067, image_alt = $t$Sterile dental instruments and tooth models laid out on a blue cloth$t$
where slug = $t$extraction$t$;

update public.services set details = $t$A professional whitening treatment lightens stains from tea, coffee and age. Your dentist checks your teeth first to make sure whitening is safe for you.$t$, expect = $t$["Check-up first to confirm whitening is suitable","Gums protected during treatment","Noticeably brighter smile in one session"]$t$::jsonb, featured = false,
  image_width = 1600, image_height = 1067, image_alt = $t$Dentist matching a patient's tooth colour with a shade guide$t$
where slug = $t$whitening$t$;

update public.services set details = $t$Braces gradually move teeth into the right position to straighten your smile and correct your bite. Our orthodontist plans your treatment and adjusts your braces at regular visits.$t$, expect = $t$["Assessment and treatment plan by our orthodontist","Regular adjustment visits","Retainer advice once treatment ends"]$t$::jsonb, featured = true,
  image_width = 1600, image_height = 1067, image_alt = $t$Dentist adjusting braces on a teeth model$t$
where slug = $t$braces$t$;

update public.doctors set focus = $t$Braces & aligners$t$, bio = $t$Dr. Ayesha Khan is our orthodontist. She plans and manages braces and aligner treatment, and takes time at every visit to show you how your teeth are moving and what comes next.$t$, treats = $t$["Braces","Aligners","Bite correction"]$t$::jsonb,
  photo_width = 3897, photo_height = 5845, photo_alt = $t$Portrait of Dr. Ayesha Khan, orthodontist$t$
where slug = $t$ayesha-khan$t$;

update public.doctors set focus = $t$Fillings, root canals & checkups$t$, bio = $t$Dr. Hamza Raza is our general dentist. He looks after everyday dental care, from routine checkups to fillings and root canal treatment, with a calm, gentle approach for nervous patients.$t$, treats = $t$["Dental checkups","Fillings","Root canal treatment"]$t$::jsonb,
  photo_width = 4000, photo_height = 6000, photo_alt = $t$Portrait of Dr. Hamza Raza, general dentist$t$
where slug = $t$hamza-raza$t$;
