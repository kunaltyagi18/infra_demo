"use client";

import { useId, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  HardHat,
  Home,
  Landmark,
} from "lucide-react";
import { SiteImage } from "@/components/site-image";
import { ImageShine } from "@/components/image-shine";
import { media, services } from "@/lib/client-content";
import styles from "./editorial-sections.module.css";

const sectors = [
  {
    service: services[0],
    icon: Home,
    example: "Homes and apartments",
    preview: "service-residential.jpg",
    alt: "Residential construction with scaffolding",
  },
  {
    service: services[1],
    icon: Building2,
    example: "Offices, malls and retail",
    preview: "service-commercial.jpg",
    alt: "Commercial tower construction with cranes",
  },
  {
    service: services[2],
    icon: Landmark,
    example: "Schools and hospitals",
    preview: "archive/institutional-frame.webp",
    alt: "Exposed concrete frame on an institutional building site",
  },
  {
    service: services[3],
    icon: Factory,
    example: "Factories and warehouses",
    preview: "service-industrial.jpg",
    alt: "Steel roof framing inside an industrial building",
  },
] as const;

const benefits = [
  "Practical layouts",
  "Attention to materials and finishes",
  "Design and construction expertise",
];

const initialSector = sectors[3].service.id;
type SectorId = (typeof sectors)[number]["service"]["id"];

export function ConstructionSectors() {
  const previewId = useId();
  const [selected, setSelected] = useState<SectorId>(initialSector);
  const [active, setActive] = useState<SectorId>(initialSector);
  const [visible, setVisible] = useState<SectorId>(initialSector);
  const requested = useRef<SectorId>(initialSector);
  const loaded = useRef(new Set<SectorId>());

  function showSector(id: SectorId) {
    requested.current = id;
    setActive(id);
    if (loaded.current.has(id)) setVisible(id);
  }

  return (
    <div className={styles["construction"]}>
      <div className={styles["construction-layout"]}>
        <div className={styles["construction-intro"]}>
          <p className={`eyebrow ${styles["section-kicker"]}`}>What We Build</p>
          <h2 id="construction-heading" className={styles["construction-title"]}>
            Construction Across <span>Four Sectors</span>
          </h2>
          <p data-section-copy className={styles["construction-description"]}>
            S S INFRA builds residential, commercial, institutional and industrial spaces.
          </p>
          <div
            className={styles["sector-grid"]}
            role="group"
            aria-label="Construction sectors"
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") showSector(selected);
            }}
          >
            {sectors.map(({ service: { id, name }, icon: Icon, example }) => (
              <div
                key={id}
                data-scroll-card
                className={styles["sector-item"]}
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    window.matchMedia("(any-hover: hover)").matches
                  ) {
                    showSector(id);
                  }
                }}
              >
                <button
                  type="button"
                  aria-controls={previewId}
                  aria-pressed={selected === id}
                  data-active={active === id}
                  className={styles["sector-card"]}
                  onClick={() => {
                    setSelected(id);
                    showSector(id);
                  }}
                >
                  <Icon className={styles["sector-icon"]} aria-hidden="true" />
                  <span className={styles["sector-copy"]}>
                    <strong>{name}</strong>
                    <span>{example}</span>
                  </span>
                  <span className={styles["sector-arrow"]} aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <figure
          id={previewId}
          className={`${styles["photo-frame"]} ${styles["construction-preview"]}`}
        >
          <div className={styles["preview-images"]}>
            {sectors.map(({ service: { id }, preview, alt }) => (
              <SiteImage
                key={id}
                src={media(preview)}
                alt={alt}
                aria-hidden={id !== visible}
                data-visible={id === visible}
                className={id === sectors[1].service.id ? styles["portrait-project"] : undefined}
                loading="lazy"
                sizes="(min-width: 112rem) 43rem, (min-width: 56rem) 39vw, (min-width: 46rem) 42rem, 93vw"
                onLoad={() => {
                  loaded.current.add(id);
                  if (requested.current === id) setVisible(id);
                }}
              />
            ))}
            <ImageShine />
          </div>
        </figure>

        <div className={styles["construction-details"]}>
          <ul className={styles["benefits"]}>
            {benefits.map((benefit) => (
              <li key={benefit} data-scroll-card>
                <CheckCircle2 aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
          <a
            href="/projects#completed-projects"
            className={`resort-action bg-accent text-accent-foreground ${styles["construction-action"]}`}
          >
            <HardHat size={18} aria-hidden="true" /> View Completed Projects
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
