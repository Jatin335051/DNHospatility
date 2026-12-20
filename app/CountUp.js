"use client";

import { useEffect, useRef } from "react";

// Counts the leading number of `value` ("2 Lakhs+", "94,745", "59%") up from 0 when it scrolls into view.
// The server renders the final value, so it stays correct without JavaScript or with reduced motion.
export default function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^([\d,]+)(.*)$/);
    if (!el || !match || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(match[1].replace(/,/g, ""));
    const show = (n) => (el.textContent = n.toLocaleString("en-IN") + match[2]);
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      let start;
      const tick = (now) => {
        start ??= now;
        const t = Math.min((now - start) / duration, 1);
        show(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });

    show(0);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{value}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
