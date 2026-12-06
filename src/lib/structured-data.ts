import { CONTACT_EMAIL, PHONE_E164, WHATSAPP_URL } from "./contact-details";
import { TIERS, formatKsh } from "./pricing";
import { AREAS, FAQS, NAIROBI_AREAS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site-content";
import { DEFAULT_OG_IMAGE } from "./seo";

/** Stable ids so the business, website and pages link up into one entity in Google's graph. */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = `${SITE_URL}/logo.png`;

const prices = TIERS.map((t) => t.price);

/** Reference to the business, for publisher/author/provider fields on other pages. */
export const orgRef = () => ({ "@id": ORG_ID });

/** Full publisher block (Google wants name + logo on articles). */
export const publisherLd = () => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
});

// No street address on purpose: add one only if it is real.
export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    image: DEFAULT_OG_IMAGE.url,
    description: SITE_DESCRIPTION,
    slogan: "Website design in Kenya that brings you customers",
    telephone: PHONE_E164,
    email: CONTACT_EMAIL,
    currenciesAccepted: "KES",
    paymentAccepted: "M-Pesa, Bank transfer",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: PHONE_E164,
      email: CONTACT_EMAIL,
      url: WHATSAPP_URL,
      areaServed: "KE",
      availableLanguage: "English",
    },
    serviceType: [
      "Website design",
      "Landing page design",
      "Local SEO",
      "Small business website design",
      "Website design Kenya",
      "Website hosting and maintenance",
    ],
    areaServed: [
      { "@type": "Country", name: "Kenya" },
      ...AREAS.map((name) => ({ "@type": "City", name })),
    ],
    knowsAbout: [
      "Website design in Nairobi",
      ...NAIROBI_AREAS.map((a) => `Website design in ${a}, Nairobi`),
      "Google Business Profile",
      "Local SEO in Kenya",
      ".co.ke domains",
    ],
    priceRange: `${formatKsh(Math.min(...prices))} - ${formatKsh(Math.max(...prices))}`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website design packages",
      itemListElement: TIERS.map((t) => ({
        "@type": "Offer",
        name: t.name,
        description: t.blurb,
        price: String(t.price),
        priceCurrency: "KES",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#pricing`,
        itemOffered: {
          "@type": "Service",
          name: `${t.name} website design`,
          description: t.features.join(". "),
          provider: orgRef(),
          areaServed: { "@type": "Country", name: "Kenya" },
        },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "en-KE",
    publisher: orgRef(),
  };
}

export function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Demo pages are sample designs, not real businesses, so they are described as an example
 * web page made by Signpost Studio, never as a LocalBusiness (that would be fake data).
 */
export function demoPageJsonLd(d: {
  name: string;
  path: string;
  description: string;
  image: string;
}) {
  const url = `${SITE_URL}${d.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: d.name,
    description: d.description,
    inLanguage: "en-KE",
    isPartOf: { "@id": WEBSITE_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: d.image, width: 1200, height: 630 },
    about: { "@type": "CreativeWork", name: `${d.name}: sample website design`, creator: orgRef() },
    publisher: orgRef(),
  };
}
