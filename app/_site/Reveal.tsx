"use client";

import { useEffect } from "react";

// 1) Fades sections in as they enter (content stays visible without JS).
// 2) Shrinks each [data-shrink] block into itself and fades it as it scrolls off the top.
// 3) Shows the floating mobile button after the hero, hides it at the contact form.
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const contact = document.getElementById("contact");
    const shrinkers = Array.from(document.querySelectorAll<HTMLElement>("[data-shrink]"));
    let ticking = false;

    const update = () => {
      ticking = false;
      root.classList.toggle("scrolled", window.scrollY > 520);
      if (contact) root.classList.toggle("at-contact", contact.getBoundingClientRect().top < window.innerHeight * 0.85);
      if (reduce) return;
      for (const el of shrinkers) {
        const r = el.getBoundingClientRect();
        // 0 while the block's top is still on screen, 1 once it has scrolled
        // up by 75% of its own height (or 75% of the screen for tall blocks)
        const span = Math.min(r.height, window.innerHeight) * 0.75;
        const p = Math.min(1, Math.max(0, -r.top / span));
        if (p === 0) {
          el.style.transform = "";
          el.style.opacity = "";
        } else {
          el.style.transform = `scale(${1 - 0.32 * p})`;
          el.style.opacity = String(1 - p);
        }
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let io: IntersectionObserver | undefined;
    if (!reduce && "IntersectionObserver" in window) {
      root.classList.add("reveal-ready");
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => io!.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io?.disconnect();
    };
  }, []);

  return null;
}
