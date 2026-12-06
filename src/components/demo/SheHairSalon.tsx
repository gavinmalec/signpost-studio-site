import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Clock, MapPin, Phone } from "lucide-react";
import fernHero from "@/assets/demo/fern-hero.webp";
import sheSunset from "@/assets/demo/she-sunset.webp";
import fernBraidsPortrait from "@/assets/demo/fern-braids-portrait.webp";
import fernBraiding from "@/assets/demo/fern-braiding.webp";
import fernKnotless from "@/assets/demo/fern-knotless.webp";
import fernNatural from "@/assets/demo/fern-natural.webp";
import fernLongBraids from "@/assets/demo/fern-long-braids.webp";
import fernSalonFloor from "@/assets/demo/fern-salon-floor.webp";
import { formatKsh } from "@/lib/pricing";
import { DemoBanner } from "./DemoBanner";
import { DemoPitch } from "./DemoPitch";
import { SendButton } from "./SendButton";
import { demoToast } from "./demo-toast";
import { useDemoMotion } from "./motion";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

/*
 * Concept: parting lines. Every braid starts with a parting, so the page is drawn in
 * them: curved parts sweep through the hero, divide each section and frame the
 * lookbook. They draw themselves in as you arrive and sway a little at rest.
 */

const MENU = {
  Braids: [
    ["Knotless braids, medium", "Mid-back length, hair included", "5 to 6 hours", 6500],
    ["Knotless braids, small", "Mid-back length, hair included", "7 to 8 hours", 9000],
    ["Box braids", "Shoulder to mid-back", "5 hours", 5500],
    ["Cornrows, straight back", "Your own hair or with extensions", "1 to 2 hours", 1500],
    ["Fulani braids", "Cornrows at the front, braids at the back", "4 hours", 5000],
  ],
  "Natural hair": [
    ["Wash and deep treatment", "Steam, protein or moisture, your choice", "1 hour", 1800],
    ["Silk press", "Wash, blow-dry and press, heat protected", "2 hours", 3500],
    ["Twist out", "Two-strand twists set to dry", "2 hours", 2500],
    ["Trim and shape", "Dry cut to suit your curl pattern", "45 minutes", 1500],
  ],
  Locs: [
    ["Starter locs", "Comb coils or two-strand twists", "3 hours", 4500],
    ["Retwist and style", "Palm roll, with a simple style", "2 hours", 2500],
    ["Loc repair", "Thinning roots and breakage", "From 1 hour", 1500],
  ],
  "Hands and feet": [
    ["Gel manicure", "Shape, cuticles and gel colour", "1 hour", 1800],
    ["Spa pedicure", "Soak, scrub, massage and polish", "75 minutes", 2200],
  ],
} as const;

type Category = keyof typeof MENU;
const CATEGORIES = Object.keys(MENU) as Category[];

const LOOKS = [
  {
    img: fernKnotless,
    name: "Knotless",
    detail: "Medium, mid-back · from KSh 6,500",
    alt: "Knotless braids from behind, falling past the shoulders",
  },
  {
    img: fernLongBraids,
    name: "Waist length",
    detail: "Small box braids · from KSh 9,000",
    alt: "Long braids gathered into a high bun with a few loose at the front",
  },
  {
    img: fernNatural,
    name: "Natural",
    detail: "Wash, treat and shape · from KSh 1,800",
    alt: "A full natural afro, freshly shaped",
  },
  {
    img: fernBraiding,
    name: "Cornrows",
    detail: "Straight back · from KSh 1,500",
    alt: "Hands parting and braiding neat cornrows",
  },
];

const NAV = [
  ["#prices", "Prices"],
  ["#looks", "Looks"],
  ["#floor", "The salon"],
  ["#book", "Book"],
];

/** Curved parting lines. `variant` changes the sweep so dividers don't repeat. */
function Partings({ variant = 0, className = "" }: { variant?: number; className?: string }) {
  const lines = Array.from({ length: 7 }, (_, i) => {
    const y = 20 + i * 26;
    const bend = variant % 2 === 0 ? 70 : -70;
    return `M-20 ${y + bend * 0.4} C 260 ${y - bend}, 520 ${y + bend}, 820 ${y - bend * 0.3} S 1180 ${y + bend * 0.6}, 1460 ${y}`;
  });
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      className={`s-parts ${className}`}
      data-draw
      aria-hidden="true"
      focusable="false"
    >
      {lines.map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ ["--i" as string]: i }} />
      ))}
    </svg>
  );
}

