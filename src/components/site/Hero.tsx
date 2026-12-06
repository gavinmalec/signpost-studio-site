import { Fragment, useRef, type CSSProperties } from "react";
import { ArrowRight, CheckCircle2, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/contact-details";
import { usePointerVars } from "@/hooks/use-pointer";
import { Magnetic } from "./Magnetic";
import coverFern from "@/assets/cover-she-hair-salon.webp";
import brewHero from "@/assets/demo/brew-hero-small.webp";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

const PROMISES = [
  "Fixed price in KSh",
  "Live in about 7 days",
  "Pay 50% now, 50% at launch",
  "Your own .co.ke domain",
];

const LEAD = ["Website", "design", "in", "Kenya", "that"];
const PUNCH = ["brings", "you", "customers"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  usePointerVars(sectionRef);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 bg-signal-glow" />
      {/* Cursor-following glow (desktop only; the hook skips touch and reduced motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(520px_circle_at_var(--mx,70%)_var(--my,30%),color-mix(in_oklab,var(--primary)_12%,transparent),transparent_70%)] [@media(pointer:fine)]:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[1fr_1fr] lg:gap-8">
        <div>
          <p className="eyebrow-badge fade-up mb-6 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-highlight/60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-highlight" />
            </span>
            Web design studio · Kenya
          </p>

          {/* Words are separate inline blocks so they can rise in turn; real spaces sit between
              them so the heading still wraps normally and reads as one sentence. */}
          <h1 className="text-[2.6rem] leading-[1.02] text-foreground sm:text-6xl lg:text-[4.1rem]">
            {LEAD.map((w, i) => (
              <Fragment key={w}>
                <span className="hero-word" style={{ "--i": i } as CSSProperties}>
                  {w}
                </span>{" "}
              </Fragment>
            ))}
            <span className="ink-underline is-drawing text-signal-text">
              {PUNCH.map((w, i) => (
                <Fragment key={w}>
                  {i > 0 && " "}
                  <span className="hero-word" style={{ "--i": LEAD.length + i } as CSSProperties}>
                    {w}
                  </span>
                </Fragment>
              ))}
            </span>
            <span
              className="hero-word"
              style={{ "--i": LEAD.length + PUNCH.length } as CSSProperties}
            >
              .
            </span>
          </h1>

          <p
            className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ "--d": "700ms" } as CSSProperties}
          >
            Fast, mobile-first business websites that show up on Google and turn visitors into calls
            and WhatsApp enquiries. One fixed price, from{" "}
            <strong className="font-semibold text-foreground">KSh 13,000</strong>.
          </p>

          <div
            className="fade-up mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ "--d": "850ms" } as CSSProperties}
          >
            <Magnetic className="w-full sm:w-auto">
              <Button asChild variant="signal" size="xl" className="group w-full sm:w-auto">
                <a href="#contact">
                  Get a free quote
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto" strength={0.18}>
              <Button asChild variant="outlineLight" size="xl" className="group w-full sm:w-auto">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon
                    className="text-whatsapp transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  WhatsApp me<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            </Magnetic>
          </div>

          <ul className="mt-9 grid max-w-lg grid-cols-1 gap-x-6 gap-y-2.5 text-sm font-medium text-foreground sm:grid-cols-2">
            {PROMISES.map((p, i) => (
              <li
                key={p}
                className="fade-up inline-flex items-center gap-2"
                style={{ "--d": `${1000 + i * 90}ms` } as CSSProperties}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-signal-text" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="fade-up relative mx-auto w-full max-w-xl lg:max-w-none"
          style={{ "--d": "350ms" } as CSSProperties}
        >
          <DeviceStack />
        </div>
      </div>
    </section>
  );
}

/** Decorative: a real demo site in a browser, a phone version, and an incoming WhatsApp enquiry. */
function DeviceStack() {
  return (
    <div className="tilt-scene relative pb-10 pl-2 pr-6 pt-4 sm:pl-6 sm:pr-10" aria-hidden="true">
      {/* browser */}
      <div
        className="parallax overflow-hidden rounded-2xl border border-border bg-card shadow-card"
        style={{ "--depth": "-8px" } as CSSProperties}
      >
        <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex-1 truncate rounded-md bg-background px-3 py-1 text-[11px] text-muted-foreground">
            🔒 shehairsalon.co.ke
          </span>
        </div>
        <img
          src={coverFern}
          alt=""
          width={1265}
          height={536}
          fetchPriority="high"
          className="block w-full"
        />
      </div>

      {/* phone */}
      <div
        className="parallax absolute -bottom-2 -right-1 w-[38%] max-w-[190px] sm:-right-2"
        style={{ "--depth": "22px" } as CSSProperties}
      >
        <div
          className="float-y rounded-[1.6rem] border-[5px] border-foreground bg-foreground shadow-card"
          style={{ "--d": "-2s" } as CSSProperties}
        >
          <div className="overflow-hidden rounded-[1.25rem] bg-[#f6efe6] text-[#3b2417]">
            <div className="flex items-center justify-between px-3 py-2 text-[9px] font-bold">
              <span>Kahawa Coffee Cafe</span>
              <span className="h-1.5 w-4 rounded bg-[#3b2417]/30" />
            </div>
            <img
              src={brewHero}
              alt=""
              width={480}
              height={320}
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="space-y-2 p-3">
              <p className="font-display text-[13px] leading-tight">
                Kenyan coffee, brewed with care
              </p>
              <div className="flex gap-1.5">
                <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#6b3f26] py-1.5 text-[8px] font-bold text-white">
                  <Phone className="h-2.5 w-2.5" /> Call
                </span>
                <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-whatsapp py-1.5 text-[8px] font-bold text-white">
                  <WhatsAppIcon className="h-2.5 w-2.5" /> WhatsApp
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp enquiry toast: pops in, "typing…", then the message lands */}
      <div
        className="parallax absolute -left-1 top-[46%] w-[58%] max-w-[250px] sm:-left-4"
        style={{ "--depth": "34px" } as CSSProperties}
      >
        <div className="pop-in" style={{ "--d": "1.6s" } as CSSProperties}>
          <div className="float-y rounded-2xl border border-border bg-card p-3 shadow-card">
            <div className="flex items-start gap-2.5">
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon className="h-4 w-4" />
                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-destructive text-[8px] font-bold text-white ring-2 ring-card">
                  1
                </span>
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-foreground">New WhatsApp enquiry</p>
                <p className="typing-then-hide flex h-4 items-center gap-1 overflow-hidden text-muted-foreground motion-reduce:hidden">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-current" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-current" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-current" />
                </p>
                <p className="typing-then-show truncate text-[11px] text-muted-foreground">
                  "Hi, saw your website. Are you free Saturday?"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* gold sign */}
      <div
        className="parallax absolute -top-1 right-0 sm:right-2"
        style={{ "--depth": "28px" } as CSSProperties}
      >
        <div className="animate-sign-swing">
          <span className="sign-right inline-flex items-center gap-1.5 bg-highlight py-2 pl-3.5 pr-6 font-display text-sm font-extrabold text-highlight-foreground shadow-card">
            <Star className="h-3.5 w-3.5 fill-current" />
            Live in 7 days
          </span>
        </div>
      </div>
    </div>
  );
}
