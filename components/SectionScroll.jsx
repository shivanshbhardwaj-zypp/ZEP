"use client";
import { useEffect } from "react";

const TOP = 72; // room for the sticky header

// One wheel or trackpad flick moves one section. CSS scroll-snap was tried: it threw small scrolls back to where they began.
// Computers only (same query as the full-height sections in globals.css). Keyboard, scrollbar and touch scroll normally.
export default function SectionScroll() {
  useEffect(() => {
    const allowed = matchMedia("(min-width: 1081px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    let until = 0;
    const onWheel = (e) => {
      if (!allowed.matches || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const box = e.target.closest?.("textarea");
      if (box && box.scrollHeight > box.clientHeight) return;
      const now = performance.now();
      if (now < until) { until = Math.max(until, now + 80); return e.preventDefault(); } // a trackpad keeps coasting: wait for it to stop

      // offsetTop, not getBoundingClientRect: that one includes the rise animation and lands too far.
      const tops = [...document.querySelectorAll(".hero, .section, .footer")]
        .map((el) => ({ top: el.offsetTop - scrollY, bottom: el.offsetTop - scrollY + el.offsetHeight, height: el.offsetHeight }));
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2; // the short footer never reaches the top
      const at = atEnd ? tops.length - 1 : Math.max(0, tops.findLastIndex((r) => r.top <= TOP + 10));
      const down = e.deltaY > 0;
      const go = (by) => { e.preventDefault(); until = now + 700; scrollBy({ top: by, behavior: "smooth" }); };

      // Part of this section is still off screen. Up to 60px is only its padding, so that counts as seen.
      const left = down ? tops[at].bottom - innerHeight : TOP - tops[at].top;
      if (left > 150) return; // read a tall section normally
      if (left > 60) return go(down ? left : -left);
      const next = tops[at + (down ? 1 : -1)];
      if (!next) return;
      go(down || next.height <= innerHeight - TOP ? next.top - TOP : next.bottom - innerHeight);
    };
    addEventListener("wheel", onWheel, { passive: false });
    return () => removeEventListener("wheel", onWheel);
  }, []);
  return null;
}
