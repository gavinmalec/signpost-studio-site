import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    day: "Day 1",
    title: "Quick chat",
    body: "15 minutes on WhatsApp or a call about your business, your customers and what you want people to do on your website.",
  },
  {
    day: "Days 2–4",
    title: "Design",
    body: "You see the first version of your website within a few days, built with your real content and photos.",
  },
  {
    day: "Days 5–6",
    title: "Refine",
    body: "Tell me what to change and I'll polish it until you're proud to share it.",
  },
  {
    day: "Day 7",
    title: "Launch",
    body: "Your website goes live on your own .co.ke or .com domain, set up to be found on Google.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-foreground py-20 text-background md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-14 max-w-3xl">
          <p className="eyebrow-badge mb-5">
            <span className="overflow-hidden" aria-hidden="true">
              <span className="eyebrow-sign sign-right block h-3 w-5 bg-highlight" />
            </span>
            Process
          </p>
          <h2 className="reveal-heading text-balance text-[2rem] leading-[1.05] text-background sm:text-5xl md:text-[3.4rem]">
            From first message to live website in about 7 days
          </h2>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const last = i === STEPS.length - 1;
            return (
              <li key={s.title}>
                <Reveal delay={i * 100} className="h-full">
                  <div className="flex h-full flex-col">
                    {/* Day marker on a timeline rail (the rail joins the steps on wide screens). */}
                    <div className="relative mb-4 flex items-center">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "draw-x absolute left-0 top-1/2 hidden h-px bg-background/25 lg:block",
                          last ? "right-1/2" : "-right-5",
                        )}
                      />
                      <span className="sign-right relative inline-block bg-highlight py-1.5 pl-4 pr-7 text-xs font-bold uppercase tracking-wider text-highlight-foreground">
                        {s.day}
                      </span>
                    </div>
                    <div className="group flex-1 rounded-3xl border border-background/15 p-7 transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-highlight/60 hover:bg-background/[0.04] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                      <span
                        aria-hidden="true"
                        className="inline-block font-display text-4xl font-extrabold leading-none text-highlight transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:scale-110 motion-reduce:transition-none dark:text-primary"
                      >
                        0{i + 1}
                      </span>
                      <h3 className="mt-5 text-xl text-background">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-background/75">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
