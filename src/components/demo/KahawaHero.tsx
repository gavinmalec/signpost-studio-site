import { useEffect, useRef } from "react";
import poster from "@/assets/demo/kahawa-hero-poster.webp";

/*
 * Hero: a slow, real moment in the cafe. A woman takes her first sip by the window,
 * on a muted loop, with the headline set over the quiet side of the frame. The video
 * is mirrored so she sits on the right and the words get the window light. Without
 * motion (or before it loads) the poster frame is shown.
 */
export function KahawaHero({ titleId }: { titleId: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
    // Pause while the hero is off screen to save battery and data.
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="kv">
      <video
        ref={video}
        className="kv-video"
        src="/demo3d/kahawa-hero.mp4"
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="kv-shade" aria-hidden="true" />
      <div className="kv-copy k-wrap">
        <p className="kv-where" data-intro>
          Woodvale Grove, Westlands
        </p>
        <h1 id={titleId} className="kv-title" data-intro>
          The first sip of the day, in Westlands.
        </h1>
        <p className="kv-lede" data-intro>
          Kenyan coffee from Nyeri, Kirinyaga and Kiambu, roasted on Tuesdays and poured at our
          window bar. Take a seat, we'll bring it over.
        </p>
        <div className="kv-actions" data-intro>
          <a href="#menu" className="k-btn">
            <span>See the menu</span>
          </a>
          <a href="#board" className="k-link k-link-strong">
            What's on the board today
          </a>
        </div>
      </div>
      <p className="kv-open" aria-label="Opening hours today">
        <span className="kv-dot" aria-hidden="true" /> Open today, 7:00 to 18:00
      </p>
    </div>
  );
}
