import { useEffect, type RefObject } from "react";

/**
 * Shared motion plumbing for the demo client sites.
 *
 * One clock: a single requestAnimationFrame loop per page writes the page's scroll
 * progress to `--p` (0 to 1) and a slow idle clock to `--t` on the demo root. Every
 * scroll-linked visual reads those two variables, so they always agree. Reveals use
 * IntersectionObserver and only add a class. Under prefers-reduced-motion the clock
 * never starts, `--p` stays at its CSS default and every element is visible.
 */

const reduced = () =>
  typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useDemoMotion(
  rootRef: RefObject<HTMLElement | null>,
  onFrame?: (p: number) => void,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Reveals: elements marked [data-reveal] get .is-in while they are in the viewport.
    const targets = Array.from(root.querySelectorAll<Element>("[data-reveal], [data-draw]"));
    const mark = (el: Element) =>
      el.classList.add(el.hasAttribute("data-draw") ? "is-drawn" : "is-in");
    const unmark = (el: Element) => el.classList.remove("is-drawn", "is-in");
    let io: IntersectionObserver | undefined;
    if (reduced() || !("IntersectionObserver" in window)) {
      targets.forEach(mark);
    } else {
      root.classList.add("motion-on");
      io = new IntersectionObserver(
        (entries) => {
          // Replays every time: in when it enters, out again once it has fully left,
          // so scrolling back up or down plays the reveal again.
          for (const e of entries) {
            if (e.isIntersecting) mark(e.target);
            else unmark(e.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0 },
      );
      targets.forEach((el) => io!.observe(el));
    }

    if (reduced()) return () => io?.disconnect();

    let raf = 0;
    let last = -1;
    const start = performance.now();
    const tick = (now: number) => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      if (Math.abs(p - last) > 0.0005) {
        root.style.setProperty("--p", p.toFixed(4));
        onFrame?.(p);
        last = p;
      }
      root.style.setProperty("--t", (((now - start) / 1000) % 600).toFixed(2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
      root.classList.remove("motion-on");
    };
    // onFrame is expected to be stable for the life of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef]);
}

/** Which section is under the middle of the viewport, by data-stage. Drives per-section themes. */
export function useStage(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-stage]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) root.dataset["stage"] = (e.target as HTMLElement).dataset["stage"];
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [rootRef]);
}
