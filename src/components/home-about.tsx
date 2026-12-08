import { Armchair, ArrowUpRight, Check, DraftingCompass, HardHat, House } from "lucide-react";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { brand, description, media } from "@/lib/client-content";
import styles from "./home-about.module.css";

const strengths = [
  {
    icon: HardHat,
    title: "Civil Construction",
    copy: "Quality construction across residential, commercial and industrial sectors.",
  },
  {
    icon: Armchair,
    title: "Interior Design",
    copy: "Functional and aesthetically refined interior spaces.",
  },
  {
    icon: DraftingCompass,
    title: "Architectural Planning",
    copy: "Thoughtful planning and innovative architectural design.",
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
                sizes="(min-width: 1280px) 560px, (min-width: 960px) 35vw, 78vw"
              />
            </ImageShineFrame>
          </figure>
          <figure className={`${styles["photo"]} ${styles["detail"]}`} data-about-reveal="1">
            <ImageShineFrame className={styles["surface"] ?? "relative block"}>
              <SiteImage
                src={media("work-visuals/company-planning.webp")}
                alt="Architectural drawings and material samples overlooking a construction site"
                sizes="(min-width: 1280px) 495px, (min-width: 960px) 34vw, 72vw"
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
              <li
                key={title}
                className={`${styles["strength"]} bg-transparent`}
                data-scroll-card
                data-about-reveal={3 + index}
              >
                <span className={`${styles["icon"]} bg-transparent`} aria-hidden="true">
                  <Icon size={21} strokeWidth={1.5} />
                </span>
                <h3 className={styles["strengthTitle"]}>{title}</h3>
                <p data-section-copy>{copy}</p>
              </li>
            ))}
          </ul>

          <div className={styles["bottom"]}>
            <ul className={styles["checklist"]}>
              {highlights.map((highlight, index) => (
                <li key={highlight} data-scroll-card data-about-reveal={6 + index}>
                  <Check size={15} aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
            <a
              href="/about"
              className={`${styles["action"]} resort-action bg-accent text-accent-foreground`}
              data-about-reveal="9"
            >
              More About Us <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
