"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { smooth } from "./smoothScroll";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function MotionDirector() {
  // Smooth scrolling lives for the whole session, independent of route changes.
  useEffect(() => {
    if (reducedMotion()) return undefined;

    let cancelled = false;
    let cleanup = () => {};

    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const root = document.documentElement;
        const lenis = new Lenis({ lerp: 0.1, prevent: (node) => node.nodeName === "DIALOG" });
        const tick = (time) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        smooth.lenis = lenis;

        if (root.classList.contains("intro-pending")) lenis.stop();
        const onIntroDone = () => lenis.start();
        window.addEventListener("intro:done", onIntroDone);

        // Same-page hash links scroll through Lenis; capture phase runs before next/link's handler.
        const onClick = (event) => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const anchor = event.target.closest?.("a[href*='#']");
          if (!anchor || anchor.target === "_blank") return;
          const url = new URL(anchor.href);
          if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
          const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (!target) return;

          event.preventDefault();
          history.replaceState(null, "", url.hash);
          // Lenis already honours html scroll-padding-top (header height), so no extra offset.
          const run = () => lenis.scrollTo(target.id === "home" ? 0 : target, { duration: 1.2 });
          // The mobile menu stops Lenis; wait for it to close before scrolling.
          if (lenis.isStopped) setTimeout(run, 80);
          else run();
        };
        document.addEventListener("click", onClick, true);

        cleanup = () => {
          document.removeEventListener("click", onClick, true);
          window.removeEventListener("intro:done", onIntroDone);
          gsap.ticker.remove(tick);
          lenis.destroy();
          smooth.lenis = null;
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return null;
}

// Render at the end of each page, not in the layout: the page sits behind loading.js's Suspense,
// so a layout effect can run before it hydrates and GSAP's inline styles then trip a hydration mismatch.
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let media;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
      if (cancelled) return;
      const gsap = gsapModule.gsap;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        let removeIntroListener = () => {};

        const context = gsap.context(() => {
          if (document.querySelector(".hero-title")) {
            const hero = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
            hero
              .fromTo(".hero-intro p", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, clearProps: "all" })
              .fromTo(".hero-title > span", { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.1, clearProps: "all" }, 0.05)
              .fromTo(".hero-portrait", { clipPath: "inset(100% 0 0 0 round 1rem)" }, { clipPath: "inset(0% 0 0 0 round 1rem)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath" }, 0.1)
              .fromTo(".hero-description, .hero-actions", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "all" }, 0.45);

            if (document.documentElement.classList.contains("intro-pending")) {
              const play = () => hero.play();
              window.addEventListener("intro:leave", play, { once: true });
              removeIntroListener = () => window.removeEventListener("intro:leave", play);
            } else {
              hero.play();
            }
          }

          // Items fade up one by one as each enters the viewport.
          const batch = (selector, from, stagger = 0.08) => {
            const elements = gsap.utils.toArray(selector);
            if (!elements.length) return;
            gsap.set(elements, from);
            ScrollTrigger.batch(elements, {
              start: "top 90%",
              once: true,
              onEnter: (items) => gsap.to(items, {
                y: 0,
                x: 0,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.9,
                ease: "power3.out",
                stagger,
                overwrite: true,
                clearProps: "transform,opacity,clipPath",
              }),
            });
          };

          batch(".section-rail", { y: 12, opacity: 0 });
          batch(".work-heading h2, .notes-content > h2, .about-content h2, .contact-intro h2", { y: 40, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" });
          batch(".work-filter", { y: 14, opacity: 0 }, 0.05);
          batch(".work-card", { y: 60, opacity: 0 }, 0.12);
          batch(".work-archive-title, .archive-row", { y: 24, opacity: 0 }, 0.06);
          batch(".about-copy, .about-facts > div", { y: 24, opacity: 0 }, 0.1);
          batch(".experience-row", { y: 24, opacity: 0 }, 0.08);
          batch(".note-row, .notes-more", { y: 24, opacity: 0 }, 0.08);
          batch(".contact-email, .contact-links a, .contact-field, .contact-submit", { y: 20, opacity: 0 }, 0.07);
          batch(".case-category, .case-deck, .case-facts > div, .case-next > a", { y: 20, opacity: 0 }, 0.08);
          batch(".case-heading h1", { y: 40, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" });

          gsap.utils.toArray(".reveal-media").forEach((mediaElement) => {
            gsap.fromTo(
              mediaElement,
              { clipPath: "inset(0 0 100% 0)" },
              {
                clipPath: "inset(0 0 0% 0)",
                duration: 1,
                ease: "power3.inOut",
                clearProps: "clipPath",
                scrollTrigger: { trigger: mediaElement, start: "top 85%", once: true },
              },
            );
          });
        });

        return () => {
          removeIntroListener();
          context.revert();
        };
      });
    });

    return () => {
      cancelled = true;
      media?.revert();
    };
  }, [pathname]);

  return null;
}
