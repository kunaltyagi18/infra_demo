import {
  Armchair,
  ArrowRight,
  Building2,
  Factory,
  HardHat,
  House,
  ImageIcon,
  Landmark,
  Layers,
} from "lucide-react";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { media, services } from "@/lib/client-content";
import styles from "./project-comparison.module.css";

const columns = [
  {
    name: "Residential",
    image: services[0].project,
    icon: House,
    portrait: true,
    scope: "Residential construction",
    construction: "Homes, villas and apartment complexes",
    interiors: "Living spaces, bedrooms and practical storage",
  },
  {
    name: "Commercial",
    image: services[1].project,
    icon: Building2,
    portrait: false,
    scope: "Commercial construction",
    construction: "Shopping centres, office buildings and retail outlets",
    interiors: "Open workplaces and executive offices",
  },
  {
    name: "Institutional",
    image: services[2].project,
    icon: Landmark,
    portrait: false,
    scope: "Institutional construction",
    construction: "Schools, hospitals and institutional facilities",
    interiors: "Learning spaces, libraries and lecture halls",
  },
] as const;

const rows = [
  [Layers, "Project category", "scope"],
  [CraneIcon, "Construction", "construction"],
  [Armchair, "Interior design", "interiors"],
] as const;

function CraneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 22h8m-5 0V8m3 14V8M2 8h20L10 2 2 8Zm8-6v6M6 8V5m9 0v3m4 0v4m-1 2a1 1 0 1 0 1-1v-1" />
    </svg>
  );
}

function ComparisonWaves({ mirror = false }: { mirror?: boolean }) {
  return (
    <svg
      className={styles["waves"]}
      data-mirror={mirror || undefined}
      viewBox="0 0 300 170"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 14 }, (_, line) => (
        <path
          key={line}
          d={`M-10 ${147 - line * 4} C ${21 + line * 4} ${99 - line * 5} ${65 + line * 5} ${66 + line * 0.5} ${135 + line * 4} ${64 - line * 1.3} S ${219 + line * 5} ${41 - line * 3} ${295 - line * 12} -14`}
          stroke="currentColor"
          opacity={0.47 - line * 0.021}
        />
      ))}
    </svg>
  );
}

export function ProjectComparison() {
  return (
    <section
      id="project-comparison"
      aria-labelledby="project-comparison-heading"
      className={`scroll-mt-24 bg-deep text-primary-foreground ${styles["section"]}`}
    >
      <ComparisonWaves />
      <ComparisonWaves mirror />
      <div className={styles["layout"]}>
        <header className={styles["heading-block"]}>
          <p className={styles["eyebrow"]}>Project Categories</p>
          <h2 id="project-comparison-heading" className={styles["heading"]}>
            Compare the <span>Project Types</span>
          </h2>
          <p data-section-copy className={styles["description"]}>
            Compare construction and interior design across residential, commercial and
            institutional projects.
          </p>
        </header>

        <div className={styles["services"]}>
          <div data-scroll-card className={styles["service"]}>
            <HardHat aria-hidden="true" />
            <div>
              <strong>Construction</strong>
              <span>Residential, commercial, institutional and industrial</span>
            </div>
          </div>
          <div data-scroll-card className={styles["service"]}>
            <Armchair aria-hidden="true" />
            <div>
              <strong>Interior Design</strong>
              <span>Office, residential and institutional interiors</span>
            </div>
          </div>
          <a href="/contact#enquiry" className={`resort-action ${styles["cta"]}`}>
            Discuss Your Project <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <p className={styles["scroll-hint"]}>Swipe across to compare project types.</p>
        <div
          role="region"
          aria-label="Scrollable project comparison"
          tabIndex={0}
          className={styles["table-window"]}
        >
          <table className={styles["table"]}>
            <caption className="sr-only">Construction and interiors by project type</caption>
            <colgroup>
              <col className={styles["label-column"]} />
              <col span={3} />
            </colgroup>
            <thead>
              <tr>
                <th scope="row" className={styles["views"]}>
                  <div className={styles["views-label"]} data-scroll-card>
                    <ImageIcon aria-hidden="true" />
                    <strong>Project views</strong>
                    <span>Selected portfolio images</span>
                    <svg
                      className={styles["building-mark"]}
                      viewBox="0 0 160 88"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M4 84h151M13 84V66l29-18 13 6v-9l32-20 42 18v41M42 48v36m13-30v30m32-59v59M15 67l27-15 13 5m2-9 30-18 39 17M48 33 88 7l64 32-23 5M55 36 88 13l58 29M88 7v18m8 8v51m10-46v46m10-42v42m-88 0V69l8-5v20m25 0V59l10-6v31m5 0V49l7-5v40m50 0V55l9 5v24M4 77l9-7m123-13 20 11v16" />
                      <path d="m20 78 8-4m16-13 10 3m48-6 24 9m-25-2 25 10M81 19l7 4m4-6 44 23" />
                    </svg>
                  </div>
                </th>
                {columns.map(({ name, image, portrait }, index) => (
                  <th key={name} scope="col">
                    <div data-scroll-card className={styles["column-heading"]}>
                      <span className={styles["number"]}>
                        <Building2 aria-hidden="true" /> 0{index + 1}
                      </span>
                      <span className={styles["column-title"]}>{name}</span>
                      <ImageShineFrame className={`relative block ${styles["photo"]}`}>
                        <SiteImage
                          src={media(image)}
                          alt=""
                          loading="lazy"
                          data-portrait={portrait || undefined}
                          sizes="(min-width: 1800px) 405px, (min-width: 900px) 24vw, 210px"
                        />
                      </ImageShineFrame>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([Icon, label, key]) => (
                <tr key={key}>
                  <th scope="row">
                    <span data-scroll-card className={styles["row-label"]}>
                      <Icon aria-hidden="true" /> {label}
                    </span>
                  </th>
                  {columns.map(({ name, icon: CategoryIcon, ...column }) => (
                    <td key={name}>
                      {key === "scope" ? (
                        <span data-scroll-card className={styles["scope"]}>
                          <CategoryIcon aria-hidden="true" /> {column[key]}
                        </span>
                      ) : (
                        <span data-scroll-card className={styles["cell-copy"]}>
                          {column[key]}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={styles["note"]}>
          <Factory aria-hidden="true" />
          <span>
            <strong>S S INFRA</strong> also provides industrial construction for factories and
            warehouses.
          </span>
        </p>
      </div>
    </section>
  );
}
