"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import RollText from "./RollText";
import { lockScroll } from "./smoothScroll";

const links = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Notes", id: "notes" },
  { label: "Contact", id: "contact" },
];

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 3.5h14v4H9v4.25h8v4H9v8.75H5V3.5Z" fill="currentColor" />
      <path d="M18 18.5h4v4h-4z" fill="var(--accent)" />
    </svg>
  );
}

function ThemeIcon({ isDark }) {
  return (
    <svg
      key={isDark ? "moon" : "sun"}
      className={`theme-icon${isDark ? " is-dark" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isDark ? (
        <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </>
      )}
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const menuButtonRef = useRef(null);
  const themeTimerRef = useRef(null);
  const isHome = pathname === "/";
  const homePrefix = isHome ? "" : "/";

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveId(null);
      return undefined;
    }

    const sections = links.map((link) => document.getElementById(link.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    lockScroll(true);
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => () => window.clearTimeout(themeTimerRef.current), []);

  const toggleTheme = (event) => {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const updateTheme = () => {
      root.classList.toggle("dark", nextIsDark);
      setIsDark(nextIsDark);

      try {
        localStorage.setItem("portfolio-theme-v5", nextIsDark ? "dark" : "light");
      } catch {}
    };
    const bounds = event.currentTarget.getBoundingClientRect();
    const originX = bounds.left + bounds.width / 2;
    const originY = bounds.top + bounds.height / 2;
    const reachX = Math.max(originX, window.innerWidth - originX);
    const reachY = Math.max(originY, window.innerHeight - originY);
    const setThemeOrigin = () => {
      root.style.setProperty("--theme-origin-x", `${originX}px`);
      root.style.setProperty("--theme-origin-y", `${originY}px`);
      root.style.setProperty("--theme-origin-radius", `${Math.hypot(reachX, reachY)}px`);
    };
    const clearThemeOrigin = () => {
      root.classList.remove("theme-switching", "theme-transitioning");
      root.style.removeProperty("--theme-origin-x");
      root.style.removeProperty("--theme-origin-y");
      root.style.removeProperty("--theme-origin-radius");
    };

    if (!reduceMotion && typeof document.startViewTransition === "function") {
      setThemeOrigin();
      root.classList.add("theme-switching");
      try {
        const transition = document.startViewTransition(updateTheme);
        transition.finished.then(clearThemeOrigin, clearThemeOrigin);
        return;
      } catch {
        clearThemeOrigin();
      }
    }

    if (!reduceMotion) {
      setThemeOrigin();
      root.classList.add("theme-transitioning");
      window.clearTimeout(themeTimerRef.current);
      themeTimerRef.current = window.setTimeout(clearThemeOrigin, 720);
    }

    updateTheme();
  };

  const sectionHref = (id) => `${homePrefix}#${id}`;
  const themeLabel = `Switch to ${isDark ? "light" : "dark"} theme`;

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}>
        <div className="nav-inner">
          <Link className="brand-link" href={sectionHref("home")} aria-label="Ferdy, home">
            <span className="brand-wordmark">FERDY</span>
            <BrandMark />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <a
                className={`nav-link${activeId === link.id ? " is-active" : ""}`}
                href={sectionHref(link.id)}
                key={link.id}
                aria-current={activeId === link.id ? "true" : undefined}
              >
                <RollText>{link.label}</RollText>
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
              <ThemeIcon isDark={isDark} />
            </button>
            <button
              className="mobile-menu-toggle"
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span className="menu-lines" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${menuOpen ? " is-open" : ""}`} id="mobile-navigation" aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a
              className="mobile-link"
              href={sectionHref(link.id)}
              key={link.id}
              style={{ "--i": index }}
              onClick={() => setMenuOpen(false)}
            >
              <span>{link.label}</span>
              <span className="mobile-link-index" aria-hidden="true">0{index + 1}</span>
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
