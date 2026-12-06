import { z } from "zod";
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_URL } from "./contact-details";
import { PACKAGES } from "./pricing";

/**
 * Accepts Kenyan numbers written the usual ways (0712 345 678, 0112 345 678, +254 712 345 678,
 * 254712345678) and other international numbers in +country format. Returns E.164 or null.
 */
export function normalizePhone(raw: string): string | null {
  const s = raw.replace(/[\s\-().]/g, "");
  if (/^0[17]\d{8}$/.test(s)) return `+254${s.slice(1)}`;
  if (/^(?:\+?254)[17]\d{8}$/.test(s)) return `+254${s.replace(/^\+?254/, "")}`;
  if (/^\+[1-9]\d{7,14}$/.test(s)) return s;
  return null;
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please tell me your name")
    .max(100, "Keep it under 100 characters"),
  business: z
    .string()
    .trim()
    .min(1, "What's your business called?")
    .max(120, "Keep it under 120 characters"),
  email: z
    .string()
    .trim()
    .min(1, "I need an email to reply to")
    .email("That email doesn't look quite right")
    .max(255, "Keep it under 255 characters"),
  phone: z
    .string()
    .trim()
    .min(1, "I need a phone number to call you back")
    .max(30, "That number looks too long")
    .refine((v) => normalizePhone(v) !== null, "Use a number like 0712 345 678 or +254 712 345 678")
    .transform((v) => normalizePhone(v) as string),
  pkg: z.enum(PACKAGES),
  message: z
    .string()
    .trim()
    .min(1, "A sentence or two about your business helps")
    .max(2000, "Keep it under 2000 characters"),
  agree: z.literal(true, { message: "Please agree to the terms and privacy policy" }),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const quoteSubject = (business: string) => `Website quote: ${business}`;

export function buildMailto(to: string, data: ContactData): string {
  const body = [
    `Name: ${data.name}`,
    `Business: ${data.business}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Package: ${data.pkg}`,
    "",
    data.message,
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(quoteSubject(data.business))}&body=${encodeURIComponent(body)}`;
}

/** JSON body for the Web3Forms API (backup route). `botcheck` stays empty; bots that fill it are dropped. */
export function buildWeb3FormsPayload(data: ContactData) {
  return {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: quoteSubject(data.business),
    from_name: "Signpost Studio website",
    name: data.name,
    business: data.business,
    email: data.email,
    phone: data.phone,
    package: data.pkg,
    message: data.message,
    replyto: data.email,
    botcheck: "",
  };
}

/** The site's own endpoint, which emails the enquiry through Resend within seconds. */
export const ENQUIRY_API = "/api/enquiry";

async function sendViaSite(data: ContactData, fetchImpl: typeof fetch) {
  const res = await fetchImpl(ENQUIRY_API, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(8000),
  });
  const json = (await res.json().catch(() => null)) as { ok?: unknown } | null;
  if (!res.ok || json?.ok !== true) throw new Error(`Site endpoint failed (${res.status})`);
}

async function sendViaWeb3Forms(data: ContactData, fetchImpl: typeof fetch) {
  const res = await fetchImpl(WEB3FORMS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(buildWeb3FormsPayload(data)),
    // Never leave a visitor stuck on "Sending…" if the service hangs.
    signal: AbortSignal.timeout(8000),
  });
  const json = (await res.json().catch(() => null)) as {
    success?: unknown;
    message?: string;
  } | null;
  const ok = json?.success === true || json?.success === "true";
  if (!res.ok || !ok) throw new Error(json?.message ?? `Request failed (${res.status})`);
}

/**
 * Sends an enquiry: first through the site's own endpoint (instant email via Resend), and if
 * that is not set up or fails, through Web3Forms, so a lead is never lost.
 */
export async function submitEnquiry(data: ContactData, fetchImpl: typeof fetch = fetch) {
  try {
    await sendViaSite(data, fetchImpl);
  } catch {
    await sendViaWeb3Forms(data, fetchImpl);
  }
}
