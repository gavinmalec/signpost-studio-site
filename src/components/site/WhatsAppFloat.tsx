import { useRouterState } from "@tanstack/react-router";

import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/lib/contact-details";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export function WhatsAppFloat() {
  const hasActionBar = useRouterState({
    select: (s) => s.location.pathname === "/" || s.location.pathname.startsWith("/blog"),
  });
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={cn(
        "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-whatsapp transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40 sm:bottom-6 sm:right-6",
        // Pages with the phone action bar (homepage, blog) already offer WhatsApp, so hide the bubble there on phones.
        hasActionBar && "max-md:hidden",
      )}
    >
      <WhatsAppIcon className="h-7 w-7" aria-hidden="true" />
      {/* Unread-style badge to draw the eye; decorative only. */}
      <span
        aria-hidden="true"
        className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold leading-none text-white ring-2 ring-background motion-safe:animate-pulse"
      >
        1
      </span>
    </a>
  );
}
