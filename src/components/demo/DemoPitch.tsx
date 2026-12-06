import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TIERS, formatKsh } from "@/lib/pricing";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/contact-details";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { CountUp } from "@/components/site/CountUp";
import { Magnetic } from "@/components/site/Magnetic";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  /** The demo business, e.g. "Kahawa Coffee Cafe". */
  demo: string;
  /** What kind of business would want this, e.g. "café or restaurant". */
  kind: string;
  /** The Signpost package closest to this demo. */
  tier: "Starter" | "Standard" | "Plus";
};

/**
 * Signpost-branded closing panel at the end of every demo site: what it would cost,
 * and one tap to start. Sits outside the demo's own theme, like the top banner.
 */
export function DemoPitch({ demo, kind, tier }: Props) {
  const t = TIERS.find((x) => x.name === tier)!;
  const lowest = Math.min(...TIERS.map((x) => x.price));
  const waText = `Hi Signpost Studio, I've seen the ${demo} demo and I'd like a website like it for my business.`;
  const waUrl = `https://wa.me/${PHONE_E164.replace("+", "")}?text=${encodeURIComponent(waText)}`;

  return (
    <section
      className="dark border-t border-border bg-background font-sans text-[1rem] leading-normal text-foreground"
      aria-labelledby="demo-pitch"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:items-center md:py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-signal-text">
            Demo website by Signpost Studio
          </p>
          <h2 id="demo-pitch" className="mt-3 text-3xl leading-tight md:text-4xl">
            Want a website like this for your {kind}?
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Your name, your photos, your prices and your WhatsApp number, live in about 7 days.
            Packages start at {formatKsh(lowest)}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild size="lg" variant="signal" className="group">
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                  />{" "}
                  Get this on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="outlineLight" className="group">
              <Link to="/" hash="pricing">
                See all packages{" "}
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Or call {PHONE_DISPLAY}</p>
        </Reveal>
        <Reveal delay={150} className="glow-border rounded-[calc(var(--radius)+6px)] shadow-card">
          <div className="rounded-xl border border-border bg-surface p-6">
            <p className="text-sm text-muted-foreground">Closest package to this demo</p>
            <p className="mt-1 flex items-baseline justify-between gap-4">
              <span className="text-2xl text-foreground">{t.name}</span>
              <span className="text-2xl font-semibold text-foreground">
                <CountUp value={t.price} format={formatKsh} />
              </span>
            </p>
            <ul className="mt-5 grid gap-2.5 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-signal-text" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
