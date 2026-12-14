import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { setBookingStatus, setLeadStatus } from "@/app/actions/admin";
import { formatPhone } from "@/lib/phone";
import { requireStaff } from "@/lib/staff";
import { getSupabaseServer } from "@/lib/supabase-server";

// ---------- Status labels and the next steps staff can take ----------
const BOOKING = {
  pending: { label: "Pending", tone: "bg-accent/15 text-ink", next: [["confirmed", "Confirm"], ["cancelled", "Cancel"]] },
  confirmed: { label: "Confirmed", tone: "bg-primary/10 text-primary-dark", next: [["completed", "Mark visited"], ["cancelled", "Cancel"]] },
  completed: { label: "Visited", tone: "bg-ink/5 text-muted", next: [["pending", "Reopen"]] },
  cancelled: { label: "Cancelled", tone: "bg-red-50 text-red-800", next: [["pending", "Reopen"]] },
} as const;

const LEAD = {
  new: { label: "New", tone: "bg-accent/15 text-ink", next: [["contacted", "Mark called"], ["closed", "Close"]] },
  contacted: { label: "Called", tone: "bg-primary/10 text-primary-dark", next: [["booked", "Booked a visit"], ["closed", "Close"]] },
  booked: { label: "Booked", tone: "bg-ink/5 text-muted", next: [["new", "Reopen"]] },
  closed: { label: "Closed", tone: "bg-ink/5 text-muted", next: [["new", "Reopen"]] },
} as const;

type BookingStatus = keyof typeof BOOKING;
type LeadStatus = keyof typeof LEAD;

type BookingRow = {
  id: string;
  name: string;
  phone: string;
  preferred_date: string;
  preferred_time: string;
  notes: string | null;
  status: BookingStatus;
  created_at: string;
  service: { name: string } | null;
  doctor: { name: string } | null;
};
type LeadRow = { id: string; phone: string; message: string | null; status: LeadStatus; created_at: string };

