import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Phone } from "lucide-react";
import ridgeHero from "@/assets/demo/ridge-hero.webp";
import ridgeTower from "@/assets/demo/ridge-tower.webp";
import ridgeRooftops from "@/assets/demo/ridge-rooftops.webp";
import { formatKsh } from "@/lib/pricing";
import { DemoBanner } from "./DemoBanner";
import { DemoPitch } from "./DemoPitch";
import { House3D } from "./House3D";
import { SendButton } from "./SendButton";
import { RidgeMark } from "./DemoLogos";
import { demoToast } from "./demo-toast";
import { useDemoMotion } from "./motion";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

/*
 * Concept: the page is one water line. A pipe runs down the left of every section and
 * fills as you scroll; each section sits on a valve that opens when you reach it.
 * Services read like a spec sheet, the storage section is a drawing of a real
 * Nairobi rooftop setup, and the job steps run along a horizontal pipe.
 */

const SERVICES = [
  {
    code: "LK",
    job: "Leaks and burst pipes",
    body: "Dripping taps, burst lines and hidden leaks traced and fixed.",
    from: 2500,
    time: "Same day",
  },
  {
    code: "DR",
    job: "Blocked drains",
    body: "Sinks, showers, toilets and outside drains cleared with the right rods.",
    from: 3000,
    time: "1 to 2 hours",
  },
  {
    code: "WH",
    job: "Water heaters",
    body: "Electric and solar heaters repaired, serviced or fitted new.",
    from: 4500,
    time: "Half a day",
  },
  {
    code: "TP",
    job: "Tanks and booster pumps",
    body: "Rooftop and ground tanks, pumps and pressure switches.",
    from: 6000,
    time: "1 day",
  },
  {
    code: "BK",
    job: "Bathroom and kitchen fit-outs",
    body: "Sinks, showers, toilets and kitchen lines for renovations.",
    from: 15000,
    time: "2 to 5 days",
  },
];

const ZONES = [
  {
    zone: "West",
    eta: "About 45 minutes",
    areas: ["Westlands", "Parklands", "Kileleshwa", "Lavington", "Kitisuru"],
  },
  { zone: "North", eta: "About 60 minutes", areas: ["Runda", "Gigiri", "Muthaiga", "Ridgeways"] },
  {
    zone: "Central and south",
    eta: "About 50 minutes",
    areas: ["Kilimani", "Upper Hill", "South B", "South C", "Lang'ata"],
  },
  { zone: "Further out", eta: "Book ahead", areas: ["Karen", "Embakasi", "Syokimau", "Ruaka"] },
];

const STEPS = [
  [
    "You call or send a photo",
    "Tell us what is leaking, blocked or cold. A photo on WhatsApp helps us bring the right parts.",
  ],
  [
    "Fixed quote, before we touch anything",
    "We look, explain the problem in plain words and give you one price.",
  ],
  ["The work, done tidily", "Shoe covers on, dust sheets down, old parts taken away with us."],
  [
    "We test it in front of you",
    "Pressure, flow and no drips. Then you pay by M-Pesa or bank transfer.",
  ],
] as const;

const NAV = [
  ["#services", "Services"],
  ["#storage", "Tanks and pumps"],
  ["#areas", "Areas"],
  ["#quote", "Get a quote"],
];

