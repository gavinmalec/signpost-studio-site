import { Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  CARE_PLAN_MONTHLY,
  DEPOSIT_PERCENT,
  TIERS,
  formatKsh,
  type PackageName,
} from "@/lib/pricing";
import { useRef } from "react";
import { usePointerVars } from "@/hooks/use-pointer";
import { cn } from "@/lib/utils";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const EVERY_PACKAGE = [
  "Your own domain, in your name",
  "Mobile-first design",
  "Secure HTTPS hosting",
  "WhatsApp and call buttons",
  "You own your content",
];

export function Pricing({ onChoose }: { onChoose: (pkg: PackageName) => void }) {
  const gridRef = useRef<HTMLDivElement>(null);
  usePointerVars(gridRef, { selector: "[data-spot]", tilt: false });
  return (
    <section id="pricing" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Pricing"
          title="Website design cost in Kenya: fixed prices, no surprises"
          subtitle="Affordable, one-off prices for business websites anywhere in Kenya. You'll know exactly what you'll pay before any work starts."
        />

        <div ref={gridRef} className="grid items-stretch gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 100} className="h-full">
              <div
                className={cn(
                  "h-full rounded-[calc(var(--radius)+14px)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  tier.popular && "glow-border shadow-card lg:-mt-4",
                )}
              >
                <article
                  data-spot
                  className={cn(
                    "spotlight relative flex h-full flex-col rounded-3xl border p-8 transition-shadow duration-300",
                    tier.popular
                      ? "border-transparent bg-foreground text-background lg:pb-12"
                      : "border-border bg-card hover:shadow-card",
                  )}
                >
                  {tier.popular && (
                    <span className="sign-right absolute -top-4 left-8 bg-highlight py-1.5 pl-3 pr-6 text-xs font-extrabold uppercase tracking-wider text-highlight-foreground">
                      Most popular
                    </span>
                  )}
                  <h3
                    className={cn("text-2xl", tier.popular ? "text-background" : "text-foreground")}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm",
                      tier.popular ? "text-background/70" : "text-muted-foreground",
                    )}
                  >
                    {tier.blurb}
                  </p>
                  <p className="mt-7 font-display text-[2.6rem] font-extrabold leading-none tracking-tight">
                    <CountUp value={tier.price} format={formatKsh} />
                  </p>
                  <p
                    className={cn(
                      "mt-2 text-xs font-medium uppercase tracking-wider",
                      tier.popular ? "text-background/60" : "text-muted-foreground",
                    )}
                  >
                    One-off · 50% to start
                  </p>
                  <ul className="mt-7 flex-1 space-y-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            tier.popular ? "text-highlight dark:text-primary" : "text-signal-text",
                          )}
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={tier.popular ? "signal" : "outlineLight"}
                    size="xl"
                    className="mt-8 w-full"
                    onClick={() => onChoose(tier.name)}
                  >
                    Choose {tier.name}
                  </Button>
                </article>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-medium text-foreground">
            <li className="w-full text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground sm:w-auto">
              Every package
            </li>
            {EVERY_PACKAGE.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-signal-text" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-10">
          <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:gap-6 md:p-8">
            <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl text-foreground">
                Website hosting and maintenance: {formatKsh(CARE_PLAN_MONTHLY)}/month
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                Hosting, domain renewal, SSL security, backups and small updates whenever you need
                them. Cancel any time.
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            How payment works: {DEPOSIT_PERCENT}% deposit by M-Pesa or bank transfer to book your
            project, and the balance before your website goes live. Payments are non-refundable once
            work has started. See the{" "}
            <Link to="/terms" className="underline underline-offset-4 hover:text-foreground">
              terms and conditions
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
