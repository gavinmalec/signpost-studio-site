import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePointerVars } from "@/hooks/use-pointer";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import coverKahawa from "@/assets/cover-kahawa-coffee-cafe.webp";
import coverRidgePlumbing from "@/assets/cover-ridge-plumbing.webp";
import coverShe from "@/assets/cover-she-hair-salon.webp";

const CONCEPTS = [
  {
    name: "Kahawa Coffee Cafe",
    title: "Coffee shop website",
    body: "Menu, opening hours, location and Instagram gallery for a Westlands café.",
    label: "Coffee shop website design example for a café in Kenya",
    to: "/demo/kahawa-coffee-cafe" as const,
    cover: coverKahawa,
    crop: "object-left-top",
    inside: ["Menu with prices", "Opening hours", "Map", "Instagram gallery"],
  },
  {
    name: "Ridge Plumbing",
    title: "Plumbing and home services website",
    body: "Services, coverage across Nairobi, a call-now button and a quote request form.",
    label: "Plumbing and home services website design example for a Kenyan business",
    to: "/demo/ridge-plumbing" as const,
    cover: coverRidgePlumbing,
    crop: "object-top",
    inside: ["Prices", "Call now", "Quote form", "Areas covered"],
  },
  {
    name: "She Hair Salon",
    title: "Hair salon and spa website",
    body: "Service menu with prices, gallery and online booking for a Kilimani salon.",
    label: "Hair salon and spa website design example for a salon in Kenya",
    to: "/demo/she-hair-salon" as const,
    cover: coverShe,
    crop: "object-[12%_0%]",
    inside: ["Price list", "Lookbook", "Booking form", "WhatsApp"],
  },
];

export function Work() {
  const gridRef = useRef<HTMLDivElement>(null);
  usePointerVars(gridRef, { selector: "[data-tilt]" });
  return (
    <section id="work" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Work"
          title="Website design examples for Kenyan businesses"
          subtitle="Sample concepts showing the style and structure you can expect. Real client websites will appear here as they launch."
        />
        <div ref={gridRef} className="grid gap-6 md:grid-cols-3">
          {CONCEPTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 100} className="h-full">
              {/* The whole card is clickable through the button link's ::after overlay; only that link is focusable. */}
              <article
                data-tilt
                className="tilt-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background hover:shadow-card"
              >
                {/* Glare that follows the pointer */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-500 [background:radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,0%),rgb(255_255_255/0.55),transparent_60%)] group-hover:opacity-100"
                />
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface">
                  <img
                    src={c.cover}
                    alt={c.label}
                    width={1265}
                    height={536}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${c.crop} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-signal-text">
                    {c.name}
                  </p>
                  <h3 className="mt-1.5 text-balance text-xl text-foreground">{c.title}</h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {c.body}
                  </p>
                  <ul
                    aria-label={`What's inside the ${c.name} demo`}
                    className="mt-4 flex flex-1 flex-wrap content-start gap-2"
                  >
                    {c.inside.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground transition-colors duration-300 group-hover:border-primary/30"
                      >
                        <Check className="h-3 w-3 text-signal-text" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant="outlineLight"
                    className="group/btn mt-6 self-start focus-visible:ring-0"
                  >
                    <Link to={c.to} className="after:absolute after:inset-0 after:content-['']">
                      View demo website <span className="sr-only">for {c.name}</span>
                      <ArrowRight
                        className="transition-transform group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
