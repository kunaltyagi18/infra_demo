"use client";

import { useState } from "react";
import { Photo } from "@/components/project-photo";
import {
  constructionProgressGallery,
  lohumProject,
  msStructureGallery,
  residentialInteriorProject,
} from "@/lib/client-content";
import styles from "./portfolio-gallery.module.css";

const projectGalleries = [
  lohumProject,
  residentialInteriorProject,
  constructionProgressGallery,
  msStructureGallery,
] as const;
const filters = [
  "All Photos",
  "Construction",
  "Interiors",
  "Client Archive",
  ...projectGalleries.map(({ name }) => name),
] as const;
type Filter = (typeof filters)[number];

const photos: ReadonlyArray<{
  caption: string;
  file: string;
  category: "Construction" | "Interiors";
  archive?: boolean;
  project?: (typeof projectGalleries)[number]["name"];
}> = [
  ...projectGalleries.flatMap(({ id, name, photos }) =>
    photos.map(([file, caption, category]) => ({
      caption: caption ? `${name} – ${caption}` : name,
      file: `projects/${id}/${file}.webp`,
      category,
      project: name,
    })),
  ),
  {
    caption: "Commercial building frame",
    file: "archive/commercial-frame.webp",
    category: "Construction",
    archive: true,
  },
  {
    caption: "Construction site with cranes",
    file: "client-source/construction-skyline.webp",
    category: "Construction",
    archive: true,
  },
  {
    caption: "Site inspection beside exposed steelwork",
    file: "archive/site-technical.webp",
    category: "Construction",
    archive: true,
  },
  {
    caption: "Residential living room finishes",
    file: "service-residential-interiors.png",
    category: "Interiors",
  },
  {
    caption: "Interior fit-out in progress",
    file: "archive/interior-fitout.webp",
    category: "Interiors",
    archive: true,
  },
  {
    caption: "Daylit institutional interiors",
    file: "service-institutional-interiors.jpg",
    category: "Interiors",
  },
  {
    caption: "Residential interior reference",
    file: "archive/residential-interior.webp",
    category: "Interiors",
    archive: true,
  },
];

export function PortfolioGallery({ project }: { project: string | undefined }) {
  const [filter, setFilter] = useState<Filter>(
    projectGalleries.find(({ id }) => id === project)?.name ?? "All Photos",
  );
  const visible = photos.filter(
    ({ category, archive, project }) =>
      filter === "All Photos" ||
      category === filter ||
      (filter === "Client Archive" && archive) ||
      project === filter,
  );

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 bg-background text-primary"
    >
      <div className="site-section-shell site-section-space">
        <header className="mb-6 max-w-2xl md:mb-8">
          <span className="eyebrow">Project Gallery</span>
          <h2 id="gallery-heading" className="mt-2 text-3xl font-semibold md:text-5xl">
            Construction &amp; Interior Photos
          </h2>
          <p
            data-section-copy
            className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            Browse construction progress, interior finishes and reference images from the S S INFRA
            archive.
          </p>
        </header>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-border py-3 md:mb-6">
          <div role="group" aria-label="Filter gallery photos" className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`resort-action border border-border bg-card hover:border-accent aria-pressed:border-accent aria-pressed:bg-secondary aria-pressed:text-primary ${styles["filter"]}`}
              >
                {item}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-sm font-medium text-muted-foreground">
            {visible.length} photos
          </p>
        </div>

        <div className={styles["masonry"]} data-gallery-entries>
          {visible.map(({ file, caption }) => (
            <Photo
              key={file}
              file={file}
              caption={caption}
              natural
              sizes="(min-width: 1440px) 435px, (min-width: 1024px) 33vw, (min-width: 600px) 48vw, 94vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