function Valve({ label }: { label: string }) {
  return (
    <div className="r-valve" data-reveal aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="15" className="r-valve-body" />
        <g className="r-valve-handle">
          <rect x="21" y="2" width="6" height="18" rx="3" />
        </g>
        <circle cx="24" cy="24" r="4" className="r-valve-hub" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

function StorageDrawing() {
  return (
    <svg
      viewBox="0 0 640 450"
      className="r-drawing"
      role="img"
      aria-labelledby="r-draw-title r-draw-desc"
    >
      <title id="r-draw-title">A rooftop tank setup</title>
      <desc id="r-draw-desc">
        Water from the county main fills a ground tank. A booster pump lifts it to a rooftop tank,
        which feeds the house by gravity, so the taps keep running on rationing days.
      </desc>
      <g transform="translate(40 20)">
        {/* house */}
        <path d="M250 400 V230 L360 160 L470 230 V400 Z" className="r-d-house" />
        <rect x="300" y="300" width="40" height="100" className="r-d-door" />
        <rect x="380" y="260" width="50" height="40" className="r-d-window" />
        {/* rooftop tank */}
        <rect x="390" y="98" width="70" height="62" rx="10" className="r-d-tank" />
        <rect x="390" y="128" width="70" height="32" rx="0" className="r-d-water" />
        {/* ground tank */}
        <rect x="40" y="300" width="110" height="100" rx="12" className="r-d-tank" />
        <rect x="40" y="335" width="110" height="65" className="r-d-water" />
        {/* pump */}
        <circle cx="200" cy="380" r="18" className="r-d-pump" />
        {/* pipes */}
        <path d="M0 392 H40" className="r-d-pipe" />
        <path d="M150 380 H182" className="r-d-pipe" />
        <path d="M218 380 H230 V70 H425 V98" className="r-d-pipe" />
        <path d="M425 160 V215 H330 V300" className="r-d-pipe" />
        <path d="M0 392 H40" className="r-d-flow" />
        <path d="M150 380 H182" className="r-d-flow" />
        <path d="M218 380 H230 V70 H425 V98" className="r-d-flow" />
        <path d="M425 160 V215 H330 V300" className="r-d-flow" />
      </g>
      {/* labels sit outside the drawing, next to their parts */}
      <g className="r-d-label">
        <text x="300" y="76">
          Rising main
        </text>
        <text x="524" y="146">
          Rooftop tank
        </text>
        <text x="524" y="162">
          2,000 L
        </text>
        <text x="524" y="238">
          Gravity feed
        </text>
        <text x="524" y="254">
          to the taps
        </text>
        <text x="80" y="306">
          Ground tank, 5,000 L
        </text>
        <text x="0" y="442">
          County main
        </text>
        <text x="205" y="442">
          Booster pump
        </text>
      </g>
    </svg>
  );
}

const fieldCls = "r-field";

export function RidgePlumbing() {
  const root = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [mode, setMode] = useState<"supply" | "rationing">("supply");
  const [switching, setSwitching] = useState(false);
  useDemoMotion(root);

  const pick = (next: "supply" | "rationing") => {
    if (next === mode || switching) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMode(next);
      return;
    }
    setSwitching(true);
    window.setTimeout(() => setMode(next), 380);
    window.setTimeout(() => setSwitching(false), 1150);
  };

  const onQuote = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    demoToast();
  };

  return (
    <>
      <DemoBanner />
      <div ref={root} className="r-root" id="top">
        <a href="#quote" className="r-skip">
          Skip to the quote form
        </a>
        <header className="r-header">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label="Ridge Plumbing, back to top"
          >
            <RidgeMark className="h-10 w-10" />
            <span className="r-wordmark">
              Ridge<span>Plumbing · Nairobi</span>
            </span>
          </a>
          <nav aria-label="Ridge Plumbing" className="hidden items-center gap-7 lg:flex">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="r-navlink">
                {label}
              </a>
            ))}
          </nav>
          <button type="button" onClick={demoToast} className="r-btn r-btn-call r-btn-sm">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">0700 000 000</span>
            <span className="sm:hidden">Call</span>
          </button>
        </header>

        <main className="r-main">
          <div className="r-pipe" aria-hidden="true">
            <div className="r-pipe-water" />
          </div>

          {/* Hero: supply day / rationing day */}
          <section
            className={`r-scene r-scene-${mode}${switching ? " is-switching" : ""}`}
            aria-labelledby="r-h1"
          >
            <div className="r-scene-photo" aria-hidden="true">
              <img src={ridgeTower} alt="" width={2000} height={1500} fetchPriority="high" />
            </div>
            <div className="r-scene-water" aria-hidden="true">
              <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                <path d="M0 60 C 240 20, 480 100, 720 60 S 1200 20, 1440 60 V120 H0 Z" />
              </svg>
            </div>
            <div className="r-scene-ui">
              <p className="r-mono r-scene-kicker">
                Nairobi · Plumbing and water systems · Open 24 hours
              </p>
              <h1 id="r-h1" className="r-scene-title">
                <span className="r-scene-l1">
                  {mode === "supply" ? "Burst pipe at 2 a.m.?" : "No county water today?"}
                </span>
                <span className="r-scene-l2">
                  {mode === "supply" ? "We pick up." : "Your tank takes over."}
                </span>
              </h1>
              <div className="r-scene-actions">
                <button type="button" onClick={demoToast} className="r-btn r-btn-call">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call 0700 000 000
                </button>
                <a href="#quote" className="r-btn r-btn-glass">
                  Get a fixed quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="r-dock">
                <div className="r-toggle" role="group" aria-label="Show the house on">
                  <button
                    type="button"
                    aria-pressed={mode === "supply"}
                    onClick={() => pick("supply")}
                  >
                    <b>Supply day</b>
                    <small>Mains running</small>
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "rationing"}
                    onClick={() => pick("rationing")}
                  >
                    <b>Rationing day</b>
                    <small>Tank and pump</small>
                  </button>
                </div>
                <p className="r-scene-cap" aria-live="polite">
                  {mode === "supply"
                    ? "Leaks, blocked drains, heaters, tanks and pumps across Nairobi. One fixed price before we start."
                    : "We size the ground tank, fit a booster pump and plumb a rooftop tank, so your taps keep running."}
                </p>
              </div>
            </div>
            <Valve label="Mains on" />
          </section>

          {/* Services as a spec sheet */}
          <section id="services" className="r-sec r-paper" aria-labelledby="r-services">
            <Valve label="Services" />
            <div className="r-wrap">
              <div className="grid gap-6 lg:grid-cols-12" data-reveal>
                <h2 id="r-services" className="r-h2 lg:col-span-6">
                  What we fix, and what it costs.
                </h2>
                <p className="r-body lg:col-span-5 lg:col-start-8 lg:self-end">
                  Starting prices include the call-out within our areas. Parts are extra and shown
                  on your quote before we order them.
                </p>
              </div>
              <ul className="r-spec mt-12">
                <li className="r-spec-head" aria-hidden="true">
                  <span>Code</span>
                  <span>Job</span>
                  <span>Typical time</span>
                  <span>From</span>
                </li>
                {SERVICES.map((s, i) => (
                  <li
                    key={s.code}
                    className="r-spec-row"
                    data-reveal
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <span className="r-spec-code">{s.code}</span>
                    <span>
                      <strong className="r-spec-job">{s.job}</strong>
                      <span className="r-muted block">{s.body}</span>
                    </span>
                    <span className="r-mono r-spec-time">{s.time}</span>
                    <span className="r-spec-price">{formatKsh(s.from)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Storage */}
          <section id="storage" className="r-sec r-paper-2" aria-labelledby="r-storage">
            <Valve label="Storage" />
            <div className="r-wrap grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5" data-reveal>
                <h2 id="r-storage" className="r-h2">
                  Rationing days, sorted.
                </h2>
                <p className="r-body mt-6">
                  When the county supply only runs two days a week, the fix is storage and pressure.
                  We size the ground tank, fit a booster pump with a pressure switch, and plumb a
                  rooftop tank so your taps run by gravity even when the power is off.
                </p>
                <button type="button" onClick={demoToast} className="r-btn r-btn-dark mt-9">
                  Book a free site visit <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="lg:col-span-7" data-reveal>
                <House3D mode={mode} fallback={<StorageDrawing />} />
                <div className="r-toggle r-toggle-sm" role="group" aria-label="Show the model on">
                  <button
                    type="button"
                    aria-pressed={mode === "supply"}
                    onClick={() => pick("supply")}
                  >
                    <b>Supply day</b>
                    <small>County main running</small>
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "rationing"}
                    onClick={() => pick("rationing")}
                  >
                    <b>Rationing day</b>
                    <small>Tanks carry the house</small>
                  </button>
                </div>
                <ol className="r-legend">
                  <li>County main fills the ground tank, 5,000 L</li>
                  <li>A booster pump lifts it up the rising main</li>
                  <li>The rooftop tank, 2,000 L, feeds your taps by gravity</li>
                </ol>
              </div>
            </div>
          </section>

          {/* Areas */}
          <section id="areas" className="r-sec r-paper" aria-labelledby="r-areas">
            <Valve label="Areas" />
            <div className="r-wrap">
              <h2 id="r-areas" className="r-h2 max-w-3xl" data-reveal>
                Vans out of Westlands, across the city every day.
              </h2>
              <figure className="r-rooftops mt-10" data-reveal>
                <img
                  src={ridgeRooftops}
                  alt="Nairobi rooftops from above, red tiles and flat roofs among the trees"
                  loading="lazy"
                  width={1400}
                  height={788}
                />
                <figcaption className="r-mono">
                  Nairobi from above. Most of these roofs carry a tank.
                </figcaption>
              </figure>
              <div className="r-zones mt-12">
                {ZONES.map((z, i) => (
                  <div
                    key={z.zone}
                    className="r-zone"
                    data-reveal
                    style={{ transitionDelay: `${i * 70}ms` }}
                  >
                    <h3 className="r-zone-name">{z.zone}</h3>
                    <p className="r-mono r-zone-eta">{z.eta}</p>
                    <ul>
                      {z.areas.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Steps along a horizontal pipe */}
          <section className="r-sec r-paper-2" aria-labelledby="r-steps">
            <Valve label="The job" />
            <div className="r-wrap">
              <h2 id="r-steps" className="r-h2" data-reveal>
                How a job goes.
              </h2>
              <ol className="r-steps mt-14">
                {STEPS.map(([t, b], i) => (
                  <li key={t} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                    <span className="r-step-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3 className="r-step-title">{t}</h3>
                    <p className="r-muted mt-2">{b}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Quote */}
          <section id="quote" className="r-sec r-hero" aria-labelledby="r-quote">
            <Valve label="Outlet" />
            <div className="r-wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5" data-reveal>
                <h2 id="r-quote" className="r-h2">
                  Tell us what's wrong. We'll reply within the hour.
                </h2>
                <p className="r-lede mt-6">
                  Emergencies: call, don't type. We answer around the clock.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button type="button" onClick={demoToast} className="r-btn r-btn-call">
                    <Phone className="h-5 w-5" aria-hidden="true" /> Call now
                  </button>
                  <button type="button" onClick={demoToast} className="r-btn r-btn-ghost">
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp a photo
                  </button>
                </div>
                <figure className="r-hero-photo r-quote-photo mt-10 hidden lg:block">
                  <img
                    src={ridgeHero}
                    alt="Joseph, Ridge's lead plumber, in blue overalls and cap"
                    loading="lazy"
                    width={900}
                    height={1100}
                  />
                  <figcaption className="r-tag">
                    <span className="r-mono">Lead plumber</span>
                    <strong>Joseph, on the tools since 2009</strong>
                  </figcaption>
                </figure>
              </div>
              <form onSubmit={onQuote} className="r-form lg:col-span-6 lg:col-start-7" data-reveal>
                {sent ? (
                  <div className="r-sent" role="status">
                    <Check className="h-8 w-8" aria-hidden="true" />
                    <p className="r-h3">Thanks. This is a demo, so nothing was sent.</p>
                    <button type="button" className="r-navlink" onClick={() => setSent(false)}>
                      Fill it in again
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="r-label">
                        Your name
                        <input className={fieldCls} name="name" autoComplete="name" required />
                      </label>
                      <label className="r-label">
                        Phone number
                        <input
                          className={fieldCls}
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="07XX XXX XXX"
                          required
                        />
                      </label>
                      <label className="r-label">
                        Area
                        <select className={fieldCls} name="area" defaultValue="">
                          <option value="" disabled>
                            Choose your area
                          </option>
                          {ZONES.flatMap((z) => z.areas).map((a) => (
                            <option key={a}>{a}</option>
                          ))}
                        </select>
                      </label>
                      <label className="r-label">
                        Job
                        <select className={fieldCls} name="job" defaultValue="">
                          <option value="" disabled>
                            What needs doing
                          </option>
                          {SERVICES.map((s) => (
                            <option key={s.code}>{s.job}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label className="r-label mt-5 block">
                      What's happening?
                      <textarea
                        className={fieldCls}
                        name="message"
                        rows={4}
                        placeholder="The kitchen sink drains slowly and smells..."
                      />
                    </label>
                    <SendButton label="Send for a quote" className="mt-7" />
                  </>
                )}
              </form>
            </div>
          </section>
        </main>

        <DemoPitch demo="Ridge Plumbing" kind="trade or home services business" tier="Standard" />

        <footer className="r-footer">
          <div className="r-wrap flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="r-wordmark">
              Ridge<span>Plumbing · Nairobi</span>
            </span>
            <p className="r-muted text-sm">
              A demo website by Signpost Studio. Ridge Plumbing is a fictional business.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