export function SheHairSalon() {
  const root = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<Category>("Braids");
  const [sent, setSent] = useState(false);
  useDemoMotion(root);

  const onBook = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    demoToast();
  };

  return (
    <>
      <DemoBanner />
      <div ref={root} className="s-root" id="top">
        <a href="#book" className="s-skip">
          Skip to booking
        </a>
        <header className="s-header">
          <a href="#top" className="s-wordmark" aria-label="She Hair Salon, back to top">
            She<span>Hair salon · Kilimani</span>
          </a>
          <nav aria-label="She Hair Salon" className="hidden items-center gap-8 lg:flex">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="s-link">
                {label}
              </a>
            ))}
          </nav>
          <a href="#book" className="s-btn s-btn-sm">
            Book a chair
          </a>
        </header>

        <main>
          {/* Hero: editorial cover */}
          <section className="s-cover" aria-labelledby="s-h1">
            <img
              className="s-cover-photo"
              src={sheSunset}
              alt=""
              width={2000}
              height={1333}
              fetchPriority="high"
              aria-hidden="true"
            />
            <span className="s-cover-grid" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="s-cover-mark" aria-hidden="true">
              She
            </span>
            <div className="s-cover-ui">
              <h1 id="s-h1" className="s-cover-title">
                <span className="s-cover-l1">Braids, locs and</span>
                <span className="s-cover-l2">natural hair,</span>
                <em className="s-cover-l3">done with patience.</em>
              </h1>
              <div className="s-cover-side">
                <p className="s-cover-star">
                  <span aria-hidden="true">✶</span> Argwings Kodhek Road, Kilimani
                </p>
                <div className="s-cover-cta">
                  <p>
                    Tension-free braiding, honest timings and a wash with every booking. Bring your
                    inspiration photo.
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    <a href="#book" className="s-pill">
                      Book a chair
                    </a>
                    <a href="#prices" className="s-round" aria-label="See the price list">
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
              <p className="s-cover-tags" aria-label="Most booked">
                Knotless
                <br />
                Locs
                <br />
                Silk press
              </p>
            </div>
          </section>

          {/* Prices */}
          <section id="prices" className="s-sec" aria-labelledby="s-prices">
            <div className="s-wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4" data-reveal>
                <h2 id="s-prices" className="s-h2">
                  Prices, <em>with the hours.</em>
                </h2>
                <p className="s-body mt-6">
                  Every braiding price includes a wash, blow-dry and the hair. Long or thick hair
                  may add time, and we'll tell you before we start.
                </p>
                <div className="s-tabs mt-10" role="group" aria-label="Service category">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className="s-tab"
                      aria-pressed={cat === c}
                      onClick={() => setCat(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <img
                  src={fernBraidsPortrait}
                  alt="A client smiling with long knotless braids in a high bun"
                  className="s-price-photo mt-10 hidden lg:block"
                  loading="lazy"
                  width={600}
                  height={800}
                />
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <h3 className="s-cat" aria-live="polite">
                  {cat}
                </h3>
                <ul key={cat} className="s-menu">
                  {MENU[cat].map(([name, desc, time, price], i) => (
                    <li key={name} className="s-row" style={{ ["--i" as string]: i }}>
                      <div>
                        <p className="s-row-name">{name}</p>
                        <p className="s-muted text-[0.95rem]">{desc}</p>
                      </div>
                      <p className="s-row-time">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {time}
                      </p>
                      <p className="s-row-price">{formatKsh(price)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <Partings variant={1} className="s-divider" />

          {/* Lookbook */}
          <section id="looks" className="s-sec s-sec-tight" aria-labelledby="s-looks">
            <div className="s-wrap">
              <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
                <h2 id="s-looks" className="s-h2">
                  From the <em>lookbook.</em>
                </h2>
                <button type="button" onClick={demoToast} className="s-link s-link-strong">
                  More on Instagram, @shehair.ke
                </button>
              </div>
              <ul className="s-looks mt-12">
                {LOOKS.map((l, i) => (
                  <li
                    key={l.name}
                    className="s-look"
                    data-reveal
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <a
                      href="#book"
                      className="s-look-link"
                      aria-label={`Book ${l.name}, ${l.detail}`}
                    >
                      <img src={l.img} alt={l.alt} loading="lazy" width={700} height={933} />
                      <span className="s-look-name" aria-hidden="true">
                        {l.name}
                      </span>
                      <span className="s-look-detail" aria-hidden="true">
                        {l.detail}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* The floor */}
          <section id="floor" className="s-sec s-dark" aria-labelledby="s-floor">
            <div className="s-wrap grid items-center gap-12 lg:grid-cols-12">
              <figure className="s-floor-photo lg:col-span-6" data-reveal>
                <img
                  src={fernSalonFloor}
                  alt="Stylists braiding clients' hair on a busy afternoon at the salon"
                  loading="lazy"
                  width={1000}
                  height={750}
                />
              </figure>
              <div className="lg:col-span-5 lg:col-start-8" data-reveal>
                <h2 id="s-floor" className="s-h2">
                  Six chairs, <em>no rushing.</em>
                </h2>
                <ul className="s-promises mt-8">
                  {[
                    [
                      "A consultation first",
                      "Ten minutes to agree the style, length and tension before anyone picks up a comb.",
                    ],
                    [
                      "Gentle on your edges",
                      "We braid without pulling the hairline tight, and we'll say no to styles that would.",
                    ],
                    [
                      "Wi-Fi, tea and a plug",
                      "Long sittings are easier with a charged phone and a cup of chai.",
                    ],
                  ].map(([t, b]) => (
                    <li key={t}>
                      <Check className="h-5 w-5 flex-none" aria-hidden="true" />
                      <div>
                        <p className="s-row-name">{t}</p>
                        <p className="s-muted mt-1">{b}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Book */}
          <section id="book" className="s-sec" aria-labelledby="s-book">
            <Partings variant={2} className="s-book-parts" />
            <div className="s-wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5" data-reveal>
                <h2 id="s-book" className="s-h2">
                  Book a chair.
                </h2>
                <p className="s-body mt-6">
                  We confirm every booking on WhatsApp within the hour and ask for a KSh 1,000
                  M-Pesa deposit for sittings over three hours.
                </p>
                <img
                  src={fernHero}
                  alt="A client smiling in the salon chair while her braids are finished"
                  className="s-book-photo mt-10 hidden lg:block"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <form onSubmit={onBook} className="s-form lg:col-span-6 lg:col-start-7" data-reveal>
                {sent ? (
                  <div className="s-sent" role="status">
                    <p className="s-h3">Thank you. This is a demo, so no booking was made.</p>
                    <button
                      type="button"
                      className="s-link s-link-strong"
                      onClick={() => setSent(false)}
                    >
                      Start again
                    </button>
                  </div>
                ) : (
                  <>
                    <label className="s-label">
                      Style
                      <select className="s-field" name="style" defaultValue="">
                        <option value="" disabled>
                          Choose a service
                        </option>
                        {CATEGORIES.map((c) => (
                          <optgroup key={c} label={c}>
                            {MENU[c].map(([n]) => (
                              <option key={n}>{n}</option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </label>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <label className="s-label">
                        Day
                        <input className="s-field" type="date" name="date" required />
                      </label>
                      <fieldset className="s-times sm:col-span-2">
                        <legend className="s-label">Time</legend>
                        <div className="s-time-list">
                          {["8:00", "9:00", "10:00", "11:00", "13:00", "14:00", "15:00"].map(
                            (t, i) => (
                              <label key={t} className="s-time">
                                <input
                                  type="radio"
                                  name="time"
                                  value={t}
                                  defaultChecked={i === 1}
                                />
                                <span>{t}</span>
                              </label>
                            ),
                          )}
                        </div>
                      </fieldset>
                      <label className="s-label">
                        Your name
                        <input className="s-field" name="name" autoComplete="name" required />
                      </label>
                      <label className="s-label">
                        WhatsApp number
                        <input
                          className="s-field"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="07XX XXX XXX"
                          required
                        />
                      </label>
                    </div>
                    <SendButton label="Request this booking" className="mt-7" />
                  </>
                )}
              </form>
            </div>
          </section>
        </main>

        <DemoPitch demo="She Hair Salon" kind="salon or spa" tier="Plus" />

        <footer className="s-footer">
          <div className="s-wrap grid gap-10 md:grid-cols-3">
            <div>
              <p className="s-wordmark">
                She<span>Hair salon · Kilimani</span>
              </p>
            </div>
            <ul className="grid gap-2 text-[0.95rem]">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Argwings Kodhek Road, Kilimani
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" /> Tuesday to Sunday, 8:00 to 19:00
              </li>
              <li>
                <button
                  type="button"
                  onClick={demoToast}
                  className="s-link flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> 0700 000 000
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={demoToast}
                  className="s-link flex items-center gap-2"
                >
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                </button>
              </li>
            </ul>
            <p className="s-muted text-sm md:text-right">
              A demo website by Signpost Studio. She Hair Salon is a fictional business.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
