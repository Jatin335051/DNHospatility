"use client";

import { Children, useEffect, useRef } from "react";

const photos = [1, 2, 3, 4];

/**
 * Looping marquee that slides inside its own clipping box.
 * - prefix:      image mode — reads /{prefix}-1.png … /{prefix}-4.png
 * - children:    card mode — each child becomes one slide
 * - className:   classes for the clipping box (width, container-type, …)
 * - itemClass:   classes for each slide (width, aspect ratio, margin …)
 * - duration:    ms for one full loop
 * - reverse:     true = slide left → right (default is right → left)
 *
 * Each half of the track holds two copies of the slides so it is always wider than the box;
 * the track slides by exactly one half and loops, which looks seamless.
 */
export default function Marquee({ prefix, children, className = "", itemClass = "", duration = 40000, reverse = false }) {
  const track = useRef(null);

  const base = children
    ? Children.toArray(children).map((child, i) => (
        <div key={i} className={`shrink-0 ${itemClass}`}>{child}</div>
      ))
    : photos.map((n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={n} src={`/${prefix}-${n}.png`} alt="" className={`block shrink-0 object-cover ${itemClass}`} />
      ));
  const half = [...base, ...base];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const from = reverse ? "translateX(-50%)" : "translateX(0)";
    const to = reverse ? "translateX(0)" : "translateX(-50%)";
    const anim = el.animate([{ transform: from }, { transform: to }], {
      duration,
      iterations: Infinity,
      easing: "linear",
    });
    const pause = () => anim.pause();
    const play = () => anim.play();
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", play);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", play, { passive: true });

    return () => {
      anim.cancel();
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", play);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", play);
    };
  }, [duration, reverse]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {[0, 1].map((copy) =>
          half.map((node, i) => (
            <div key={`${copy}-${i}`} className="contents" aria-hidden={copy === 1 || i >= base.length ? "true" : undefined}>
              {node}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
