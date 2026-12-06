import { describe, expect, it } from "vitest";
import { CARE_PLAN_MONTHLY, TIERS, formatKsh } from "@/lib/pricing";
import {
  buildMailto,
  buildWeb3FormsPayload,
  contactSchema,
  normalizePhone,
  submitEnquiry,
} from "@/lib/contact";

describe("pricing", () => {
  it("lists Starter KSh 13,000, Standard KSh 26,000, Plus KSh 42,000", () => {
    expect(TIERS.map((t) => [t.name, formatKsh(t.price)])).toEqual([
      ["Starter", "KSh 13,000"],
      ["Standard", "KSh 26,000"],
      ["Plus", "KSh 42,000"],
    ]);
  });

  it("marks only Standard as most popular", () => {
    expect(TIERS.filter((t) => t.popular).map((t) => t.name)).toEqual(["Standard"]);
  });

  it("care plan is KSh 3,000/month", () => {
    expect(formatKsh(CARE_PLAN_MONTHLY)).toBe("KSh 3,000");
  });
});

describe("contact form", () => {
  const valid = {
    name: "Sam",
    business: "Morning Brew",
    email: "sam@example.com",
    phone: "0712 345 678",
    pkg: "Standard" as const,
    message: "Need a site",
    agree: true as const,
  };

  it("rejects a missing name, business, email, phone or message", () => {
    for (const key of ["name", "business", "email", "phone", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: "  " }).success).toBe(false);
    }
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
  });

  it("requires agreeing to the terms", () => {
    expect(contactSchema.safeParse({ ...valid, agree: false }).success).toBe(false);
  });

  it("accepts Kenyan and international phone numbers and normalises them", () => {
    expect(normalizePhone("0712 345 678")).toBe("+254712345678");
    expect(normalizePhone("0112-345-678")).toBe("+254112345678");
    expect(normalizePhone("+254 712 345 678")).toBe("+254712345678");
    expect(normalizePhone("254712345678")).toBe("+254712345678");
    expect(normalizePhone("+44 20 7946 0958")).toBe("+442079460958");
    expect(normalizePhone("12345")).toBeNull();
    expect(contactSchema.parse(valid).phone).toBe("+254712345678");
  });

  it("prefills the mailto with the chosen package and phone", () => {
    const url = buildMailto("gavin.signpost@gmail.com", contactSchema.parse(valid));
    expect(decodeURIComponent(url)).toContain("Phone: +254712345678");
    expect(url.startsWith("mailto:gavin.signpost@gmail.com?subject=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Package: Standard");
  });
});

describe("local SEO", () => {
  it("emails use the subject 'Website quote: {business}'", () => {
    const url = buildMailto("hello@yourdomain.com", {
      name: "Sam",
      business: "Morning Brew",
      email: "sam@example.com",
      phone: "+254712345678",
      pkg: "Starter",
      message: "Hi",
      agree: true,
    });
    expect(url).toContain(`subject=${encodeURIComponent("Website quote: Morning Brew")}`);
  });
});

describe("sending an enquiry", () => {
  const data = {
    name: "Sam",
    business: "Morning Brew",
    email: "sam@example.com",
    phone: "+254712345678",
    pkg: "Plus" as const,
    message: "Hi",
    agree: true as const,
  };
  const ok = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });

  it("uses the site's own endpoint first (instant email)", async () => {
    const urls: string[] = [];
    const fake = (async (u: string) => {
      urls.push(u);
      return ok({ ok: true });
    }) as unknown as typeof fetch;
    await submitEnquiry(data, fake);
    expect(urls).toEqual(["/api/enquiry"]);
  });

  it("falls back to Web3Forms with every field when the site endpoint is not set up", async () => {
    let body = {} as ReturnType<typeof buildWeb3FormsPayload>;
    const fake = (async (u: string, init: RequestInit) => {
      if (u === "/api/enquiry") return new Response(JSON.stringify({ ok: false }), { status: 503 });
      body = JSON.parse(String(init.body));
      return ok({ success: true });
    }) as unknown as typeof fetch;
    await submitEnquiry(data, fake);
    expect(body).toEqual(buildWeb3FormsPayload(data));
    expect(body.access_key).not.toBe("");
    expect(body.subject).toBe("Website quote: Morning Brew");
    expect(body.replyto).toBe("sam@example.com");
    expect(body.phone).toBe("+254712345678");
    expect(body.botcheck).toBe("");
  });

  it("throws when both routes fail, so the visitor sees the email fallback", async () => {
    const fake = (async () =>
      new Response(JSON.stringify({ success: false }), { status: 500 })) as unknown as typeof fetch;
    await expect(submitEnquiry(data, fake)).rejects.toThrow();
  });
});
