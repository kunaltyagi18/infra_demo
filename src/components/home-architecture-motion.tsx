"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeArchitectureMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const counters = [...document.querySelectorAll<HTMLElement>("[data-home-count]")];

      for (const counter of counters) {
        const value = Number(counter.dataset["homeCount"]);
        const count = { value: value >= 1000 ? value - 20 : 0 };

        gsap.to(count, {
          value,
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: { trigger: counter, start: "top 87%", once: true },
          onUpdate: () => {
            counter.textContent = String(Math.round(count.value));
          },
        });
      }

      for (const line of document.querySelectorAll<HTMLElement>("[data-home-track]")) {
        gsap.fromTo(
          line,
          { "--track-progress": 0 },
          {
            "--track-progress": 1,
            duration: 0.85,
            ease: "power2.inOut",
            scrollTrigger: { trigger: line.parentElement, start: "top 87%", once: true },
          },
        );
      }

      const faqArtwork = document.querySelector("[data-faq-visual]");
      const faqImage = faqArtwork?.querySelector("[data-faq-image]");
      if (faqArtwork && faqImage) {
        const outlines = document.querySelectorAll("#faq [data-faq-stroke]");
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: faqArtwork, start: "top 87%", once: true },
        });
        reveal.fromTo(
          faqImage,
          { clipPath: "ellipse(0% 105% at 0% 48%)" },
          {
            clipPath: "ellipse(180% 105% at 0% 48%)",
            duration: 1,
            ease: "power3.out",
            clearProps: "clipPath",
          },
          0,
        );
        reveal.fromTo(
          outlines,
          { strokeDasharray: "1 1", strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.05,
            stagger: 0.06,
            ease: "power2.inOut",
            autoRound: false,
          },
          0.12,
        );
      }

      return () => {
        for (const counter of counters) counter.textContent = counter.dataset["homeCount"] ?? "";
      };
    });

    motion.add(
      "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        for (const image of document.querySelectorAll<HTMLElement>("[data-home-depth]")) {
          gsap.fromTo(
            image,
            { y: 5, rotateY: -0.7 },
            {
              y: -5,
              rotateY: 0.7,
              ease: "none",
              scrollTrigger: {
                trigger: image.closest("section"),
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
              },
            },
          );
        }
      },
    );

    let refreshTimer: number | undefined;
    const faq = document.querySelector("[data-home-layout]");
    const measureFaq = new ResizeObserver(() => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    if (faq) measureFaq.observe(faq);

    return () => {
      measureFaq.disconnect();
      window.clearTimeout(refreshTimer);
      motion.revert();
    };
  }, []);

  return null;
}
