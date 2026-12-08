"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Content, List, Root, Trigger } from "@radix-ui/react-tabs";
import { Armchair, ArrowUpRight, Building2, Check, HardHat } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ImageShine } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { media } from "@/lib/client-content";
import styles from "./featured-services-showcase.module.css";

type Service = {
  id: string;
  showcasePhoto: string;
  showcaseAlt: string;
  detailPhoto: string;
  detailAlt: string;
  caption: string;
  title: string;
  label: string;
  description: string;
  items: readonly string[];
  href: string;
};

const mainSizes = "(min-width: 1560px) 810px, (min-width: 768px) 52vw, 80vw";
const detailSizes = "(min-width: 1560px) 320px, (min-width: 768px) 20vw, 34vw";

function ServiceArches({
  services,
  activeService,
  nearby,
  onPhotoReady,
}: {
  services: readonly [Service, Service];
  activeService: Service;
  nearby: boolean;
  onPhotoReady: (service: string, photo: number) => void;
}) {
  const art = useRef<HTMLElement>(null);
  const outline = useId();
  const mainClip = useId();

  useEffect(() => {
    const artwork = art.current;
    if (!artwork) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: artwork, start: "top 88%", once: true },
      });
      timeline.fromTo(
        artwork.querySelectorAll("[data-arch-reveal]"),
        { clipPath: "ellipse(14% 14% at 75% 90%)", opacity: 0 },
        {
          clipPath: "ellipse(150% 160% at 75% 90%)",
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "clipPath,opacity",
        },
        0,
      );
      timeline.fromTo(
        artwork.querySelectorAll("[data-arch-outline]"),
        { strokeDasharray: "1 1", strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: "power2.out",
          autoRound: false,
        },
        0.13,
      );
    });

    motion.add(
      "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          artwork.querySelector("[data-arch-depth]"),
          { y: 5, rotateY: -1.3 },
          {
            y: -5,
            rotateY: 1.3,
            ease: "none",
            scrollTrigger: {
              trigger: artwork,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          },
        );
      },
    );

    return () => motion.revert();
  }, []);

  return (
    <figure ref={art} className={styles["frame"]}>
      <svg className={styles["outlines"]} viewBox="0 0 1000 552" aria-hidden="true" fill="none">
        <defs>
          <linearGradient
            id={outline}
            x1="0"
            y1="0"
            x2="1000"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--bronze)" stopOpacity="0" />
            <stop offset=".28" stopColor="var(--bronze)" />
            <stop offset=".54" stopColor="var(--accent-ink)" />
            <stop offset=".77" stopColor="var(--bronze)" stopOpacity=".45" />
            <stop offset="1" stopColor="var(--bronze)" />
          </linearGradient>
          <clipPath id={mainClip} clipPathUnits="objectBoundingBox">
            <path d="M0 1V.78C0 .415 .26 .072 .527 .014C.757 -.034 1 .102 1 .49V1Z" />
          </clipPath>
        </defs>
        <g stroke={`url(#${outline})`} strokeWidth="2.3">
          <path
            data-arch-outline
            pathLength="1"
            d="M10 540C137 396 321 465 504 508S830 573 972 494V250C972 81 833 9 706 10"
          />
          <path data-arch-outline pathLength="1" d="M188 298C216 169 369 21 597 20" />
          <path data-arch-outline pathLength="1" d="M218 299C275 144 441 39 616 26" opacity=".63" />
        </g>
      </svg>

      <a
        href={activeService.href}
        className={styles["visualLink"]}
        aria-label={`Explore ${activeService.title}`}
      >
        <span data-arch-reveal className={styles["mainReveal"]}>
          <span className={styles["mainArch"]} style={{ clipPath: `url(#${mainClip})` }}>
            <span className={styles["mainPhoto"]} style={{ clipPath: `url(#${mainClip})` }}>
              {services.map(({ id, showcasePhoto, showcaseAlt, caption }, index) => (
                <span
                  key={id}
                  className={styles["imageLayer"]}
                  data-visible={id === activeService.id}
                  aria-hidden={id !== activeService.id || undefined}
                >
                  <SiteImage
                    src={media(showcasePhoto)}
                    alt={showcaseAlt}
                    sizes={mainSizes}
                    loading={nearby ? "eager" : "lazy"}
                    fetchPriority="low"
                    onLoad={(event) => {
                      void event.currentTarget
                        .decode()
                        .catch(() => {})
                        .then(() => onPhotoReady(id, 1));
                    }}
                    onError={() => onPhotoReady(id, 1)}
                  />
                  <span className={styles["caption"]}>
                    {index === 0 ? (
                      <Building2 aria-hidden="true" />
                    ) : (
                      <Armchair aria-hidden="true" />
                    )}
                    {caption}
                  </span>
                </span>
              ))}
              <ImageShine />
            </span>
          </span>
        </span>

        <span data-arch-reveal className={styles["detailReveal"]}>
          <span data-arch-depth className={styles["detailArch"]}>
            <span className={styles["detailPhoto"]}>
              {services.map(({ id, detailPhoto, detailAlt }) => (
                <span
                  key={id}
                  className={styles["imageLayer"]}
                  data-visible={id === activeService.id}
                  aria-hidden={id !== activeService.id || undefined}
                >
                  <SiteImage
                    src={media(detailPhoto)}
                    alt={detailAlt}
                    sizes={detailSizes}
                    loading={nearby ? "eager" : "lazy"}
                    fetchPriority="low"
                    onLoad={(event) => {
                      void event.currentTarget
                        .decode()
                        .catch(() => {})
                        .then(() => onPhotoReady(id, 2));
                    }}
                    onError={() => onPhotoReady(id, 2)}
                  />
                </span>
              ))}
              <ImageShine />
            </span>
          </span>
        </span>
      </a>
    </figure>
  );
}

