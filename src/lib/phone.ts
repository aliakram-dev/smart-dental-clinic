// Phone helpers shared by the data layer and the Server Actions.

/**
 * Normalises what visitors type ("0300 1234567", "+92-300-1234567") to the stored format.
 * Pakistani mobiles become +92XXXXXXXXXX; anything else keeps its digits (and a leading + if given).
 * Returns null when the result isn't 10–15 digits (matching the database CHECK), or for a local
 * mobile number (03…) that isn't exactly 11 digits.
 */
export function normalizePhone(input: string): string | null {
  const trimmed = input.trim();
  const digits = trimmed.replace(/\D/g, "");
  // A local number starting 03 is a Pakistani mobile and must have exactly 11 digits (03XX XXXXXXX);
  // 10 digits means one is missing, and WhatsApp messages to it would never arrive.
  if (/^03/.test(digits) && digits.length !== 11) return null;
  let result: string;
  if (/^03\d{9}$/.test(digits)) result = `+92${digits.slice(1)}`; // local mobile: 03XX XXXXXXX
  else if (/^923\d{9}$/.test(digits)) result = `+${digits}`; // 92 3XX XXXXXXX without +
  else result = trimmed.startsWith("+") ? `+${digits}` : digits;
  return /^\+?[0-9]{10,15}$/.test(result) ? result : null;
}

/** "+923000000000" -> "+92 300 0000000" for display; other formats are shown as stored. */
export function formatPhone(stored: string): string {
  const m = stored.match(/^\+92(\d{3})(\d{7})$/);
  return m ? `+92 ${m[1]} ${m[2]}` : stored;
}

/** Finds the first phone-like number inside a chat message, or null. */
export function findPhoneInText(text: string): string | null {
  const match = text.match(/\+?\d[\d\s-]{8,18}\d/);
  return match ? normalizePhone(match[0]) : null;
}
