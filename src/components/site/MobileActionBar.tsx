import { FileText, Phone } from "lucide-react";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/contact-details";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

/** Thumb-reach actions on phones, where almost all Kenyan visitors browse. Hidden from md up. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-border bg-background/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md md:hidden"
    >
      <a
        href={PHONE_TEL}
        className="flex flex-col items-center justify-center gap-1 rounded-xl border border-border py-2 text-xs font-semibold text-foreground"
      >
        <Phone className="h-5 w-5 text-signal-text" aria-hidden="true" />
        Call
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 rounded-xl bg-whatsapp py-2 text-xs font-semibold text-whatsapp-foreground"
      >
        <span className="relative">
          <WhatsAppIcon className="h-5 w-5" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-whatsapp motion-safe:animate-pulse"
          >
            1
          </span>
        </span>
        WhatsApp
      </a>
      <a
        href="/#contact"
        className="flex flex-col items-center justify-center gap-1 rounded-xl bg-primary py-2 text-xs font-semibold text-primary-foreground"
      >
        <FileText className="h-5 w-5" aria-hidden="true" />
        Free quote
      </a>
    </nav>
  );
}
