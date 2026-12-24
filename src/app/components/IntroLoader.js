"use client";

import { useEffect, useRef } from "react";

const MIN_VISIBLE_MS = 1400;
const EXIT_MS = 950;

// Visible only while <html> has `intro-pending`, which the inline script in layout.js
// sets on the first home visit of a session. Entry animation is pure CSS so it runs before hydration.
export default function IntroLoader() {
  const ref = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-pending")) return undefined;

    let exitTimer;
    const wait = new Promise((resolve) => setTimeout(resolve, Math.max(0, MIN_VISIBLE_MS - performance.now())));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    let cancelled = false;

    Promise.all([wait, fonts]).then(() => {
      if (cancelled) return;
      ref.current?.classList.add("is-leaving");
      window.dispatchEvent(new Event("intro:leave"));
      exitTimer = setTimeout(() => {
        root.classList.remove("intro-pending");
        try {
          sessionStorage.setItem("intro-seen", "1");
        } catch {}
        window.dispatchEvent(new Event("intro:done"));
      }, EXIT_MS);
    });

    return () => {
      cancelled = true;
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <div className="intro" ref={ref} aria-hidden="true">
      <div className="intro-center">
        <p className="intro-word">
          {"FERDY".split("").map((letter, index) => (
            <span key={index} style={{ "--i": index }}>{letter}</span>
          ))}
          <i className="intro-dot" />
        </p>
        <p className="intro-caption">Software engineer · Portfolio</p>
      </div>
      <span className="intro-bar"><i /></span>
    </div>
  );
}
