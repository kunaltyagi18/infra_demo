"use client";

import { useEffect, useState } from "react";
import { Armchair, ArrowUpRight, HardHat } from "lucide-react";
import { services } from "@/lib/client-content";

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
      <div className="site-section-shell site-section-space relative">
        <span className="eyebrow">Service Catalogue</span>
        <h2 className="mt-2">Explore Our Services</h2>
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
                className="resort-card-outline flex scroll-mt-20 flex-col rounded-xl border border-border bg-card p-4 sm:p-5"
              >
                <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink">
                  {service.category === "Construction" ? (
                    <HardHat size={22} aria-hidden="true" />
                  ) : (
                    <Armchair size={22} aria-hidden="true" />
                  )}
                  {service.category}
                </div>
                <div className="flex flex-1 flex-col">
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
