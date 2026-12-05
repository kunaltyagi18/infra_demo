import { Armchair, ArrowRight, House, ShieldCheck } from "lucide-react";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { brand, description, media } from "@/lib/client-content";
import styles from "./about-intro.module.css";

const disciplines = [
  {
    icon: House,
    title: "Construction",
    description: "Homes, commercial buildings, institutional facilities, factories and warehouses.",
  },
  {
    icon: Armchair,
    title: "Interior Design",
    description: "Residential, office and institutional interiors.",
  },
  {
    icon: ShieldCheck,
    title: "Design and Project Delivery",
    description: "A team that brings design, engineering and skilled trades together.",
  },
];

export function AboutIntro() {
  return (
    <section
      id="about"
      aria-labelledby="company-about-heading"
      className={`${styles["section"]} scroll-mt-20 bg-background text-primary`}
    >
      <div className={styles["canvas"]}>
        <div className={styles["layout"]}>
          <figure className={styles["artwork"]}>
            <ImageShineFrame className={`absolute block overflow-hidden ${styles["facade"]}`}>
              <SiteImage
                src={media("work-visuals/about-facade-reference.webp")}
                alt="Concept rendering of a glass and stone commercial building at dusk"
                loading="lazy"
                unoptimized
                className={styles["image"]}
              />
            </ImageShineFrame>
            <ImageShineFrame className={`absolute block overflow-hidden ${styles["interior"]}`}>
              <SiteImage
                src={media("work-visuals/about-meeting-room-reference.webp")}
                alt="Concept rendering of a meeting room with warm timber finishes and ring lighting"
                loading="lazy"
                unoptimized
                className={styles["image"]}
              />
            </ImageShineFrame>
            <figcaption className={styles["badge"]}>
              <House aria-hidden="true" />
              <span>
                <strong>Since 2014</strong>
                {brand}
              </span>
            </figcaption>
          </figure>

          <div className={styles["copy"]}>
            <span className="eyebrow">About the Company</span>
            <h2 id="company-about-heading" className={styles["title"]}>
              Building and Designing Since 2014
            </h2>
            <p data-section-copy className={styles["description"]}>
              {description} Our architects, engineers, interior designers, project managers and
              craftspeople collaborate to bring each client’s plans to life.
            </p>

            <ul className={styles["disciplines"]}>
              {disciplines.map(({ icon: Icon, title, description }) => (
                <li key={title} data-scroll-card>
                  <Icon aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <div>{description}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles["actions"]}>
              <a href="/contact#enquiry" className="resort-action bg-accent text-accent-foreground">
                Enquire for Details <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/about#leadership"
                className="resort-action border border-border bg-card text-primary"
              >
                Meet the Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
