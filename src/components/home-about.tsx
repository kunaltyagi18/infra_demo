import { Armchair, ArrowUpRight, Check, HardHat, House } from "lucide-react";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { brand, description, media } from "@/lib/client-content";
import styles from "./home-about.module.css";

const strengths = [
  {
    icon: HardHat,
    title: "Civil Construction",
    copy: "Construction across residential, commercial, institutional and industrial sectors.",
  },
  {
    icon: Armchair,
    title: "Interior Design",
    copy: "Practical layouts, carefully chosen materials and finishes suited to each space.",
  },
];

const highlights = [
  "Design and engineering coordination",
  "Natural light and ventilation in homes",
  "Durable, functional institutional interiors",
];

export function HomeAbout() {
  return (
    <section id="about" aria-labelledby="company-about-heading" className={styles["section"]}>
      <div className={styles["layout"]}>
        <div className={styles["artwork"]}>
          <figure className={`${styles["photo"]} ${styles["facade"]}`} data-about-reveal="0">
            <ImageShineFrame className={styles["surface"] ?? "relative block"}>
              <SiteImage
                src={media("work-visuals/about-blue-glass-towers.webp")}
                alt="Blue-glass high-rise towers beneath a clear sky"
                sizes="(min-width: 1280px) 410px, (min-width: 960px) 32vw, 78vw"
              />
            </ImageShineFrame>
          </figure>
          <figure className={`${styles["photo"]} ${styles["detail"]}`} data-about-reveal="1">
            <ImageShineFrame className={styles["surface"] ?? "relative block"}>
              <SiteImage
                src={media("work-visuals/company-planning.webp")}
                alt="Architectural drawings and material samples overlooking a construction site"
                sizes="(min-width: 1280px) 275px, (min-width: 960px) 22vw, 53vw"
              />
            </ImageShineFrame>
          </figure>
          <div className={styles["badge"]} data-scroll-card data-about-reveal="2">
            <House size={19} aria-hidden="true" />
            <strong>Since 2014</strong>
            <span>{brand}</span>
          </div>
        </div>

        <div id="company-details" className={styles["copy"]}>
          <span className="eyebrow" data-about-reveal="0">
            About Us
          </span>
          <h2 id="company-about-heading" className={styles["title"]} data-about-reveal="1">
            Building and Designing <span>Since 2014</span>
          </h2>
          <p className={styles["description"]} data-section-copy data-about-reveal="2">
            {description} Our team brings together architects, engineers, interior designers,
            project managers and skilled trades.
          </p>

          <ul className={styles["strengths"]}>
            {strengths.map(({ icon: Icon, title, copy }, index) => (
              <li key={title} data-scroll-card data-about-reveal={3 + index}>
                <span className={styles["icon"]}>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3 className={styles["strengthTitle"]}>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles["bottom"]}>
            <div>
              <ul className={styles["checklist"]}>
                {highlights.map((highlight, index) => (
                  <li key={highlight} data-scroll-card data-about-reveal={4 + index}>
                    <Check size={15} aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <a
                href="/about"
                className={`${styles["action"]} resort-action bg-accent text-accent-foreground`}
                data-about-reveal="7"
              >
                More About Us <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <figure className={`${styles["photo"]} ${styles["interior"]}`} data-about-reveal="5">
              <ImageShineFrame className={styles["surface"] ?? "relative block"}>
                <SiteImage
                  src={media("work-visuals/office-detail.webp")}
                  alt="Daylit meeting-room concept with glass and timber finishes"
                  sizes="(min-width: 1280px) 255px, (min-width: 960px) 22vw, 44vw"
                />
              </ImageShineFrame>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
