import { createFileRoute } from "@tanstack/react-router";
import { contactSchema, quoteSubject } from "@/lib/contact";
import { CONTACT_EMAIL } from "@/lib/contact-details";
import { getSecret } from "@/lib/server-env";

/*
 * POST /api/enquiry: emails a website enquiry to Signpost Studio straight away through
 * Resend (https://resend.com). Needs the secret RESEND_API_KEY in Lovable Secrets.
 * Optional secrets: RESEND_FROM (a sender on your verified domain, e.g.
 * "Signpost Studio <enquiries@yourdomain.co.ke>") and ENQUIRY_TO (defaults to CONTACT_EMAIL).
 * Without a key it answers 503 and the browser falls back to Web3Forms.
 */

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const MAX_BODY = 12_000;

/** Reads the request body as text, or returns null once it passes `limit` bytes. */
async function readCapped(request: Request, limit: number): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    all.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder().decode(all);
}

export const Route = createFileRoute("/api/enquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = getSecret("RESEND_API_KEY");
        if (!key) return json({ ok: false, reason: "not_configured" }, 503);

        // Only this site's own form may post here: blocks other websites from using the
        // endpoint to send mail. Browsers always send Origin on a cross-site POST.
        const origin = request.headers.get("origin");
        if (origin && origin !== new URL(request.url).origin) {
          return json({ ok: false, reason: "forbidden" }, 403);
        }
        if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
          return json({ ok: false, reason: "unsupported" }, 415);
        }

        const length = Number(request.headers.get("content-length") ?? "0");
        if (length > MAX_BODY) return json({ ok: false, reason: "too_large" }, 413);

        // Content-Length can be absent (chunked upload), so cap what is actually read too.
        const body = await readCapped(request, MAX_BODY);
        if (body === null) return json({ ok: false, reason: "too_large" }, 413);

        let raw: unknown;
        try {
          raw = JSON.parse(body);
        } catch {
          return json({ ok: false, reason: "bad_json" }, 400);
        }
        const parsed = contactSchema.safeParse(raw);
        if (!parsed.success) return json({ ok: false, reason: "invalid" }, 422);
        const d = parsed.data;

        const wa = `https://wa.me/${encodeURIComponent(d.phone.replace(/^\+/, ""))}`;
        const rows: [string, string][] = [
          ["Name", d.name],
          ["Business", d.business],
          ["Phone", d.phone],
          ["Email", d.email],
          ["Package", d.pkg],
        ];
        const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1b1430;line-height:1.5">
<h2 style="margin:0 0 12px">New website enquiry</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
          .map(
            ([k, v]) =>
              `<tr><td style="color:#6b6380">${k}</td><td><strong>${esc(v)}</strong></td></tr>`,
          )
          .join("")}</table>
<p style="margin:16px 0 6px;color:#6b6380">Message</p>
<p style="white-space:pre-wrap;margin:0 0 20px">${esc(d.message)}</p>
<p>
<a href="tel:${esc(d.phone)}" style="background:#6d28d9;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Call ${esc(d.phone)}</a>
&nbsp;<a href="${wa}" style="background:#25d366;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">WhatsApp</a>
&nbsp;<a href="mailto:${esc(d.email)}" style="background:#1b1430;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Email</a>
</p>
<p style="color:#6b6380;font-size:12px">Sent from the Signpost Studio website. Reply to this email to answer ${esc(d.name)} directly.</p>
</body></html>`;
        const text = [
          "New website enquiry",
          ...rows.map(([k, v]) => `${k}: ${v}`),
          "",
          d.message,
          "",
          `Call: ${d.phone}  WhatsApp: ${wa}`,
        ].join("\n");

        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: getSecret("RESEND_FROM") ?? "Signpost Studio <onboarding@resend.dev>",
            to: [getSecret("ENQUIRY_TO") ?? CONTACT_EMAIL],
            reply_to: d.email,
            subject: quoteSubject(d.business),
            html,
            text,
          }),
          signal: AbortSignal.timeout(7000),
        }).catch(() => null);

        if (!res || !res.ok) return json({ ok: false, reason: "send_failed" }, 502);
        return json({ ok: true });
      },
    },
  },
});
