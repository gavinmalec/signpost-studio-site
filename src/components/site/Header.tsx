import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact-details";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/#services", label: "What you get" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#process", label: "Process" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy: highlight the nav link for the section in the middle of the screen.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = NAV.filter((n) => n.href.startsWith("/#")).map((n) => n.href.slice(2));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu with Escape, and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-white/10 bg-band text-band-foreground transition-shadow duration-300",
        (scrolled || open) && "shadow-[0_10px_30px_-12px_oklch(0.2_0.1_290/60%)]",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-18">
        <a
          href="/#top"
          aria-label="Signpost Studio, website design Kenya, home"
          onClick={() => setOpen(false)}
        >
          <Logo inverted />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => {
            const current = active !== null && item.href === `/#${active}`;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-300 hover:text-highlight",
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-highlight after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100",
                  current ? "text-highlight after:scale-x-100" : "text-band-foreground/80",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <ThemeToggle className="-mr-2 text-band-foreground hover:bg-white/10" />
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-band-foreground transition-colors hover:text-highlight"
          >
            <Phone className="h-4 w-4 text-highlight" aria-hidden="true" />
            <span className="hidden xl:inline">Call or WhatsApp</span>
            <span className="sr-only xl:hidden">Call or WhatsApp</span> {PHONE_DISPLAY}
          </a>
          <Button asChild variant="signal">
            <a href="/#contact">Get a quote</a>
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle className="text-band-foreground hover:bg-white/10" />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-band-foreground hover:bg-white/10"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {/* Three bars that morph into an X */}
            <span aria-hidden="true" className="relative block h-4 w-5">
              {[0, 1, 2].map((bar) => (
                <span
                  key={bar}
                  className={cn(
                    "absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    bar === 0 && (open ? "top-[7px] rotate-45" : "top-0"),
                    bar === 1 && (open ? "top-[7px] scale-x-0 opacity-0" : "top-[7px]"),
                    bar === 2 && (open ? "top-[7px] -rotate-45" : "top-[14px]"),
                  )}
                />
              ))}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="animate-in fade-in slide-in-from-top-2 fixed inset-x-0 bottom-0 top-16 md:top-18 overflow-y-auto border-t border-white/10 bg-band px-5 pb-10 pt-4 duration-300 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV.map((item, i) => (
              <li
                key={item.href}
                className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-500"
                style={{ animationDelay: `${60 + i * 50}ms` }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-bold text-band-foreground transition-colors hover:text-highlight"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="sign-right inline-block h-3 w-5 bg-highlight opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
          <div
            className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-500"
            style={{ animationDelay: `${60 + NAV.length * 50}ms` }}
          >
            <a
              href={PHONE_TEL}
              className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-white/20 py-3 text-base font-medium text-band-foreground transition-colors hover:border-white/50"
            >
              <Phone className="h-4 w-4 text-highlight" aria-hidden="true" />
              Call or WhatsApp {PHONE_DISPLAY}
            </a>
            <Button asChild variant="signal" size="xl" className="mt-3 w-full">
              <a href="/#contact" onClick={() => setOpen(false)}>
                Get a quote
              </a>
            </Button>
          </div>
        </nav>
      )}
      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-highlight"
      />
    </header>
  );
}
