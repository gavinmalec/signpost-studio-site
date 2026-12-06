import { useRef } from "react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import brewCup from "@/assets/demo/brew-cup.webp";
import brewPourover from "@/assets/demo/brew-pourover.webp";
import brewCroissants from "@/assets/demo/brew-croissants.webp";
import brewRegular from "@/assets/demo/brew-regular.webp";
import brewPastries from "@/assets/demo/brew-pastries.webp";
import brewBrewer from "@/assets/demo/brew-brewer.webp";
import { formatKsh } from "@/lib/pricing";
import { DemoBanner } from "./DemoBanner";
import { DemoPitch } from "./DemoPitch";
import { KahawaMark } from "./DemoLogos";
import { demoToast } from "./demo-toast";
import { useDemoMotion, useStage } from "./motion";
import { KahawaBoard } from "./KahawaBoard";
import { KahawaHero } from "./KahawaHero";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

/*
 * Concept: the page roasts as you read it. Each section is a roast stage, from green
 * bean to espresso, and the whole page takes that section's colour. A roast meter on
 * the edge tracks how far through the roast (and the page) you are.
 */

const ROAST = [
  { id: "green", label: "Green" },
  { id: "light", label: "Light" },
  { id: "medium", label: "Medium" },
  { id: "dark", label: "Dark" },
] as const;

const ORIGINS = [
  {
    county: "Nyeri",
    farm: "Gikanda cooperative",
    altitude: 1750,
    grade: "AA",
    notes: "Blackcurrant, grapefruit, brown sugar",
    on: "Pour-over and our house espresso",
  },
  {
    county: "Kirinyaga",
    farm: "Kii factory",
    altitude: 1800,
    grade: "AB",
    notes: "Red plum, hibiscus, cocoa nib",
    on: "Batch brew, changes every fortnight",
  },
  {
    county: "Kiambu",
    farm: "Estates near Ruiru",
    altitude: 1600,
    grade: "PB",
    notes: "Milk chocolate, toasted almond",
    on: "Cold brew, steeped 18 hours",
  },
];

const MENU = [
  {
    title: "Espresso bar",
    items: [
      ["Espresso", "House blend, Nyeri AA and Kiambu PB", 250],
      ["Americano", "Double shot over hot water", 300],
      ["Cappuccino", "Microfoam and a little cocoa", 380],
      ["Flat white", "Double ristretto, velvet milk", 400],
      ["Dawa latte", "Ginger, honey and lemon, with a shot", 450],
    ],
  },
  {
    title: "Kenyan filter",
    items: [
      ["Pour-over", "Hand-poured V60, Nyeri AA", 450],
      ["Batch brew", "Single origin from Kirinyaga", 300],
      ["Cold brew", "Kiambu PB, served over ice", 450],
    ],
  },
  {
    title: "From the oven",
    items: [
      ["Butter croissant", "Baked here before 7:00", 280],
      ["Mandazi plate", "Three, with cardamom and coconut", 250],
      ["Banana bread", "Toasted, with honey butter", 300],
      ["Cinnamon roll", "Cardamom sugar glaze", 350],
    ],
  },
  {
    title: "Breakfast",
    items: [
      ["Avocado toast", "Sourdough, chilli, lime and seeds", 750],
      ["Granola bowl", "Yoghurt, mango and passion fruit", 650],
      ["Shakshuka", "Baked eggs in spiced tomato", 900],
      ["Full breakfast", "Eggs, sausages, beans and toast", 1200],
    ],
  },
] as const;

const HOURS = [
  ["Monday to Friday", "7:00 to 18:00"],
  ["Saturday", "8:00 to 18:00"],
  ["Sunday", "8:00 to 15:00"],
];

const NAV = [
  ["#origins", "Origins"],
  ["#menu", "Menu"],
  ["#room", "The room"],
  ["#visit", "Visit"],
];

function StampRing() {
  return (
    <svg viewBox="0 0 200 200" className="k-ring" aria-hidden="true" focusable="false">
      <defs>
        <path id="k-ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="var(--k-ground)" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle
        cx="100"
        cy="100"
        r="62"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
      />
      <text className="k-ring-text">
        <textPath href="#k-ring-path">ROASTED IN WESTLANDS · KENYA AA · NAIROBI · </textPath>
      </text>
      <text x="100" y="96" textAnchor="middle" className="k-ring-big">
        AA
      </text>
      <text x="100" y="122" textAnchor="middle" className="k-ring-small">
        LOT 14
      </text>
    </svg>
  );
}

