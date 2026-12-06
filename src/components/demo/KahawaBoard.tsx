import { useEffect, useRef, useState } from "react";

/*
 * Hero: the coffee board. Kenyan coffee is sold lot by lot at the Nairobi Coffee
 * Exchange, so the café writes its day on a split-flap board, the kind that clatters
 * when it changes. It hangs on a sunlit wall; window light drifts across the plaster
 *. The board flips between what is brewing
 * and where it came from.
 */

const COLS = 22;

const PAGES = [
  {
    title: "BREWING NOW",
    rows: [
      ["CAPPUCCINO", "380"],
      ["POUR OVER  NYERI AA", "450"],
      ["BATCH BREW", "300"],
      ["COLD BREW  KIAMBU", "450"],
      ["DAWA LATTE", "450"],
    ],
  },
  {
    title: "TODAYS LOTS",
    rows: [
      ["NYERI AA     1750M", "14"],
      ["KIRINYAGA AB 1800M", "09"],
      ["KIAMBU PB    1600M", "22"],
      ["HOUSE BLEND", "AA"],
      ["ROASTED TUESDAY", "OK"],
    ],
  },
] as const;

const GLYPHS = " ABCDEFGHIJKLMNOPRSTUVWY0123456789";

function rowText(left: string, right: string) {
  const r = right.padStart(4, " ");
  return (left.slice(0, COLS - 5).padEnd(COLS - 4, " ") + r).slice(0, COLS);
}

function pageLines(i: number) {
  const p = PAGES[i % PAGES.length]!;
  return [p.title.padEnd(COLS, " "), ...p.rows.map(([l, r]) => rowText(l, r))];
}

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One clock drives every flap: each cell steps through glyphs until it lands on its target. */
function useFlapBoard(page: number) {
  const target = pageLines(page);
  const [shown, setShown] = useState<string[]>(() => target);
  const raf = useRef(0);

  useEffect(() => {
    const goal = pageLines(page);
    if (reduced()) {
      setShown(goal);
      return;
    }
    let cur = shown.map((l) => l.split(""));
    // Each cell gets a few random flips before it settles, staggered left to right.
    const flipsLeft = goal.map((line, r) =>
      line.split("").map((ch, c) => (ch === cur[r]![c] ? 0 : 3 + ((c + r * 3) % 6))),
    );
    let last = 0;
    const step = (now: number) => {
      if (now - last > 55) {
        last = now;
        let busy = false;
        cur = cur.map((line, r) =>
          line.map((ch, c) => {
            const left = flipsLeft[r]![c]!;
            if (left <= 0) return ch;
            busy = true;
            flipsLeft[r]![c] = left - 1;
            return left === 1
              ? goal[r]![c]!
              : GLYPHS[(GLYPHS.indexOf(ch) + 1 + r + c) % GLYPHS.length]!;
          }),
        );
        setShown(cur.map((l) => l.join("")));
        if (!busy) return;
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
    // shown is read only as the starting point of a change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return shown;
}

export function KahawaBoard({ titleId }: { titleId: string }) {
  const [page, setPage] = useState(0);
  const lines = useFlapBoard(page);

  useEffect(() => {
    if (reduced()) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setPage((p) => p + 1);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  const current = PAGES[page % PAGES.length]!;

  return (
    <div className="kb">
      <div className="kb-light" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <i />
      </div>

      <div className="kb-grid k-wrap">
        <div className="kb-copy" data-reveal>
          <h2 id={titleId} className="kb-title">
            Written up fresh every morning.
          </h2>
          <p className="kb-lede">
            Kenyan coffee is sold lot by lot at the Nairobi Coffee Exchange, so we put ours on the
            board: what is brewing, and the lots it came from.
          </p>
        </div>

        <figure className="kb-mount" data-reveal>
          <div className="kb-board">
            <span className="kb-screw" aria-hidden="true" />
            <span className="kb-screw" aria-hidden="true" />
            <span className="kb-screw" aria-hidden="true" />
            <span className="kb-screw" aria-hidden="true" />
            <div className="kb-rows" aria-hidden="true">
              {lines.map((line, r) => (
                <div key={r} className={`kb-row${r === 0 ? " kb-row-head" : ""}`}>
                  {line.split("").map((ch, c) => (
                    <span key={c} className="kb-cell">
                      <span className="kb-ch">{ch}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <ul className="sr-only" aria-live="polite">
              {current.rows.map(([l, r]) => (
                <li key={l}>
                  {l} {r}
                </li>
              ))}
            </ul>
            <div className="kb-board-foot" aria-hidden="true">
              <span>KAHAWA</span>
              <span>{current.title === "BREWING NOW" ? "PRICES IN KSH" : "LOT  NO"}</span>
            </div>
          </div>
          <div className="kb-ledge" aria-hidden="true" />
          <figcaption className="sr-only">
            The café's split-flap board, showing today's drinks and the coffee lots they are brewed
            from.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
