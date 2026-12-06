export const PACKAGES = ["Not sure yet", "Starter", "Standard", "Plus"] as const;
export type PackageName = (typeof PACKAGES)[number];

export interface Tier {
  name: Exclude<PackageName, "Not sure yet">;
  price: number;
  blurb: string;
  features: string[];
  popular?: boolean;
}

export const TIERS: Tier[] = [
  {
    name: "Starter",
    price: 13000,
    blurb: "A professional online presence, fast.",
    features: [
      "One-page website, up to 4 sections",
      "Mobile-friendly design",
      "Contact details and Google Map",
      "1 round of changes",
    ],
  },
  {
    name: "Standard",
    price: 26000,
    popular: true,
    blurb: "Everything most Kenyan businesses need.",
    features: [
      "One-page website, up to 7 sections",
      "Enquiry form and WhatsApp button",
      "On-page SEO and Google Business Profile setup",
      "Help writing your website copy",
      "2 rounds of changes",
    ],
  },
  {
    name: "Plus",
    price: 42000,
    blurb: "For brands ready to stand out.",
    features: [
      "Everything in Standard",
      "Custom graphics and photo editing",
      "Booking or menu integration",
      "Google Analytics setup",
      "3 rounds of changes",
    ],
  },
];

export const CARE_PLAN_MONTHLY = 3000;

/** Share of the package price paid up front to start work; the balance is due before launch. */
export const DEPOSIT_PERCENT = 50;

/** Formats a shilling amount, e.g. 13000 -> "KSh 13,000". */
export const formatKsh = (amount: number) => `KSh ${amount.toLocaleString("en-US")}`;