function RoastMeter() {
  return (
    <div className="k-meter" aria-hidden="true">
      <div className="k-meter-track">
        <span className="k-meter-bean" />
      </div>
      <ol>
        {ROAST.map((r) => (
          <li key={r.id} data-roast={r.id}>
            {r.label}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function KahawaCafe() {
  const root = useRef<HTMLDivElement>(null);
  useDemoMotion(root);
  useStage(root);

  return (
    <>
      <DemoBanner />
      <div ref={root} className="k-root" data-stage="green" id="top">
        <a href="#menu" className="k-skip">
          Skip to the menu
        </a>
        <header className="k-header">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label="Kahawa Coffee Cafe, back to top"
          >
            <KahawaMark className="h-10 w-10" />
            <span className="k-wordmark">
              Kahawa<span>Coffee Cafe</span>
            </span>
          </a>
          <nav aria-label="Kahawa Coffee Cafe" className="hidden gap-8 lg:flex">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="k-link">
                {label}
              </a>
            ))}
          </nav>
          <button type="button" onClick={demoToast} className="k-btn k-btn-sm">
            <span>Order on WhatsApp</span>
          </button>
        </header>
        <RoastMeter />

        <main>
          {/* Hero: drink slider */}
          <section data-stage="green" className="k-hero-slider" aria-labelledby="k-h1">
            <KahawaHero titleId="k-h1" />
          </section>

          {/* The board */}
          <section id="board" data-stage="green" aria-labelledby="k-board">
            <KahawaBoard titleId="k-board" />
          </section>

          {/* Origins: light roast */}
          <section
            id="origins"
            data-stage="light"
            className="k-section"
            aria-labelledby="k-origins"
          >
            <div className="k-wrap">
              <div className="grid gap-6 lg:grid-cols-12" data-reveal>
                <h2 id="k-origins" className="k-h2 lg:col-span-6">
                  Three counties, one bar.
                </h2>
                <p className="k-body lg:col-span-5 lg:col-start-8 lg:self-end">
                  Every bag on our shelf is traceable to the factory that washed it. The higher the
                  farm, the slower the cherry ripens, and the brighter the cup.
                </p>
              </div>
              <div className="k-ledger mt-14" role="table" aria-label="Where our coffee comes from">
                <div className="k-ledger-head" role="row">
                  <span role="columnheader">County</span>
                  <span role="columnheader">Altitude</span>
                  <span role="columnheader">Grade</span>
                  <span role="columnheader">In the cup</span>
                  <span role="columnheader">On the bar as</span>
                </div>
                {ORIGINS.map((o, i) => (
                  <div
                    key={o.county}
                    className="k-ledger-row"
                    role="row"
                    data-reveal
                    style={{ transitionDelay: `${i * 70}ms` }}
                  >
                    <span role="cell" className="k-ledger-county">
                      {o.county}
                      <small>{o.farm}</small>
                    </span>
                    <span role="cell" className="k-alt">
                      <span
                        className="k-alt-bar"
                        style={{ ["--alt" as string]: (o.altitude - 1400) / 500 }}
                        aria-hidden="true"
                      />
                      {o.altitude.toLocaleString("en-KE")} m
                    </span>
                    <span role="cell" className="k-grade">
                      {o.grade}
                    </span>
                    <span role="cell">{o.notes}</span>
                    <span role="cell" className="k-muted">
                      {o.on}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Menu: medium roast */}
          <section id="menu" data-stage="medium" className="k-section" aria-labelledby="k-menu">
            <div className="k-wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-36">
                  <h2 id="k-menu" className="k-h2" data-reveal>
                    The menu
                  </h2>
                  <p className="k-body mt-5" data-reveal>
                    Prices in shillings. Oat milk is free, because it should be. Lipa na M-Pesa at
                    the till.
                  </p>
                  <figure className="k-menu-photo mt-10 hidden lg:block" data-reveal>
                    <img
                      src={brewPourover}
                      alt="Coffee jars from different origins and a red V60 dripper on the bar"
                      width={800}
                      height={600}
                      loading="lazy"
                    />
                  </figure>
                </div>
              </div>
              <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:col-span-8">
                {MENU.map((group) => (
                  <div key={group.title} data-reveal>
                    <h3 className="k-stencil k-menu-title">{group.title}</h3>
                    <ul className="mt-5">
                      {group.items.map(([name, desc, price]) => (
                        <li key={name} className="k-item">
                          <div className="k-item-line">
                            <span className="k-item-name">{name}</span>
                            <span className="k-dots" aria-hidden="true" />
                            <span className="k-item-price">{formatKsh(price)}</span>
                          </div>
                          <p className="k-muted text-[0.95rem]">{desc}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* The room: dark roast */}
          <section id="room" data-stage="dark" className="k-section" aria-labelledby="k-room">
            <div className="k-wrap">
              <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
                <h2 id="k-room" className="k-h2">
                  Brick, jute and a very good grinder.
                </h2>
                <button type="button" onClick={demoToast} className="k-link k-link-strong">
                  @kahawacoffee.ke on Instagram{" "}
                  <ArrowUpRight className="inline h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="k-collage mt-14">
                {[
                  [brewBrewer, "The corner by the window, where the regulars sit", "a"],
                  [brewCroissants, "Croissants, out of the oven at 6:40", "b"],
                  [brewRegular, "Kevin, here most mornings since we opened", "c"],
                  [brewPastries, "Pain au chocolat on the bench", "d"],
                  [brewCup, "Takeaway, for the walk to Sarit", "e"],
                ].map(([src, cap, area]) => (
                  <figure key={area} className={`k-tile k-tile-${area}`} data-reveal>
                    <img src={src} alt={cap} loading="lazy" width={800} height={800} />
                    <figcaption>{cap}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* Visit: espresso */}
          <section id="visit" data-stage="dark" className="k-section" aria-labelledby="k-visit">
            <div className="k-wrap grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7" data-reveal>
                <p className="k-stencil">Woodvale Grove · Westlands · Nairobi</p>
                <h2 id="k-visit" className="k-display k-display-sm mt-5">
                  Two minutes from Sarit, five from Westgate.
                </h2>
                <div className="mt-10 flex flex-wrap gap-4">
                  <button type="button" onClick={demoToast} className="k-btn">
                    <span>
                      <WhatsAppIcon className="mr-2 inline h-4 w-4" aria-hidden="true" />
                      Order ahead on WhatsApp
                    </span>
                  </button>
                  <button type="button" onClick={demoToast} className="k-btn k-btn-ghost">
                    <span>
                      <Phone className="mr-2 inline h-4 w-4" aria-hidden="true" />
                      0700 000 000
                    </span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5" data-reveal>
                <h3 className="k-stencil">Opening hours</h3>
                <dl className="k-hours mt-4">
                  {HOURS.map(([d, h]) => (
                    <div key={d}>
                      <dt>{d}</dt>
                      <dd>{h}</dd>
                    </div>
                  ))}
                </dl>
                <svg
                  viewBox="0 0 320 170"
                  className="k-map mt-10"
                  role="img"
                  aria-label="Map: Kahawa is on Woodvale Grove, between Mpaka Road and Waiyaki Way"
                >
                  <path d="M0 132 L320 104" className="k-road k-road-main" />
                  <path d="M206 0 L232 170" className="k-road" />
                  <path d="M40 0 C70 60 110 90 150 170" className="k-road" />
                  <path d="M118 36 L300 22" className="k-road k-road-thin" />
                  <text x="10" y="150" className="k-map-label">
                    Waiyaki Way
                  </text>
                  <text x="236" y="70" className="k-map-label">
                    Mpaka Rd
                  </text>
                  <text x="196" y="52" className="k-map-label">
                    Woodvale Grove
                  </text>
                  <circle cx="176" cy="33" r="9" className="k-pin" />
                  <circle cx="176" cy="33" r="18" className="k-pin-ring" />
                </svg>
                <p className="k-muted mt-3 flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Parking on the grove, or a short
                  walk from the matatu stage.
                </p>
              </div>
            </div>
          </section>
        </main>

        <DemoPitch demo="Kahawa Coffee Cafe" kind="café or restaurant" tier="Plus" />

        <footer className="k-footer">
          <div className="k-wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="k-wordmark">
              Kahawa<span>Coffee Cafe</span>
            </span>
            <p className="k-muted text-sm">
              A demo website by Signpost Studio. Kahawa Coffee Cafe is a fictional business.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
