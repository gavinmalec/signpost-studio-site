import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/contact-details";
import { FAQS } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export function Faq() {
  return (
    <section id="faq" className="bg-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Website design questions, answered"
            className="mb-8 md:mb-8"
          />
          <Reveal className="rounded-3xl border border-border bg-card p-6">
            <h3 className="text-lg text-foreground">Still have a question?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Ask on WhatsApp and get a straight, no-jargon answer.
            </p>
            <Button asChild variant="outlineLight" size="lg" className="mt-5">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="text-whatsapp" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </Button>
          </Reveal>
        </div>
        <Reveal>
          <Accordion
            type="single"
            collapsible
            className="rounded-3xl border border-border bg-card px-6 md:px-8"
          >
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="last:border-b-0">
                <AccordionTrigger className="py-6 text-left font-display text-lg font-bold text-foreground hover:text-signal-text hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground md:text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
