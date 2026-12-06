import { MapPin } from "lucide-react";
import { AREAS, NAIROBI_AREAS } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Areas() {
  return (
    <section id="areas" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <SectionHeading
          eyebrow="Areas served"
          title="Website design across Kenya"
          subtitle="From Nairobi to Mombasa, Kisumu to Eldoret, I build websites for businesses all over the country. Everything happens over WhatsApp, phone and email, so wherever you are, your website is a message away."
          className="mb-0 md:mb-0"
        />
        <Reveal>
          <ul className="flex flex-wrap gap-2.5">
            {AREAS.map((town) => (
              <li
                key={town}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-signal-text"
              >
                <MapPin className="h-3.5 w-3.5 text-signal-text" aria-hidden="true" />
                {town}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl border border-border bg-surface p-6">
            <h3 className="text-lg text-foreground">Web design in Nairobi</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Including {NAIROBI_AREAS.join(", ")} and every estate in between.
            </p>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Your town isn't listed?{" "}
            <a
              href="#contact"
              className="font-semibold text-foreground underline decoration-highlight decoration-2 underline-offset-4 hover:text-signal-text"
            >
              I still work with you
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
