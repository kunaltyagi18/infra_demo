import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/project-photo";
import { services } from "@/lib/client-content";
import styles from "./project-portfolio.module.css";

type Project = (typeof services)[number];
type ProjectNote = { description: string; scope: string };

// Scope and photography come from the original S S INFRA portfolio.
const notes: Record<Project["id"], ProjectNote> = {
  "industrial-construction": {
    description:
      "Industrial facilities planned around how people, materials and equipment move through the building. The work emphasises operational efficiency, durable construction and energy-conscious systems.",
    scope: "Factories and warehouses",
  },
  "residential-construction": {
    description:
      "Residential construction with an emphasis on comfortable layouts, natural light and ventilation. Planning responds to everyday use at both the individual home and apartment scale.",
    scope: "Single-family homes, villas and apartment complexes",
  },
  "commercial-construction": {
    description:
      "Commercial buildings with layouts that support the way businesses operate and welcome customers. Adaptable spaces allow for changes in use over time.",
    scope: "Shopping centres, office buildings and retail outlets",
  },
  "institutional-construction": {
    description:
      "Construction for environments where safety, functionality and user needs shape the design. The portfolio covers spaces for both learning and healthcare.",
    scope: "Schools, hospitals and other institutional facilities",
  },
  "office-interiors": {
    description:
      "Workplace interiors with ergonomic layouts, furnishings and finishes shaped by how each organisation works.",
    scope: "Open-plan workspaces and executive offices",
  },
  "residential-interiors": {
    description:
      "Home interiors that reflect the way clients live, with practical storage and carefully selected materials and finishes.",
    scope: "Living rooms, bedrooms and storage",
  },
  "institutional-interiors": {
    description:
      "Durable, functional interiors planned for learning and collaboration, with finishes suited to everyday use.",
    scope: "Libraries, lecture halls and other learning spaces",
  },
};

const lead = services[3];
const projects = [lead, ...services.filter(({ id }) => id !== lead.id)];

function PortfolioEntry({ project }: { project: Project }) {
  const { id, name, category, project: image } = project;
  const { description, scope } = notes[id];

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
        <a
          href={`/contact?service=${id}#enquiry`}
          aria-label={`Enquire about ${name}`}
          className={styles["enquiry"]}
        >
          Enquire <ArrowUpRight size={17} aria-hidden="true" />
        </a>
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
