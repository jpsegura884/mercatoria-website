"use client";

import { useEffect } from "react";

// Fades sections in as they scroll into view. Content stays visible without JS.
export default function Reveal() {
  useEffect(() => {
    // Show the floating mobile button after the hero, hide it once the form is on screen.
    const root = document.documentElement;
    const contact = document.getElementById("contact");
    const onScroll = () => {
      root.classList.toggle("scrolled", window.scrollY > 520);
      if (contact) root.classList.toggle("at-contact", contact.getBoundingClientRect().top < window.innerHeight * 0.85);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduce || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
