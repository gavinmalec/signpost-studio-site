import { useEffect, type RefObject } from "react";

const canAnimate = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Writes the pointer position onto elements as CSS variables, at most once per frame:
 * --mx/--my in px (for spotlights) and --px/--py from -1 to 1 (for tilt and parallax).
 *
 * `selector` picks which descendants of the root get the variables (the card under the
 * pointer); without it the root itself does. Touch screens and reduced motion skip it.
 */
export function usePointerVars(
  rootRef: RefObject<HTMLElement | null>,
  { selector, tilt = true }: { selector?: string; tilt?: boolean } = {},
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !canAnimate()) return;
    let raf = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      raf = 0;
      if (!last) return;
      const target = selector
        ? ((last.target as Element | null)?.closest<HTMLElement>(selector) ?? null)
        : root;
      if (!target || !root.contains(target)) return;
      const r = target.getBoundingClientRect();
      const x = last.clientX - r.left;
      const y = last.clientY - r.top;
      target.style.setProperty("--mx", `${x.toFixed(0)}px`);
      target.style.setProperty("--my", `${y.toFixed(0)}px`);
      if (tilt) {
        target.style.setProperty("--px", ((x / r.width) * 2 - 1).toFixed(3));
        target.style.setProperty("--py", ((y / r.height) * 2 - 1).toFixed(3));
      }
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const reset = (el: HTMLElement) => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    const onLeave = (e: PointerEvent) => {
      if (!tilt) return;
      if (selector) {
        const card = (e.target as Element | null)?.closest<HTMLElement>(selector);
        if (card && !card.contains(e.relatedTarget as Node | null)) reset(card);
      } else {
        reset(root);
      }
    };

    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener(selector ? "pointerout" : "pointerleave", onLeave as EventListener);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener(selector ? "pointerout" : "pointerleave", onLeave as EventListener);
    };
  }, [rootRef, selector, tilt]);
}
