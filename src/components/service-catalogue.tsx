"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ImageShine } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { media, services } from "@/lib/client-content";

export function Services({ category }: { category?: string | undefined }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>(
    filters.find((item) => item.toLowerCase() === category) ?? "All",
  );
  const [linkedService, setLinkedService] = useState("");

  useEffect(() => {
    function showLinkedService() {
      const id = window.location.hash.slice(1);
      if (services.some((service) => service.id === id)) {
        setLinkedService(id);
        setFilter("All");
      }
    }
    showLinkedService();
    window.addEventListener("hashchange", showLinkedService);
    return () => window.removeEventListener("hashchange", showLinkedService);
  }, []);

  useEffect(() => {
    if (linkedService && filter === "All") {
      document.getElementById(linkedService)?.scrollIntoView();
    }
  }, [linkedService, filter]);

  return (
    <section
      id="service-catalogue"
      className="relative scroll-mt-16 overflow-hidden bg-secondary text-primary"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-accent/20" />
      <div className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full border border-accent/20" />
      <div className="relative mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <span className="eyebrow">Our Services</span>
        <h2 className="mt-2 text-2xl font-semibold md:text-4xl">Construction &amp; Interiors</h2>
        <div role="group" aria-label="Filter services" className="mt-5 flex flex-wrap gap-2">
          {filters.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => {
                if (linkedService) {
                  window.history.replaceState(
                    window.history.state,
                    "",
                    window.location.pathname + window.location.search,
                  );
                }
                setLinkedService("");
                setFilter(category);
              }}
              className="resort-action border border-border transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
            >
              {category}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services
            .filter((service) => filter === "All" || service.category === filter)
            .map((service) => (
              <article
                id={service.id}
                key={service.id}
                className="resort-property-card resort-shine-card group flex scroll-mt-20 flex-col overflow-hidden rounded-xl border border-border bg-card"
              >
                <a
                  href={`/projects#${service.id}`}
                  aria-label={`View projects for ${service.name}`}
                  className="resort-shine-surface relative block overflow-hidden"
                >
                  <SiteImage
                    src={media(service.image)}
                    alt=""
                    sizes="(min-width: 1024px) 410px, (min-width: 640px) 48vw, 96vw"
                    loading="lazy"
                    className="aspect-[2/1] w-full object-cover"
                  />
                  <ImageShine label="View Projects" />
                </a>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-xl font-semibold">{service.name}</h3>
                  <p data-section-copy className="mt-2 mb-3 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <a
                    href={`/projects#${service.id}`}
                    className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    View {service.name} Projects{" "}
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}

const filters = ["All", "Construction", "Interiors"] as const;
