import "server-only";

/**
 * Email alerts to the front desk through Resend (https://resend.com), sent with a plain fetch.
 *
 * Needs RESEND_API_KEY and ALERT_EMAIL_TO in the environment. ALERT_EMAIL_FROM is optional: Resend's
 * test sender (onboarding@resend.dev) can only email the address the Resend account was created with,
 * so a real clinic would verify its own domain and set ALERT_EMAIL_FROM to an address on it.
 * Without a key the alert is skipped and logged; the booking itself is already saved either way.
 */

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendAlert(subject: string, rows: [string, string][]): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ALERT_EMAIL_TO;
  if (!apiKey || !to) {
    console.warn(`[notify] RESEND_API_KEY or ALERT_EMAIL_TO not set, skipping alert: ${subject}`);
    return;
  }

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">${escapeHtml(subject)}</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#555">${escapeHtml(k)}</td><td style="padding:4px 0"><b>${escapeHtml(v).replace(/\n/g, "<br>")}</b></td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ALERT_EMAIL_FROM || "Smile Care Dental <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000), // never keep the patient waiting long on an email
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
  } catch (error) {
    console.error("[notify] Could not send alert:", error instanceof Error ? error.message : error);
  }
}
