"use client";

import { useState } from "react";
import { Photo } from "@/components/project-photo";
import { services } from "@/lib/client-content";
import styles from "./portfolio-gallery.module.css";

const filters = ["All Photos", "Construction", "Interiors", "Client Archive"] as const;
type Filter = (typeof filters)[number];

const photos = [
  ...services.map(({ name, project, category }) => ({ caption: name, file: project, category })),
  {
    caption: "Residential construction in progress",
    file: "archive/residential-frame.webp",
    category: "Client Archive",
  },
  {
    caption: "Commercial building frame",
    file: "archive/commercial-frame.webp",
    category: "Client Archive",
  },
  {
    caption: "Institutional building frame",
    file: "archive/institutional-frame.webp",
    category: "Client Archive",
  },
  {
    caption: "Industrial construction in progress",
    file: "archive/industrial-frame.webp",
    category: "Client Archive",
  },
  {
    caption: "Interior fit-out in progress",
    file: "archive/interior-fitout.webp",
    category: "Client Archive",
  },
  {
    caption: "Residential interior reference",
    file: "archive/residential-interior.webp",
    category: "Client Archive",
  },
] as const;

export function PortfolioGallery() {
  const [filter, setFilter] = useState<Filter>("All Photos");
  const visible = photos.filter(({ category }) => filter === "All Photos" || category === filter);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 bg-background text-primary"
    >
      <div className="mx-auto max-w-[82rem] px-4 py-10 md:px-6 md:py-14">
        <header className="mb-6 max-w-2xl md:mb-8">
          <span className="eyebrow">Project Gallery</span>
          <h2 id="gallery-heading" className="mt-2 text-3xl font-semibold md:text-5xl">
            Construction &amp; Interior Photos
          </h2>
          <p
            data-section-copy
            className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            Explore the project portfolio alongside site progress and reference images from the S S
            INFRA archive.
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
                className={`resort-action border border-border bg-card hover:border-accent aria-pressed:border-deep aria-pressed:bg-deep aria-pressed:text-primary-foreground ${styles["filter"]}`}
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
              sizes="(min-width: 1312px) 413px, (min-width: 1024px) 33vw, (min-width: 600px) 48vw, 94vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
