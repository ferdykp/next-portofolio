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
        const lenis = new Lenis({ lerp: 0.085, prevent: (node) => node.nodeName === "DIALOG" });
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
// Motion is declared in markup: data-hero-*, data-reveal, data-reveal-words, data-reveal-media,
// data-scrub-words, data-parallax, data-footer-mark, plus the .stack-card sticky stack.
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let media;
    const root = document.documentElement;

    // Arriving with a hash from another page (e.g. "All work" → /#work): Next tries to scroll before
    // the streamed home sections exist, so scroll once this page has hydrated.
    const hashTarget = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (hashTarget) {
      requestAnimationFrame(() => {
        // Lenis still holds the loading screen's height as its scroll limit until it re-measures.
        if (smooth.lenis) {
          smooth.lenis.resize();
          smooth.lenis.scrollTo(hashTarget, { immediate: true, force: true });
        }
        else hashTarget.scrollIntoView();
      });
    }

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia();

      media.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 761px)" }, ({ conditions }) => {
        if (!conditions.motion) {
          root.classList.remove("motion-pending");
          return undefined;
        }
        let removeIntroListener = () => {};

        const context = gsap.context(() => {
          const heroWords = gsap.utils.toArray("[data-hero-words] .wi");
          if (heroWords.length) {
            const hero = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
            hero
              .fromTo(heroWords, { yPercent: 115, y: 0 }, { yPercent: 0, duration: 1.5, stagger: 0.07 })
              .fromTo("[data-hero-media]", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }, 0)
              .fromTo("[data-hero-media] img", { scale: 1.35 }, { scale: 1, duration: 2, clearProps: "transform" }, 0.2)
              .fromTo("[data-hero-fade]", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.3, stagger: 0.12, clearProps: "all" }, 0.5);

            // The intro may already be leaving if GSAP loaded late; then intro:leave has fired and won't again.
            if (root.classList.contains("intro-pending") && !document.querySelector(".intro.is-leaving")) {
              const play = () => hero.play();
              window.addEventListener("intro:leave", play, { once: true });
              removeIntroListener = () => window.removeEventListener("intro:leave", play);
            } else {
              hero.play();
            }
          }

          gsap.utils.toArray("[data-reveal-words]").forEach((element) => {
            gsap.fromTo(element.querySelectorAll(".wi"), { yPercent: 115, y: 0 }, {
              yPercent: 0,
              duration: 1.3,
              ease: "expo.out",
              stagger: 0.045,
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            });
          });

          const fades = gsap.utils.toArray("[data-reveal], .index-list li");
          gsap.set(fades, { y: 36, autoAlpha: 0 });
          ScrollTrigger.batch(fades, {
            start: "top 92%",
            once: true,
            onEnter: (items) => gsap.to(items, {
              y: 0,
              autoAlpha: 1,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.07,
              overwrite: true,
              clearProps: "transform,opacity,visibility",
            }),
          });

          gsap.utils.toArray("[data-scrub-words]").forEach((element) => {
            gsap.fromTo(element.querySelectorAll(".wi"), { opacity: 0.16 }, {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: element, start: "top 78%", end: "bottom 50%", scrub: true },
            });
          });

          gsap.utils.toArray("[data-reveal-media]").forEach((element) => {
            gsap.fromTo(element, { clipPath: "inset(10% 7% 10% 7% round 2.5rem)" }, {
              clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
              ease: "none",
              scrollTrigger: { trigger: element, start: "top 98%", end: "top 40%", scrub: 0.6 },
            });
          });

          gsap.utils.toArray("[data-parallax]").forEach((element) => {
            gsap.fromTo(element, { yPercent: -6 }, {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            });
          });

          // Sticky stack: each card shrinks and dims while the next one slides over it.
          if (conditions.wide) {
            const cards = gsap.utils.toArray(".stack-card");
            cards.slice(0, -1).forEach((card, index) => {
              gsap.to(card.querySelector(".stack-link"), {
                scale: 0.9,
                filter: "brightness(0.45)",
                ease: "none",
                scrollTrigger: { trigger: cards[index + 1], start: "top bottom", end: "top 20%", scrub: true },
              });
            });
          }

          const mark = document.querySelector("[data-footer-mark]");
          if (mark) {
            gsap.fromTo(mark, { yPercent: 70 }, {
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: mark.parentElement, start: "top bottom", end: "bottom bottom", scrub: true },
            });
          }
        });

        root.classList.remove("motion-pending");
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        // Filters, the experience accordion and "show all notes" change the page height;
        // without a refresh, triggers below them fire at stale positions and leave content hidden.
        let refreshTimer;
        const resizeObserver = new ResizeObserver(() => {
          clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
        });
        resizeObserver.observe(document.body);

        return () => {
          resizeObserver.disconnect();
          clearTimeout(refreshTimer);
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
