import { HeartHandshake, PenLine, Search, ShieldCheck, Smartphone } from "lucide-react";
import { useRef } from "react";
import { usePointerVars } from "@/hooks/use-pointer";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

const FEATURES = [
  {
    icon: Search,
    title: "Found on Google across Kenya",
    body: "Keyword-optimised pages, fast loading, Google Maps and Google Business Profile setup, so customers searching in Nairobi, Mombasa, Kisumu or your town find you first.",
    big: true,
  },
  {
    icon: WhatsAppIcon,
    title: "WhatsApp and click-to-call",
    body: "Every page puts WhatsApp chat, tap-to-call and directions one tap away, turning visitors into enquiries and bookings.",
    big: true,
  },
  {
    icon: Smartphone,
    title: "Mobile-first design",
    body: "Almost every Kenyan customer will see your site on a phone. It's designed for small screens first and loads fast on mobile data.",
  },
  {
    icon: PenLine,
    title: "SEO copywriting that sells",
    body: "Clear, persuasive website content written around the words Kenyan customers actually type into Google.",
  },
  {
    icon: ShieldCheck,
    title: "Fast, secure hosting",
    body: "HTTPS security on your own .co.ke or .com domain, with modern protection built in.",
  },
  {
    icon: HeartHandshake,
    title: "Maintenance and support",
    body: "Need new prices, photos or opening hours? Send a WhatsApp message and it's updated for you.",
  },
];

export function Features() {
  const gridRef = useRef<HTMLDivElement>(null);
  usePointerVars(gridRef, { selector: "[data-spot]", tilt: false });
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="What you get"
          title="Business website design in Kenya, built to be found and chosen"
          subtitle="Everything a Kenyan business needs to win customers online, in one fixed price. No jargon, no hidden costs."
        />
        <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, body, big }, i) => (
            <Reveal key={title} delay={(i % 4) * 70} className={cn(big && "lg:col-span-2")}>
              <article
                data-spot
                className={cn(
                  "spotlight group flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  i === 0
                    ? "border-transparent bg-primary text-primary-foreground shadow-signal"
                    : "border-border bg-card hover:border-primary/40 hover:shadow-card",
                )}
              >
                <div
                  className={cn(
                    "mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none",
                    i === 0
                      ? "bg-highlight text-highlight-foreground"
                      : "bg-accent text-signal-text",
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3
                  className={cn(
                    "text-xl leading-snug",
                    big && "md:text-2xl",
                    i === 0 ? "text-primary-foreground" : "text-foreground",
                  )}
                >
                  {title}
                </h3>
                <p
                  className={cn(
                    "mt-3 text-[0.95rem] leading-relaxed",
                    i === 0 ? "text-primary-foreground/85" : "text-muted-foreground",
                  )}
                >
                  {body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
