-- Columns so staff can manage all service and doctor content from /admin, not just names and prices.
-- Until now the long text, lists and photo sizes lived only in src/data/clinic.ts.

-- ---------- Services ----------
alter table public.services
  add column details      text    check (char_length(details) <= 2000),
  add column expect       jsonb   not null default '[]'::jsonb check (jsonb_typeof(expect) = 'array'),
  add column featured     boolean not null default false,       -- shown in the Home page preview
  add column image_width  integer check (image_width > 0),
  add column image_height integer check (image_height > 0),
  add column image_alt    text    check (char_length(image_alt) <= 200);

-- ---------- Doctors ----------
alter table public.doctors
  add column focus        text    check (char_length(focus) <= 200),
  add column bio          text    check (char_length(bio) <= 2000),
  add column treats       jsonb   not null default '[]'::jsonb check (jsonb_typeof(treats) = 'array'),
  add column photo_width  integer check (photo_width > 0),
  add column photo_height integer check (photo_height > 0),
  add column photo_alt    text    check (char_length(photo_alt) <= 200);

-- ---------- Copy the current website text into the new columns ----------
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
