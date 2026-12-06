import { describe, expect, it } from "vitest";
import { AREAS, FAQS, SITE_URL } from "@/lib/site-content";
import { faqPageJsonLd, professionalServiceJsonLd } from "@/lib/structured-data";

describe("structured data", () => {
  it("FAQPage mirrors the visible FAQ questions and answers", () => {
    const ld = faqPageJsonLd();
    expect(ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(
      FAQS.map((f) => [f.q, f.a]),
    );
    expect(ld.mainEntity).toHaveLength(FAQS.length);
  });

  it("serves all of Kenya plus each listed town", () => {
    const ld = professionalServiceJsonLd();
    expect(ld.areaServed[0]).toEqual({ "@type": "Country", name: "Kenya" });
    expect(ld.areaServed.slice(1).map((p) => p.name)).toEqual([...AREAS]);
    expect(AREAS).toContain("Mombasa");
  });

  it("lists KSh offers, phone, email and site url, with no street address", () => {
    const ld = professionalServiceJsonLd();
    expect(
      ld.hasOfferCatalog.itemListElement.map((o) => [o.name, o.price, o.priceCurrency]),
    ).toEqual([
      ["Starter", "13000", "KES"],
      ["Standard", "26000", "KES"],
      ["Plus", "42000", "KES"],
    ]);
    expect(ld.priceRange).toBe("KSh 13,000 - KSh 42,000");
    expect(ld.telephone).toBe("+254794120487");
    expect(ld.email).toBe("gavin.signpost@gmail.com");
    expect(ld).not.toHaveProperty("address");
    expect(ld.url).toBe(SITE_URL);
  });
});