const dateFmt = (iso: string) =>
  new Date(`${iso}T00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const timeAgoFmt = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" });
const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

const smallButton =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-ink/20 px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ tab?: string; status?: string }> }) {
  await requireStaff();
  const params = await searchParams;
  const tab = params.tab === "leads" ? "leads" : "bookings";
  const db = getSupabaseServer();

  // Both lists load together (tab badges need both); the status filter and counts are worked out here.
  const [bookingsRes, leadsRes] = await Promise.all([
    db
      .from("bookings")
      .select("id, name, phone, preferred_date, preferred_time, notes, status, created_at, service:services(name), doctor:doctors(name)")
      .order("preferred_date", { ascending: true })
      .limit(500),
    db.from("leads").select("id, phone, message, status, created_at").order("created_at", { ascending: false }).limit(500),
  ]);
  const loadError = bookingsRes.error || leadsRes.error;
  const bookings = (bookingsRes.data ?? []) as unknown as BookingRow[];
  const leads = (leadsRes.data ?? []) as LeadRow[];

  const statuses = tab === "bookings" ? (Object.keys(BOOKING) as BookingStatus[]) : (Object.keys(LEAD) as LeadStatus[]);
  const defaultStatus = tab === "bookings" ? "pending" : "new";
  const status = (statuses as string[]).includes(params.status ?? "") ? params.status! : defaultStatus;
  const rows = tab === "bookings" ? bookings : leads;
  const count = (s: string) => rows.filter((r) => r.status === s).length;

  return (
    <>
      <h1 className="font-serif text-4xl text-ink">Requests</h1>

      {/* Tabs */}
      <nav aria-label="Request type" className="mt-6 flex gap-2 border-b border-ink/10">
        {[
          ["bookings", "Bookings", bookings.filter((b) => b.status === "pending").length],
          ["leads", "Call-backs", leads.filter((l) => l.status === "new").length],
        ].map(([key, label, waiting]) => (
          <Link
            key={key}
            href={`/admin?tab=${key}`}
            aria-current={tab === key ? "page" : undefined}
            className={`-mb-px inline-flex min-h-11 items-center gap-2 border-b-2 px-3 text-base font-semibold transition-colors ${
              tab === key ? "border-primary text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {label}
            {Number(waiting) > 0 && (
              <span className="rounded-full bg-accent/20 px-2 text-sm tabular-nums text-ink">{waiting}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* Status filter */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {statuses.map((s) => {
          const label = tab === "bookings" ? BOOKING[s as BookingStatus].label : LEAD[s as LeadStatus].label;
          const active = s === status;
          return (
            <Link
              key={s}
              href={`/admin?tab=${tab}&status=${s}`}
              aria-current={active ? "true" : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                active ? "bg-ink text-ivory" : "border border-ink/15 bg-white text-ink hover:border-ink/30"
              }`}
            >
              {label}
              <span className={`tabular-nums ${active ? "text-ivory/70" : "text-muted"}`}>{count(s)}</span>
            </Link>
          );
        })}
      </div>

      {loadError && (
        <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-base text-red-800">
          Could not load requests from the database. Please refresh the page.
        </p>
      )}

      <ul className="mt-6 grid gap-4">
        {tab === "bookings"
          ? bookings
              .filter((b) => b.status === status)
              .map((b) => (
                <li key={b.id} className="rounded-3xl border border-ink/10 bg-white p-5 md:p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-serif text-2xl text-ink">{b.name}</h2>
                        <span className={`rounded-full px-3 py-0.5 text-sm font-semibold ${BOOKING[b.status].tone}`}>
                          {BOOKING[b.status].label}
                        </span>
                      </div>
                      <p className="mt-1 text-base text-ink">
                        {b.service?.name ?? "Unknown treatment"}
                        <span className="text-muted"> · {b.doctor?.name ?? "No doctor preference"}</span>
                      </p>
                      <p className="mt-1 text-base font-semibold text-ink tabular-nums">
                        {dateFmt(b.preferred_date)} · {b.preferred_time}
                      </p>
                      {b.notes && <p className="mt-2 max-w-prose text-base text-muted break-words">“{b.notes}”</p>}
                      <p className="mt-2 text-sm text-muted">Requested {timeAgoFmt(b.created_at)}</p>
                    </div>
                    <ContactButtons phone={b.phone} />
                  </div>
                  <StatusButtons
                    id={b.id}
                    action={setBookingStatus}
                    next={BOOKING[b.status].next}
                    who={b.name}
                  />
                </li>
              ))
          : leads
              .filter((l) => l.status === status)
              .map((l) => (
                <li key={l.id} className="rounded-3xl border border-ink/10 bg-white p-5 md:p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-serif text-2xl text-ink tabular-nums">{formatPhone(l.phone)}</h2>
                        <span className={`rounded-full px-3 py-0.5 text-sm font-semibold ${LEAD[l.status].tone}`}>
                          {LEAD[l.status].label}
                        </span>
                      </div>
                      {l.message && (
                        <p className="mt-2 max-w-prose text-base whitespace-pre-line text-muted break-words">{l.message}</p>
                      )}
                      <p className="mt-2 text-sm text-muted">From the chat · {timeAgoFmt(l.created_at)}</p>
                    </div>
                    <ContactButtons phone={l.phone} />
                  </div>
                  <StatusButtons id={l.id} action={setLeadStatus} next={LEAD[l.status].next} who={formatPhone(l.phone)} />
                </li>
              ))}
      </ul>

      {!loadError && count(status) === 0 && (
        <p className="mt-6 rounded-3xl border border-dashed border-ink/15 p-8 text-center text-base text-muted">
          Nothing here right now.
        </p>
      )}
    </>
  );
}

function ContactButtons({ phone }: { phone: string }) {
  return (
    <div className="flex shrink-0 gap-2">
      <a href={`tel:${phone}`} className={smallButton}>
        <Phone className="mr-2 size-4" aria-hidden />
        Call
      </a>
      <a href={waLink(phone)} target="_blank" rel="noopener noreferrer" className={smallButton}>
        <MessageCircle className="mr-2 size-4" aria-hidden />
        WhatsApp
      </a>
    </div>
  );
}

function StatusButtons({
  id,
  action,
  next,
  who,
}: {
  id: string;
  action: (formData: FormData) => Promise<void>;
  next: readonly (readonly [string, string])[];
  who: string;
}) {
  return (
    <div className="mt-5 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
      {next.map(([status, label], i) => (
        <form key={status} action={action}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value={status} />
          <button
            type="submit"
            aria-label={`${label}: ${who}`}
            className={
              i === 0
                ? "inline-flex min-h-11 cursor-pointer items-center rounded-full bg-ink px-5 text-sm font-semibold text-ivory transition-colors hover:bg-primary"
                : smallButton
            }
          >
            {label}
          </button>
        </form>
      ))}
    </div>
  );
}
