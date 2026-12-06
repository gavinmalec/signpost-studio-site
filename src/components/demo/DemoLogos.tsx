/**
 * Logos for the fictional demo businesses. Each sits inside its demo's theme class,
 * so the colours come from that demo's palette. Not used on the Signpost Studio pages.
 */

type Size = "sm" | "lg";

/* ---------------------------- Kahawa Coffee Cafe --------------------------- */

export function KahawaMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="20" fill="#6b3f26" />
      <circle cx="20" cy="20" r="17" fill="none" stroke="#e9c89a" strokeWidth="0.8" strokeDasharray="1.6 2.2" />
      <g transform="rotate(-32 20 20)">
        <ellipse cx="20" cy="20" rx="7.6" ry="11" fill="#f6efe6" />
        <path d="M20 9.4c-3.4 3.6-3.4 7.4 0 10.6s3.4 7 0 10.6" fill="none" stroke="#6b3f26" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function KahawaLogo({ size = "sm" }: { size?: Size }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <KahawaMark className={size === "lg" ? "h-12 w-12" : "h-10 w-10"} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-semibold ${size === "lg" ? "text-3xl" : "text-[1.4rem]"}`}>Kahawa</span>
        <span className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.32em] opacity-70">
          Coffee Cafe
        </span>
      </span>
    </span>
  );
}

/* ------------------------------- Ridge Plumbing ----------------------------- */

export function RidgeMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="9" fill="#0a66e8" />
      {/* mountain ridge */}
      <path d="M6 19.5l7.2-8.2 4.6 5.2 3.6-4 12.6 7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* water drop */}
      <path d="M20 21c3.4 4.1 5.1 6.9 5.1 9.1a5.1 5.1 0 0 1-10.2 0c0-2.2 1.7-5 5.1-9.1z" fill="#fff" />
      <path d="M17.6 30.3a2.6 2.6 0 0 0 2.3 2.4" fill="none" stroke="#0a66e8" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function RidgeLogo({ size = "sm" }: { size?: Size }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <RidgeMark className={size === "lg" ? "h-12 w-12" : "h-10 w-10"} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold uppercase tracking-wide ${size === "lg" ? "text-3xl" : "text-2xl"}`}>
          Ridge
        </span>
        <span className="text-[0.62rem] font-bold uppercase tracking-[0.34em] opacity-70">Plumbing</span>
      </span>
    </span>
  );
}

/* ------------------------------- She Hair Salon ----------------------------- */

export function SheMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="20" fill="#4f6b52" />
      {/* flowing hair strands */}
      <path d="M13 10c8 2 10 9 6 14s-4 9 2 10" fill="none" stroke="#f3c6c3" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M18 9c7 3 8 9 4.5 13.5S19 30 24 32" fill="none" stroke="#f3c6c3" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      <path d="M23 9.5c5.5 3 6 8 3.2 11.8" fill="none" stroke="#f3c6c3" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <circle cx="28.5" cy="27" r="1.6" fill="#f3c6c3" />
    </svg>
  );
}

export function SheLogo({ size = "sm" }: { size?: Size }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <SheMark className={size === "lg" ? "h-12 w-12" : "h-10 w-10"} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-semibold italic ${size === "lg" ? "text-4xl" : "text-[1.75rem]"}`}>She</span>
        <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.34em] opacity-70">
          Hair Salon
        </span>
      </span>
    </span>
  );
}
