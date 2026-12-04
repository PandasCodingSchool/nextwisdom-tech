"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE = "cubic-bezier(.2,.7,.1,1)";

/** Animates a "50+" style number from 0 up to its value. */
function countUp(n: HTMLElement, delay: number) {
  const m = (n.textContent ?? "").match(/^(\d+)(.*)$/);
  if (!m) return;
  const end = +m[1];
  const suffix = m[2];
  const duration = 1400;
  let t0: number | undefined;
  n.style.fontVariantNumeric = "tabular-nums";
  const step = (t: number) => {
    if (t0 === undefined) t0 = t;
    const p = Math.min(1, (t - t0 - delay) / duration);
    if (p < 0) {
      requestAnimationFrame(step);
      return;
    }
    n.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  n.textContent = "0" + suffix;
  requestAnimationFrame(step);
}

/**
 * Site-wide scroll reveal (port of the design's nw3.js). Elements marked `data-reveal` that start below the fold
 * fade and rise in when scrolled to; `data-count` numbers inside them count up. Server-rendered content stays
 * fully visible without JavaScript and with reduced motion.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-rv])"));
    els.forEach((el) => {
      el.setAttribute("data-rv", "1");
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.style.opacity = "0";
        el.style.translate = "0 36px";
      } else {
        el.dataset.shown = "1";
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          if (!el.dataset.shown) {
            el.style.transition = `opacity .9s ${EASE}, translate .9s ${EASE}`;
            requestAnimationFrame(() => {
              el.style.opacity = "1";
              el.style.translate = "0 0";
            });
          }
          const nums = el.matches("[data-count]") ? [el] : Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));
          nums.forEach((n, i) => countUp(n, i * 120));
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