export function FeaturedServicesShowcase({ services }: { services: readonly [Service, Service] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(services[0].id);
  const [requested, setRequested] = useState<string | null>(null);
  const [ready, setReady] = useState<Record<string, number>>({});
  const [nearby, setNearby] = useState(false);
  const selected = requested && ready[requested] === 3 ? requested : active;
  const activeIndex = selected === services[0].id ? 0 : 1;

  useEffect(() => {
    if (requested === selected) {
      setActive(selected);
      setRequested(null);
    }
  }, [requested, selected]);

  useEffect(() => {
    const showcase = root.current;
    if (!showcase) return;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNearby(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "450px" },
    );
    preloadObserver.observe(showcase);

    return () => preloadObserver.disconnect();
  }, []);

  useEffect(() => {
    const selectFromHash = () => {
      const service = services.find(({ id }) => `#${id}` === location.hash);
      if (service) {
        setActive(service.id);
        setRequested(null);
      }
    };
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [services]);

  function selectService(id: string) {
    setRequested(ready[id] === 3 ? null : id);
    if (ready[id] === 3) setActive(id);
  }

  function markPhotoReady(id: string, photo: number) {
    setReady((current) => {
      const photos = current[id] ?? 0;
      return photos & photo ? current : { ...current, [id]: photos | photo };
    });
  }

  return (
    <Root
      ref={root}
      value={selected}
      onValueChange={selectService}
      activationMode="manual"
      className={styles["showcase"]}
      data-scroll-card
    >
      <List
        aria-label="Featured services"
        className={styles["tabList"]}
        data-active-index={activeIndex}
      >
        {services.map(({ id, label }, index) => {
          const Icon = index === 0 ? HardHat : Armchair;
          return (
            <Trigger key={id} value={id} aria-controls={id} className={styles["tab"]}>
              <Icon size={24} strokeWidth={1.55} aria-hidden="true" />
              {label}
            </Trigger>
          );
        })}
      </List>

      <div className={styles["presentation"]}>
        <div className={styles["panels"]}>
          {services.map(({ id, title, label, description, items, href }) => (
            <Content
              key={id}
              id={id}
              value={id}
              className={`${styles["panel"]} scroll-mt-24`}
              forceMount
              inert={selected !== id}
              aria-hidden={selected !== id || undefined}
              tabIndex={selected === id ? 0 : -1}
            >
              <h3 data-card-heading>{label}</h3>
              <p data-section-copy>{description}</p>
              <ul className={styles["categories"]} aria-label={`${title} categories`}>
                {items.map((item) => (
                  <li key={item}>
                    <Check size={17} aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
              <a href={href} className={`${styles["explore"]} resort-action`}>
                Explore {title} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </Content>
          ))}
        </div>
        <ServiceArches
          services={services}
          activeService={services[activeIndex]}
          nearby={nearby}
          onPhotoReady={markPhotoReady}
        />
      </div>
    </Root>
  );
}
