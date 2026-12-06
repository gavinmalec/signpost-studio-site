import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact-details";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV = [
  { href: "/#services", label: "What you get" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#process", label: "Process" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

const linkClass =
  "inline-flex items-center gap-2 rounded-sm text-sm text-foreground underline-offset-4 hover:text-signal-text hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-surface/60 pb-28 pt-14 sm:pb-10">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Fixed-price websites for small businesses in Kenya, designed and built by one person
              you can message directly.
            </p>
            <p className="mt-4 text-sm font-medium text-foreground">
              Serving Nairobi and all of Kenya
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="font-display text-sm font-extrabold uppercase tracking-wider text-foreground">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={linkClass}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-wider text-foreground">
              Contact
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={PHONE_TEL} className={linkClass}>
                  <Phone className="h-4 w-4 text-signal-text" aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <WhatsAppIcon className="h-4 w-4 text-signal-text" aria-hidden="true" />
                  WhatsApp me<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>
                  <Mail className="h-4 w-4 shrink-0 text-signal-text" aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-foreground">© {year} Signpost Studio</p>
          <p className="text-sm text-foreground">
            <Link to="/privacy" className="underline-offset-4 hover:underline">
              Privacy policy
            </Link>{" "}
            ·{" "}
            <Link to="/terms" className="underline-offset-4 hover:underline">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
