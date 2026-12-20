"use client";

import { useEffect } from "react";

// Fades elements marked with [data-reveal] in as they scroll into view.
// Uses the Web Animations API so it never conflicts with an element's own hover/transition classes.
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const delay = Number(el.dataset.delay || 0);
          el.animate(
            [
              { opacity: 0, transform: "translateY(28px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 700, delay, easing: "ease", fill: "backwards" }
          );
          el.style.opacity = "";
          io.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll("[data-reveal]").forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen
      el.dataset.delay = String((i % 4) * 80);
      el.style.opacity = "0";
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
