"use client";

import { useEffect, useRef } from "react";
import type { Concept, Lang } from "./content";

type Props = {
  items: Concept[];
  lang: Lang;
  labels: { concept: string; open: string; desktopAlt: string[]; phoneAlt: string[] };
};

const AUTO_SPEED = 0.5; // px per frame while nobody is hovering
const MAX_SPEED = 9; // px per frame at the far edges while hovering
const DEAD_ZONE = 0.18; // middle 36% of the strip: cursor there = stopped

export default function Carousel({ items, lang, labels }: Props) {
  const viewport = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = viewport.current;
    const set = firstSet.current;
    if (!el || !set) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hovering = false;
    let touching = false;
    let speed = reduce ? 0 : -AUTO_SPEED; // negative = cards travel left
    let raf = 0;
    let pos = 0; // fractional scroll position (scrollLeft only keeps whole pixels)

    const wrap = () => {
      const w = set.offsetWidth;
      if (w <= 0) return;
      if (el.scrollLeft >= w * 2) el.scrollLeft -= w;
      if (el.scrollLeft <= 0) el.scrollLeft += w;
    };

    // start in the middle copy so we can travel both ways
    el.scrollLeft = set.offsetWidth;
    pos = el.scrollLeft;

    const tick = () => {
      if (!touching && speed !== 0) {
        // someone scrolled by hand (trackpad / wheel): continue from there
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        // cards travelling right means the strip scrolls back (left)
        pos -= speed;
        const w = set.offsetWidth;
        if (pos >= w * 2) pos -= w;
        if (pos <= 0) pos += w;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
      const mag = Math.max(0, Math.abs(x) - DEAD_ZONE) / (0.5 - DEAD_ZONE);
      // cursor on the right: cards travel right; on the left: cards travel left
      speed = Math.sign(x) * mag * mag * MAX_SPEED;
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovering = true;
      speed = 0;
    };
    const onLeave = () => {
      hovering = false;
      speed = reduce ? 0 : -AUTO_SPEED;
    };
    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      pos = el.scrollLeft;
      wrap();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("scroll", () => {
      if (touching || hovering) wrap();
    }, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  const card = (c: Concept, i: number, copy: number) => (
    <article className="slide" key={`${copy}-${c.id}`} aria-hidden={copy === 1 ? undefined : true}>
      <a className="work-media" href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={copy === 1 ? 0 : -1}>
        <img
          className="work-desktop"
          src={`/work/${c.id}-desktop.webp`}
          alt={labels.desktopAlt[i]}
          width={1440}
          height={900}
          loading="lazy"
          draggable={false}
        />
        <img
          className="work-phone"
          src={`/work/${c.id}-phone.webp`}
          alt={labels.phoneAlt[i]}
          width={780}
          height={1328}
          loading="lazy"
          draggable={false}
        />
        <span className="concept-tag">{labels.concept}</span>
      </a>
      <div className="work-meta">
        <div>
          <h3>{c.name}</h3>
          <p>
            {c.kind[lang]} · {c.place[lang]}
          </p>
        </div>
        <a className="text-link" href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={copy === 1 ? 0 : -1}>
          {labels.open} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );

  return (
    <div className="carousel" ref={viewport}>
      <div className="carousel-track">
        {[0, 1, 2].map((copy) => (
          <div className="carousel-set" key={copy} ref={copy === 0 ? firstSet : undefined}>
            {items.map((c, i) => card(c, i, copy))}
          </div>
        ))}
      </div>
    </div>
  );
}
