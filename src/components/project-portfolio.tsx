import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/project-photo";
import { lohumProject, residentialInteriorProject, services } from "@/lib/client-content";
import styles from "./project-portfolio.module.css";

type Service = (typeof services)[number];
type ProjectNote = { description: string; scope: string };
type PortfolioProject = ProjectNote & {
  id: string;
  name: string;
  category: Service["category"];
  image: string;
  actions: readonly { label: string; accessibleLabel: string; href: string }[];
};

// Scope and photography come from the original S S INFRA portfolio.
const notes: Record<Service["id"], ProjectNote> = {
  "industrial-construction": {
    description: "Durable, energy-conscious facilities with efficient layouts.",
    scope: "Factories and warehouses",
  },
  "residential-construction": {
    description: "Comfortable layouts with natural light and ventilation.",
    scope: "Single-family homes, villas and apartment complexes",
  },
  "commercial-construction": {
    description: "Adaptable layouts for businesses and their customers.",
    scope: "Shopping centres, office buildings and retail outlets",
  },
  "institutional-construction": {
    description: "Safe, practical spaces for learning and healthcare.",
    scope: "Schools, hospitals and other institutional facilities",
  },
  "office-interiors": {
    description: "Ergonomic layouts and finishes tailored to each workplace.",
    scope: "Open-plan workspaces and executive offices",
  },
  "residential-interiors": {
    description: "Practical storage and carefully selected finishes for everyday living.",
    scope: "Living rooms, bedrooms and storage",
  },
  "institutional-interiors": {
    description: "Durable, functional interiors for learning and collaboration.",
    scope: "Libraries, lecture halls and other learning spaces",
  },
};

const lead = services[3];
const projects: PortfolioProject[] = [
  ...[lead, ...services.filter(({ id }) => id !== lead.id)].map(
    ({ id, name, category, project: image }) => {
      const enquiry = {
        label: "Enquire",
        accessibleLabel: `Enquire about ${name}`,
        href: `/contact?service=${id}#enquiry`,
      };
      const actions =
        id === residentialInteriorProject.id
          ? [
              {
                label: "View Photos",
                accessibleLabel: `View photos for ${name}`,
                href: residentialInteriorProject.galleryHref,
              },
              enquiry,
            ]
          : [enquiry];

      return { id, name, category, image, ...notes[id], actions };
    },
  ),
  {
    id: lohumProject.id,
    name: lohumProject.name,
    category: "Interiors",
    image: lohumProject.cover,
    description: "Client photos of fit-out progress and finished rooms.",
    scope: "Site work and interior fit-out",
    actions: [
      {
        label: "View Photos",
        accessibleLabel: `View ${lohumProject.name} photos`,
        href: lohumProject.galleryHref,
      },
    ],
  },
];

function PortfolioEntry({ project }: { project: PortfolioProject }) {
  const { id, name, category, image, description, scope, actions } = project;

  return (
    <article
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`resort-card-outline scroll-mt-24 ${styles["project"]}`}
    >
      <Photo
        file={image}
        caption={name}
        portfolio
        contain={id === "residential-construction"}
        tile="block aspect-[16/10] w-full"
        sizes="(min-width: 1440px) 320px, (min-width: 1024px) 23vw, (min-width: 600px) 45vw, 93vw"
      />
      <div className={styles["details"]}>
        <span className={styles["category"]}>{category}</span>
        <h3 data-card-heading id={`${id}-heading`}>
          {name}
        </h3>
        <p data-section-copy className={styles["description"]}>
          {description}
        </p>
        <dl className={styles["scope"]}>
          <dt>Project types</dt>
          <dd>{scope}</dd>
        </dl>
        <div className={styles["actions"]}>
          {actions.map(({ href, accessibleLabel, label }) => (
            <a key={href} href={href} aria-label={accessibleLabel} className={styles["action"]}>
              {label} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProjectPortfolio() {
  return (
    <section
      id="completed-projects"
      aria-labelledby="completed-projects-heading"
      className={`scroll-mt-24 bg-background text-primary ${styles["section"]}`}
    >
      <div className="site-section-shell site-section-space">
        <header className={styles["header"]}>
          <div>
            <span className="eyebrow">Our Work</span>
            <h2 id="completed-projects-heading" className="mt-2">
              Completed Projects
            </h2>
            <p data-section-copy className="mt-3 text-muted-foreground">
              Explore S S INFRA’s construction and interiors portfolio by project type.
            </p>
          </div>
          <a href="#project-comparison" className="resort-action border border-border bg-card">
            Compare Project Types <ArrowDown size={16} aria-hidden="true" />
          </a>
        </header>
        <div className={styles["grid"]}>
          {projects.map((project) => (
            <PortfolioEntry key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
