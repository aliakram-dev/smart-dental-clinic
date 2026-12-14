"use client";

import { useState } from "react";
import Link from "next/link";
import { saveService } from "@/app/actions/content";
import { buttonPrimary, buttonSecondary } from "../ui";
import FormMessage from "./FormMessage";
import PhotoField from "./PhotoField";
import { adminCard, adminField, adminHint, adminLabel } from "./styles";
import { useSaveForm } from "./useSaveForm";

export type ServiceInitial = {
  id: string;
  slug: string;
  name: string;
  description: string;
  details: string;
  expect: string[];
  price_min: number;
  price_max: number | null;
  sort_order: number;
  featured: boolean;
  is_active: boolean;
  image_url: string | null;
  image_alt: string;
};

type PriceType = "fixed" | "range" | "from";
const priceTypeOf = (s?: ServiceInitial): PriceType =>
  !s ? "fixed" : s.price_max === null ? "from" : s.price_max > s.price_min ? "range" : "fixed";

/** Add or edit a treatment: everything the Services, Prices and Booking pages show. */
export default function ServiceForm({ service }: { service?: ServiceInitial }) {
  const { state, pending, onSubmit } = useSaveForm(saveService);
  const [priceType, setPriceType] = useState<PriceType>(priceTypeOf(service));

  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <FormMessage state={state} />
      {service && <input type="hidden" name="id" value={service.id} />}

      <fieldset className={adminCard}>
        <legend className="sr-only">Treatment details</legend>
        <h2 className="font-serif text-2xl text-ink">Treatment</h2>

        <label htmlFor="name" className={`${adminLabel} mt-5`}>
          Name <span className="text-red-700">*</span>
        </label>
        <input id="name" name="name" required minLength={2} maxLength={100} defaultValue={service?.name} className={adminField} />

        {!service && (
          <>
            <label htmlFor="slug" className={`${adminLabel} mt-5`}>
              Web name
            </label>
            <input
              id="slug"
              name="slug"
              maxLength={60}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              placeholder="e.g. dental-implants"
              aria-describedby="slug-hint"
              className={adminField}
            />
            <p id="slug-hint" className={adminHint}>
              Used in links like /book?service=dental-implants. Leave empty to make one from the name. It can&apos;t be
              changed later.
            </p>
          </>
        )}

        <label htmlFor="description" className={`${adminLabel} mt-5`}>
          Short description <span className="text-red-700">*</span>
        </label>
        <input
          id="description"
          name="description"
          required
          maxLength={300}
          defaultValue={service?.description}
          aria-describedby="description-hint"
          className={adminField}
        />
        <p id="description-hint" className={adminHint}>
          One sentence, shown on cards and in the chat.
        </p>

        <label htmlFor="details" className={`${adminLabel} mt-5`}>
          Details
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          maxLength={2000}
          defaultValue={service?.details}
          aria-describedby="details-hint"
          className={`${adminField} resize-y`}
        />
        <p id="details-hint" className={adminHint}>
          A longer explanation for the Services page.
        </p>

        <label htmlFor="expect" className={`${adminLabel} mt-5`}>
          What to expect
        </label>
        <textarea
          id="expect"
          name="expect"
          rows={4}
          defaultValue={service?.expect.join("\n")}
          aria-describedby="expect-hint"
          className={`${adminField} resize-y`}
        />
        <p id="expect-hint" className={adminHint}>
          One point per line, up to 12. Leave empty to hide this list.
        </p>
      </fieldset>

      <fieldset className={adminCard}>
        <legend className="font-serif text-2xl text-ink">Price (PKR)</legend>
        <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Price type">
          {(
            [
              ["fixed", "Fixed price"],
              ["range", "Price range"],
              ["from", "Starting price"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                priceType === value ? "border-ink bg-ink text-ivory" : "border-ink/20 text-ink hover:bg-ink/5"
              }`}
            >
              <input
                type="radio"
                name="price_type"
                value={value}
                checked={priceType === value}
                onChange={() => setPriceType(value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="price_min" className={adminLabel}>
              {priceType === "fixed" ? "Price" : priceType === "range" ? "Lowest price" : "Starting from"}{" "}
              <span className="text-red-700">*</span>
            </label>
            <input
              id="price_min"
              name="price_min"
              inputMode="numeric"
              required
              pattern="[0-9,]+"
              defaultValue={service?.price_min}
              className={adminField}
            />
          </div>
          {priceType === "range" && (
            <div>
              <label htmlFor="price_max" className={adminLabel}>
                Highest price <span className="text-red-700">*</span>
              </label>
              <input
                id="price_max"
                name="price_max"
                inputMode="numeric"
                required
                pattern="[0-9,]+"
                defaultValue={service?.price_max ?? undefined}
                className={adminField}
              />
            </div>
          )}
        </div>
      </fieldset>

      <fieldset className={adminCard}>
        <legend className="font-serif text-2xl text-ink">Photo</legend>
        <div className="mt-4">
          <PhotoField currentSrc={service?.image_url} currentAlt={service?.image_alt} />
        </div>
        <label htmlFor="image_alt" className={`${adminLabel} mt-5`}>
          Photo description
        </label>
        <input
          id="image_alt"
          name="image_alt"
          maxLength={200}
          defaultValue={service?.image_alt}
          placeholder="e.g. Dentist placing a dental implant"
          aria-describedby="alt-hint"
          className={adminField}
        />
        <p id="alt-hint" className={adminHint}>
          What the photo shows, for people using screen readers and for Google.
        </p>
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
          defaultValue={service?.sort_order ?? 100}
          aria-describedby="order-hint"
          className={`${adminField} max-w-40`}
        />
        <p id="order-hint" className={adminHint}>
          Lower numbers come first.
        </p>
        <Checkbox name="is_active" label="Show on the website" defaultChecked={service?.is_active ?? true} />
        <Checkbox name="featured" label="Show on the Home page" defaultChecked={service?.featured ?? false} />
      </fieldset>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={pending} className={`${buttonPrimary} disabled:cursor-wait disabled:opacity-80`}>
          {pending ? "Saving…" : service ? "Save changes" : "Add service"}
        </button>
        <Link href="/admin/services" className={buttonSecondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}

export function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked: boolean }) {
  return (
    <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-base text-ink">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-5 accent-[var(--color-primary)]" />
      {label}
    </label>
  );
}
