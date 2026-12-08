import { DraftingCompass, Leaf, ShieldCheck, UsersRound } from "lucide-react";
import styles from "./home-architecture.module.css";

const strengths = [
  {
    icon: UsersRound,
    title: "Experienced professionals",
    description:
      "Civil engineer Sushil Sher brings more than 40 years of construction experience to the team.",
  },
  {
    icon: ShieldCheck,
    title: "Quality assurance",
    description:
      "Structural integrity, safety and the way a building will be used guide design and material decisions.",
  },
  {
    icon: Leaf,
    title: "Sustainable construction",
    description:
      "Natural light and ventilation inform residential layouts. Industrial designs consider energy-efficient systems.",
  },
  {
    icon: DraftingCompass,
    title: "Engineering coordination",
    description:
      "Architects, engineers and project managers align designs and material choices with the work on site.",
  },
];

function HomeSectionHeading({ id, lines }: { id: string; lines: readonly string[] }) {
  return (
    <h2 id={id} className={styles["heading"]} data-home-reveal="0" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span key={line} className={styles["headingLine"]} aria-hidden="true">
          <span>{line}</span>
        </span>
      ))}
    </h2>
  );
}

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" aria-labelledby="why-choose-heading" className={styles["section"]}>
      <div className={styles["shell"]}>
        <HomeSectionHeading id="why-choose-heading" lines={["Why Choose S S INFRA"]} />
        <dl className={styles["strengths"]}>
          {strengths.map(({ icon: Icon, title, description }, index) => (
            <div key={title} className={styles["strength"]} data-home-reveal={index + 1}>
              <Icon strokeWidth={1.55} size={23} aria-hidden="true" />
              <dt>{title}</dt>
              <dd data-section-copy>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
