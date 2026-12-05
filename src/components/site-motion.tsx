"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { startSectionReveals } from "@/lib/section-reveals";

export function SiteMotion({
  header,
  children,
  footer,
}: {
  header: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = frame.current;
    if (!content) return;
    gsap.registerPlugin(ScrollTrigger);
    const mediaQueries = gsap.matchMedia(content);
    const played = new WeakSet<HTMLElement>();
    const playedServiceCards = new Set<string>();

    mediaQueries.add("(prefers-reduced-motion: no-preference)", () => {
      const compact = window.matchMedia("(max-width: 639px)").matches;
      const distance = compact ? 44 : 96;
      const hero = content.querySelector(".resort-hero");
      const intro = hero?.querySelector(".resort-hero-intro > div");
      let showHero: (() => void) | undefined;
      if (
        intro &&
        intro.getBoundingClientRect().bottom > 0 &&
        window.scrollY < 80 &&
        !location.hash &&
        !hero?.contains(document.activeElement)
      ) {
        const entrance = gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(intro.children, { opacity: 0, x: -distance, duration: 0.95, stagger: 0.13 })
          .from(".resort-hero-backdrop", { opacity: 0, duration: 1.2 }, 0.2)
          .from(".resort-hero-shortcut", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, 0.85);
        showHero = () => entrance.progress(1);
        hero?.addEventListener("focusin", showHero, { once: true });
      }

      const stopReveals = startSectionReveals(content, played, playedServiceCards);
      return () => {
        if (showHero) hero?.removeEventListener("focusin", showHero);
        stopReveals?.();
      };
    });

    mediaQueries.add(
      "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
        lenis.on("scroll", ScrollTrigger.update);
        const heroImage = content.querySelector(".resort-hero-backdrop img");
        if (heroImage) {
          gsap.fromTo(
            heroImage,
            { scale: 1.08, yPercent: 0 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: heroImage.closest("section"),
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
        return () => lenis.destroy();
      },
    );
    return () => mediaQueries.revert();
  }, []);

  return (
    <div id="top" ref={frame} className="bg-background">
      {header}
      <main id="main-content" className="resort-content overflow-x-clip">
        {children}
      </main>
      {footer}
    </div>
  );
}
