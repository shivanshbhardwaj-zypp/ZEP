"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY, ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      // Ignore small jitters; hide only after the hero top so the bar is visible on load.
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 120); last = y; }
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}${hidden ? " hidden" : ""}`} onFocus={() => setHidden(false)}>
      <Link href="/#top" className="brand" aria-label="ZEP, Zypp Entrepreneur Program, home"><span className="logo">ZEP<span>.</span></span><span className="logo-sub">Zypp<br />Entrepreneur<br />Program</span></Link>
      <span className="nav-tag">KaashSeAkash <i>×</i> Zypp Electric</span>
    </nav>
  );
}
