import { DraftingCompass, Leaf, ShieldCheck, UsersRound } from "lucide-react";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { clients, media, services } from "@/lib/client-content";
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

const figures = [
  { label: "Year established", value: 2014 },
  { label: "Service offerings", value: services.length },
  { label: "Clients featured", value: clients.length },
];

const stages = [
  {
    title: "Consultation",
    description: "Discuss the site, priorities and how the finished space needs to work.",
    photo: "work-visuals/consultation-materials.webp",
    alt: "Material samples and drawings laid out for a project consultation",
  },
  {
    title: "Planning & Design",
    description:
      "Coordinate layouts, technical requirements and material choices before work starts.",
    photo: "work-visuals/planning-detail.webp",
    alt: "Scale model and plans on a design studio worktable",
  },
  {
    title: "Construction & Execution",
    description:
      "Bring the design to site with coordinated trades, careful detailing and attention to structural integrity.",
    photo: "client-source/home-construction.webp",
    alt: "Crane lifting material above a building frame under construction",
  },
  {
    title: "Final Handover",
    description: "Review the finished work and walk through the space with the client.",
    photo: "work-visuals/residential-fitout.webp",
    alt: "Finished kitchen with fitted joinery, pendant lights and a stone island",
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

export function BuildingNumbers() {
  return (
    <section
      id="building-numbers"
      aria-labelledby="building-numbers-heading"
      className={`${styles["section"]} ${styles["numbers"]}`}
    >
      <div className={styles["numbersImage"]} aria-hidden="true">
        <SiteImage
          src={media("client-source/commercial-facade.webp")}
          alt=""
          sizes="(min-width: 900px) 65vw, 100vw"
          className={styles["image"]}
          data-home-depth=""
        />
      </div>
      <div className={styles["shell"]}>
        <HomeSectionHeading
          id="building-numbers-heading"
          lines={["Building Excellence", "in Numbers"]}
        />
        <dl className={styles["metrics"]}>
          {figures.map(({ label, value }, index) => (
            <div key={label} className={styles["metric"]} data-home-reveal={index + 1}>
              <dt>{label}</dt>
              <dd>
                <span className="sr-only">{value}</span>
                <span aria-hidden="true" data-home-count={value}>
                  {value}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function WorkingProcess() {
  return (
    <section
      id="working-process"
      aria-labelledby="working-process-heading"
      className={styles["section"]}
    >
      <div className={styles["shell"]}>
        <HomeSectionHeading id="working-process-heading" lines={["Our Working Process"]} />
        <ol className={styles["timeline"]}>
          {stages.map(({ title, description, photo, alt }, index) => (
            <li key={title} className={styles["step"]}>
              <div className={styles["stepRail"]} aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
                {index !== stages.length - 1 && <i data-home-track="" />}
              </div>
              <figure
                className={`${styles["mask"]} ${styles["stepPhoto"]}`}
                data-home-reveal={index}
              >
                <ImageShineFrame className={styles["imageSurface"] ?? ""}>
                  <SiteImage
                    src={media(photo)}
                    alt={alt}
                    sizes="(min-width: 1440px) 450px, (min-width: 1000px) 32vw, (min-width: 640px) 61vw, 43vw"
                    className={styles["image"]}
                  />
                </ImageShineFrame>
              </figure>
              <div className={styles["stepText"]} data-scroll-card data-home-reveal={index + 1}>
                <h3 data-card-heading>{title}</h3>
                <p data-section-copy>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
