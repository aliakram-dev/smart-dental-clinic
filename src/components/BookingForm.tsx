"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, MessageCircle, RotateCcw } from "lucide-react";
import Link from "next/link";
import { createBooking } from "@/app/actions/booking";
import { bookingForm } from "@/data/clinic";
import { buttonPrimary, buttonSecondary, fieldBase } from "./ui";

/**
 * Booking form. Validates on blur and on submit, saves the request to Supabase through
 * a Server Action, then shows a summary with an optional "Send on WhatsApp" button.
 * The service and doctor lists come from the database (passed in by the page).
 */

type Option = { slug: string; name: string };
type Props = { services: Option[]; doctors: Option[]; whatsappHref: string };

type Values = { name: string; phone: string; service: string; doctor: string; date: string; time: string; notes: string };
type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { name: "", phone: "", service: "", doctor: "", date: "", time: "", notes: "" };
// Order used to focus the first invalid field after a failed submit.
const FIELD_ORDER: FieldName[] = ["name", "phone", "service", "date", "time"];
const f = bookingForm.fields;
const e = bookingForm.errors;

// yyyy-mm-dd for today in the visitor's local time (what <input type="date"> expects).
function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function validate(v: Values, minDate: string): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = e.name;
  const digits = v.phone.replace(/\D/g, "").length;
  if (digits < 10 || digits > 15) errors.phone = e.phone;
  if (!v.service) errors.service = e.service;
  if (!v.date) errors.date = e.date;
  else if (minDate && v.date < minDate) errors.date = e.datePast;
  else if (new Date(`${v.date}T00:00`).getDay() === 0) errors.date = e.dateSunday;
  if (!v.time) errors.time = e.time;
  return errors;
}

// Browser-only values (today's date, the page's ?query) read without a hydration mismatch:
// the server and first render see "", then React re-renders with the real value.
const noSubscribe = () => () => {};
const useClientValue = (read: () => string) => useSyncExternalStore(noSubscribe, read, () => "");

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

