import { Link } from "@tanstack/react-router";

/** Slim Signpost-branded bar fixed above every demo client site. */
export function DemoBanner() {
  return (
    <div className="dark fixed inset-x-0 top-0 z-50 h-10 border-b border-border bg-background text-foreground">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 text-xs sm:text-sm">
        <Link
          to="/"
          hash="work"
          className="group shrink-0 rounded-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:-translate-x-1"
          >
            ←
          </span>{" "}
          <span className="hidden sm:inline">Back to </span>Signpost Studio
        </Link>
        <Link
          to="/"
          hash="contact"
          className="group truncate rounded-sm text-right font-medium transition-colors duration-300 hover:text-signal-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="hidden md:inline">
            Demo website by Signpost Studio. Want one like this?{" "}
          </span>
          <span className="md:hidden">Demo website · </span>
          <span className="font-semibold text-signal-text">
            Get a quote{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </Link>
      </div>
      {/* Fills as the visitor scrolls the demo (CSS scroll timeline; hidden where unsupported) */}
      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-primary"
      />
    </div>
  );
}
