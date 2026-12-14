"use client";

import Link from "next/link";
import { saveDoctor } from "@/app/actions/content";
import { buttonPrimary, buttonSecondary } from "../ui";
import FormMessage from "./FormMessage";
import PhotoField from "./PhotoField";
import { Checkbox } from "./ServiceForm";
import { adminCard, adminField, adminHint, adminLabel } from "./styles";
import { useSaveForm } from "./useSaveForm";

export type DoctorInitial = {
  id: string;
  slug: string;
  name: string;
  qualification: string;
  specialty: string;
  pmdc_number: string;
  focus: string;
  bio: string;
  treats: string[];
  sort_order: number;
  is_active: boolean;
  photo_url: string | null;
  photo_alt: string;
};

/** Add or edit a dentist: everything the Doctors page, Home page and booking form show. */
export default function DoctorForm({ doctor }: { doctor?: DoctorInitial }) {
  const { state, pending, onSubmit } = useSaveForm(saveDoctor);

  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <FormMessage state={state} />
      {doctor && <input type="hidden" name="id" value={doctor.id} />}

      <fieldset className={adminCard}>
        <legend className="font-serif text-2xl text-ink">Dentist</legend>

        <label htmlFor="name" className={`${adminLabel} mt-5`}>
          Name <span className="text-red-700">*</span>
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          defaultValue={doctor?.name}
          placeholder="e.g. Dr. Sara Malik"
          className={adminField}
        />

        {!doctor && (
          <>
            <label htmlFor="slug" className={`${adminLabel} mt-5`}>
              Web name
            </label>
            <input
              id="slug"
              name="slug"
              maxLength={60}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              placeholder="e.g. sara-malik"
              aria-describedby="slug-hint"
              className={adminField}
            />
            <p id="slug-hint" className={adminHint}>
              Used in links like /book?doctor=sara-malik. Leave empty to make one from the name. It can&apos;t be changed
              later.
            </p>
          </>
        )}

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="qualification" className={adminLabel}>
              Qualification <span className="text-red-700">*</span>
            </label>
            <input
              id="qualification"
              name="qualification"
              required
              maxLength={150}
              defaultValue={doctor?.qualification}
              placeholder="e.g. BDS, FCPS"
              className={adminField}
            />
          </div>
          <div>
            <label htmlFor="specialty" className={adminLabel}>
              Specialty <span className="text-red-700">*</span>
            </label>
            <input
              id="specialty"
              name="specialty"
              required
              maxLength={100}
              defaultValue={doctor?.specialty}
              placeholder="e.g. General Dentist"
              className={adminField}
            />
          </div>
          <div>
            <label htmlFor="pmdc_number" className={adminLabel}>
              PMDC number
            </label>
            <input id="pmdc_number" name="pmdc_number" maxLength={30} defaultValue={doctor?.pmdc_number} className={adminField} />
          </div>
        </div>

        <label htmlFor="focus" className={`${adminLabel} mt-5`}>
          Focus
        </label>
        <input
          id="focus"
          name="focus"
          maxLength={200}
          defaultValue={doctor?.focus}
          placeholder="e.g. Braces, aligners and children's teeth"
          aria-describedby="focus-hint"
          className={adminField}
        />
        <p id="focus-hint" className={adminHint}>
          One line shown under their name on the Home page.
        </p>

        <label htmlFor="bio" className={`${adminLabel} mt-5`}>
          About
        </label>
        <textarea id="bio" name="bio" rows={5} maxLength={2000} defaultValue={doctor?.bio} className={`${adminField} resize-y`} />

        <label htmlFor="treats" className={`${adminLabel} mt-5`}>
          Treatments they do
        </label>
        <textarea
          id="treats"
          name="treats"
          rows={4}
          defaultValue={doctor?.treats.join("\n")}
          aria-describedby="treats-hint"
          className={`${adminField} resize-y`}
        />
        <p id="treats-hint" className={adminHint}>
          One per line, up to 12.
        </p>
      </fieldset>

      <fieldset className={adminCard}>
        <legend className="font-serif text-2xl text-ink">Photo</legend>
        <div className="mt-4">
          <PhotoField currentSrc={doctor?.photo_url} currentAlt={doctor?.photo_alt} />
        </div>
        <label htmlFor="photo_alt" className={`${adminLabel} mt-5`}>
          Photo description
        </label>
        <input
          id="photo_alt"
          name="photo_alt"
          maxLength={200}
          defaultValue={doctor?.photo_alt}
          placeholder="e.g. Portrait of Dr. Sara Malik in the clinic"
          className={adminField}
        />
      </fieldset>

      <fieldset className={adminCard}>
        <legend className="font-serif text-2xl text-ink">Display</legend>
        <label htmlFor="sort_order" className={`${adminLabel} mt-4`}>
          Order
        </label>
        <input
          id="sort_order"
          name="sort_order"
          inputMode="numeric"
          pattern="[0-9]+"
          defaultValue={doctor?.sort_order ?? 100}
          aria-describedby="order-hint"
          className={`${adminField} max-w-40`}
        />
        <p id="order-hint" className={adminHint}>
          Lower numbers come first.
        </p>
        <Checkbox name="is_active" label="Show on the website" defaultChecked={doctor?.is_active ?? true} />
      </fieldset>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={pending} className={`${buttonPrimary} disabled:cursor-wait disabled:opacity-80`}>
          {pending ? "Saving…" : doctor ? "Save changes" : "Add doctor"}
        </button>
        <Link href="/admin/doctors" className={buttonSecondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
