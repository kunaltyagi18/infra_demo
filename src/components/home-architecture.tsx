import { DraftingCompass, Leaf, ShieldCheck, UsersRound } from "lucide-react";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { brand, media } from "@/lib/client-content";
import styles from "./home-architecture.module.css";

const strengths = [
  {
    icon: UsersRound,
    photo: "work-visuals/why-choose-experienced.webp",
    title: "Experienced professionals",
    description:
      "Civil engineer Sushil Sher brings more than 40 years of construction experience to the team.",
  },
  {
    icon: ShieldCheck,
    photo: "work-visuals/why-choose-quality.webp",
    title: "Quality assurance",
    description:
      "Structural integrity, safety and the way a building will be used guide design and material decisions.",
  },
  {
    icon: Leaf,
    photo: "work-visuals/why-choose-sustainable.webp",
    title: "Sustainable construction",
    description:
      "Natural light and ventilation inform residential layouts. Industrial designs consider energy-efficient systems.",
  },
  {
    icon: DraftingCompass,
    photo: "work-visuals/why-choose-engineering.webp",
    title: "Engineering coordination",
    description:
      "Architects, engineers and project managers align designs and material choices with the work on site.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" aria-labelledby="why-choose-heading" className={styles["section"]}>
      <div className={styles["shell"]}>
        <span className={`eyebrow ${styles["eyebrow"]}`} data-home-reveal="0">
          Our Strengths
        </span>
        <h2 id="why-choose-heading" className={styles["heading"]} data-home-reveal="1">
          <span className={styles["headingLine"]}>
            <span>
              Why Choose <span className={styles["brand"]}>{brand}</span>
            </span>
          </span>
        </h2>
        <p className={styles["intro"]} data-section-copy data-home-reveal="2">
          Our work spans residential, commercial, industrial and institutional construction,
          alongside interior design.
        </p>
        <ul className={styles["strengths"]}>
          {strengths.map(({ icon: Icon, title, description, photo }, index) => (
            <li key={title} className={styles["strength"]} data-home-reveal={index + 3}>
              <Icon className={styles["icon"]} strokeWidth={1.55} aria-hidden="true" />
              <h3>{title}</h3>
              <p data-section-copy>{description}</p>
              <div className={styles["photo"]} aria-hidden="true">
                <ImageShineFrame>
                  <SiteImage
                    src={media(photo)}
                    alt=""
                    loading="lazy"
                    sizes="(min-width: 1440px) 335px, (min-width: 896px) 24vw, (min-width: 544px) 47vw, 92vw"
                  />
                </ImageShineFrame>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
