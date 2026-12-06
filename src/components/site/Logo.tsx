/**
 * Signpost Studio mark: a violet tile holding a white signpost whose arrow points
 * forward ("this way to more customers"), with a gold marker for "you are here".
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="11" className="fill-primary" />
      {/* post */}
      <rect x="12.5" y="9" width="3.4" height="23" rx="1.7" fill="#fff" />
      {/* arrow sign pointing right */}
      <path d="M12.5 12.5h13.2l4.8 4.6-4.8 4.6H12.5z" fill="#fff" />
      {/* "you are here" marker */}
      <circle cx="14.2" cy="31.2" r="3.2" className="fill-highlight" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span
        className={`font-display text-[1.15rem] font-extrabold leading-none tracking-tight ${inverted ? "text-band-foreground" : "text-foreground"}`}
      >
        Signpost
        <span className={`font-medium ${inverted ? "text-highlight" : "text-signal-text"}`}>
          {" "}
          Studio
        </span>
      </span>
    </span>
  );
}