export default function BookingForm({ services, doctors, whatsappHref }: Props) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [sendError, setSendError] = useState("");
  const successRef = useRef<HTMLHeadingElement>(null);
  const minDate = useClientValue(todayISO);

  // Pre-select from ?service= / ?doctor= links, once per query string.
  const search = useClientValue(() => window.location.search);
  const [appliedSearch, setAppliedSearch] = useState("");
  if (search !== appliedSearch) {
    setAppliedSearch(search);
    const params = new URLSearchParams(search);
    const service = services.find((s) => s.slug === params.get("service"));
    const doctor = doctors.find((d) => d.slug === params.get("doctor"));
    setValues((v) => ({ ...v, service: service?.slug ?? v.service, doctor: doctor?.slug ?? v.doctor }));
  }

  useEffect(() => {
    if (status === "done") successRef.current?.focus();
  }, [status]);

  const errors = validate(values, minDate);
  // Only show an error once the field was visited or the form was submitted.
  const visibleError = (name: FieldName) => (touched[name] || submitted ? errors[name] : undefined);
  const hasVisibleErrors = submitted && Object.keys(errors).length > 0;

  const set = (name: FieldName) => (ev: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [name]: ev.target.value }));
  const blur = (name: FieldName) => () => setTouched((t) => ({ ...t, [name]: true }));

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSubmitted(true);
    setSendError("");
    const first = FIELD_ORDER.find((n) => errors[n]);
    if (first) {
      document.getElementById(`book-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    // Hidden honeypot field: people never see it, so only bots fill it in.
    const website = new FormData(ev.currentTarget).get("website");
    try {
      const result = await createBooking({ ...values, website: typeof website === "string" ? website : "" });
      if (result.ok) {
        setStatus("done");
        return;
      }
      setSendError(result.error);
    } catch {
      setSendError(bookingForm.sendError); // network failure
    }
    setStatus("idle");
  }

  function reset() {
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
    setStatus("idle");
    setSendError("");
  }

  // ---------- Success screen ----------
  if (status === "done") {
    const serviceName = services.find((s) => s.slug === values.service)?.name ?? "";
    const doctorName = doctors.find((d) => d.slug === values.doctor)?.name ?? f.doctor.noPreference;
    const summary = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      service: serviceName,
      doctor: doctorName,
      date: formatDate(values.date),
      time: values.time,
      notes: values.notes.trim(),
    };
    const rows: [string, string][] = [
      [f.name.label, summary.name],
      [f.phone.label, summary.phone],
      [f.service.label, summary.service],
      [f.doctor.label, summary.doctor],
      [f.date.label, summary.date],
      [f.time.label, summary.time],
      ...(summary.notes ? ([[f.notes.label, summary.notes]] as [string, string][]) : []),
    ];

    return (
      <div className="rounded-3xl border border-ink/10 bg-white p-6 md:p-10">
        <CheckCircle2 className="size-12 text-primary" aria-hidden />
        <h2 ref={successRef} tabIndex={-1} className="mt-4 font-serif text-3xl text-ink focus:outline-none">
          {bookingForm.success.title}
        </h2>
        <p className="mt-2 text-base text-muted">{bookingForm.success.text}</p>

        <h3 className="mt-6 text-sm font-semibold text-ink">
          {bookingForm.success.summaryTitle}
        </h3>
        <dl className="mt-3 divide-y divide-ink/10 rounded-2xl border border-ink/10">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-base font-medium break-words text-ink sm:text-right">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={`${whatsappHref}?text=${encodeURIComponent(bookingForm.whatsappMessage(summary))}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonSecondary} w-full sm:w-auto`}
          >
            <MessageCircle className="size-5" aria-hidden />
            {bookingForm.success.whatsapp}
          </a>
          <button type="button" onClick={reset} className={`${buttonSecondary} w-full border-transparent sm:w-auto`}>
            <RotateCcw className="size-5" aria-hidden />
            {bookingForm.success.again}
          </button>
        </div>
      </div>
    );
  }

  // ---------- Form ----------
  const submitting = status === "submitting";
  return (
    <form
      onSubmit={onSubmit}
      noValidate // we show our own accessible messages instead of browser bubbles
      aria-labelledby="booking-form-title"
      className="rounded-3xl border border-ink/10 bg-white p-6 md:p-10"
    >
      <h2 id="booking-form-title" className="font-serif text-2xl text-ink md:text-3xl">
        {bookingForm.formTitle}
      </h2>
      <p className="mt-1 text-sm text-muted">{bookingForm.requiredNote}</p>

      {hasVisibleErrors && (
        <div role="alert" className="mt-5 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-base text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          {e.summary}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field name="name" label={f.name.label} required error={visibleError("name")}>
          {(props) => (
            <input
              {...props}
              type="text"
              autoComplete={f.name.autoComplete}
              placeholder={f.name.placeholder}
              value={values.name}
              onChange={set("name")}
              onBlur={blur("name")}
            />
          )}
        </Field>

        <Field name="phone" label={f.phone.label} required hint={f.phone.hint} error={visibleError("phone")}>
          {(props) => (
            <input
              {...props}
              type="tel"
              inputMode="tel"
              autoComplete={f.phone.autoComplete}
              placeholder={f.phone.placeholder}
              value={values.phone}
              onChange={set("phone")}
              onBlur={blur("phone")}
            />
          )}
        </Field>

        <Field name="service" label={f.service.label} required error={visibleError("service")}>
          {(props) => (
            <SelectWrap>
              <select {...props} value={values.service} onChange={set("service")} onBlur={blur("service")}>
                <option value="" disabled>
                  {f.service.placeholder}
                </option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </SelectWrap>
          )}
        </Field>

        <Field name="doctor" label={f.doctor.label}>
          {(props) => (
            <SelectWrap>
              <select {...props} value={values.doctor} onChange={set("doctor")}>
                <option value="">{f.doctor.noPreference}</option>
                {doctors.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </SelectWrap>
          )}
        </Field>

        <Field name="date" label={f.date.label} required hint={f.date.hint} error={visibleError("date")}>
          {(props) => (
            <input
              {...props}
              type="date"
              min={minDate || undefined}
              value={values.date}
              onChange={set("date")}
              onBlur={blur("date")}
            />
          )}
        </Field>

        <Field name="time" label={f.time.label} required error={visibleError("time")}>
          {(props) => (
            <SelectWrap>
              <select {...props} value={values.time} onChange={set("time")} onBlur={blur("time")}>
                <option value="" disabled>
                  {f.time.label}
                </option>
                {bookingForm.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </SelectWrap>
          )}
        </Field>

        <div className="sm:col-span-2">
          <Field name="notes" label={f.notes.label}>
            {(props) => (
              <textarea
                {...props}
                rows={3}
                placeholder={f.notes.placeholder}
                value={values.notes}
                onChange={set("notes")}
                className={`${props.className} resize-y`}
              />
            )}
          </Field>
        </div>
      </div>

      {/* Honeypot: hidden from people and screen readers; a filled value marks a bot. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="book-website">Website</label>
        <input id="book-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <p className="mt-6 text-sm text-muted">
        {bookingForm.demoNote}{" "}
        <Link href="/privacy" className="font-semibold text-primary underline underline-offset-4 hover:text-ink">
          {bookingForm.privacyLink}
        </Link>
      </p>

      {sendError && (
        <div role="alert" className="mt-4 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-base text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          {sendError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`${buttonPrimary} mt-5 w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto`}
      >
        {submitting && <Loader2 className="size-5 motion-safe:animate-spin" aria-hidden />}
        {submitting ? bookingForm.submitting : bookingForm.submit}
      </button>
    </form>
  );
}

// ---------- Small helpers (only used by this form) ----------

type ControlProps = {
  id: string;
  name: string;
  className: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
};

/** Label + control + hint + error, wired together with ids for screen readers. */
function Field({
  name,
  label,
  required,
  hint,
  error,
  children,
}: {
  name: FieldName;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = `book-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-base font-medium text-ink">
        {label}
        {required && (
          <span className="text-red-700" aria-hidden>
            {" "}*
          </span>
        )}
      </label>
      {children({
        id,
        name,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
        "aria-required": required || undefined,
        className: `${fieldBase} ${error ? "border-red-600" : "border-ink/15"}`,
      })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

/** Custom chevron for native selects (native arrow is hidden with appearance-none). */
function SelectWrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative [&>select]:cursor-pointer [&>select]:appearance-none [&>select]:pr-11">
      {children}
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  );
}
