/** Shared copy used both on the page and in structured data, so they never drift apart. */

// Public address of the site: canonical tags, sitemap, robots.txt, Open Graph and JSON-LD all
// read it. When the .co.ke domain is live, attach it to the Worker in Cloudflare FIRST, then change
// this one line. src/server.ts then 301-redirects the old workers.dev address to it.
export const SITE_URL = "https://signpost-studio.nairobi-websites.workers.dev";

/** The address the site used before the custom domain. Redirected to SITE_URL once they differ. */
export const LEGACY_HOSTS = ["signpost-studio.nairobi-websites.workers.dev"] as const;

export const SITE_NAME = "Signpost Studio";

export const SITE_TITLE = "Website Design in Kenya from KSh 13,000 | Signpost Studio";
export const SITE_DESCRIPTION =
  "Website design in Kenya from KSh 13,000. Fast, mobile-first business websites with WhatsApp and Google SEO for Nairobi, Mombasa, Kisumu, Nakuru and beyond.";

/** Towns served (structured data + Areas section). Work is done remotely, so all of Kenya is covered. */
export const AREAS = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Thika",
  "Kiambu",
  "Ruiru",
  "Machakos",
  "Kitengela",
  "Naivasha",
  "Nyeri",
  "Nanyuki",
  "Meru",
  "Embu",
  "Kakamega",
  "Kericho",
  "Kisii",
  "Kitale",
  "Bungoma",
  "Narok",
  "Malindi",
  "Kilifi",
  "Diani",
] as const;

/** Nairobi neighbourhoods named on the page for local searches. */
export const NAIROBI_AREAS = [
  "Westlands",
  "Kilimani",
  "Karen",
  "Lavington",
  "Kileleshwa",
  "Runda",
  "Upper Hill",
  "CBD",
  "Parklands",
  "South B & C",
  "Lang'ata",
  "Embakasi",
] as const;

export const FAQS = [
  {
    q: "How much does a website cost in Kenya?",
    a: "With Signpost Studio, a business website costs from KSh 13,000 (Starter) to KSh 42,000 (Plus) as a one-off fee, with optional hosting and maintenance at KSh 3,000 per month. You get a fixed quote before any work starts.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Most one-page business websites are live within about 7 days of receiving your content.",
  },
  {
    q: "Do you design websites for businesses outside Nairobi?",
    a: "Yes. Signpost Studio builds websites for businesses all over Kenya, from Mombasa and Kisumu to Nakuru and Eldoret. Everything is handled by WhatsApp, phone and email, so you never need to travel.",
  },
  {
    q: "Do I need a domain name already?",
    a: "No. I can register a .co.ke or .com domain for you, or connect one you already own. The domain is registered in your business's name.",
  },
  {
    q: "Will my website show up on Google?",
    a: "Every website includes on-page SEO: keyword-optimised titles and headings, fast loading, mobile-friendly design and Google Business Profile guidance. Rankings depend on your competition, but your site is built to give you the best possible start.",
  },
  {
    q: "What do I need to provide?",
    a: "Your logo if you have one, a few photos and the basics: services, prices, opening hours and contact details. I'll help with the rest.",
  },
  {
    q: "What does the hosting and maintenance plan cover?",
    a: "Hosting, SSL security, backups, domain renewal and small content updates like new hours, prices or photos.",
  },
  {
    q: "Can I update the website myself?",
    a: "You can, but most clients just send a quick WhatsApp message and let me handle it as part of the maintenance plan.",
  },
  {
    q: "How do I pay?",
    a: "50% to start and 50% at launch. The hosting and maintenance plan is billed monthly once your website is live.",
  },
] as const;
