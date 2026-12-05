import {
  Armchair,
  Building2,
  ClipboardList,
  DraftingCompass,
  HardHat,
  UsersRound,
} from "lucide-react";
import { TechnicalExpertise } from "@/components/technical-expertise";
import { services } from "@/lib/client-content";

const disciplines = [
  {
    title: "Construction",
    icon: Building2,
    items: services.filter(({ category }) => category === "Construction").map(({ name }) => name),
  },
  {
    title: "Interior Design",
    icon: Armchair,
    items: services.filter(({ category }) => category === "Interiors").map(({ name }) => name),
  },
  {
    title: "Disciplines",
    icon: UsersRound,
    items: [
      "Architecture and engineering",
      "Interior design",
      "Project management and skilled trades",
    ],
  },
];

// This sequence summarises the collaboration and delivery priorities described in
// the client's About and Projects pages.
const process = [
  {
    icon: ClipboardList,
    title: "Understand the space",
    description: "Start with the client’s needs and how people will use the space day to day.",
  },
  {
    icon: DraftingCompass,
    title: "Coordinate the design",
    description:
      "Architects, engineers and interior designers develop practical layouts and select suitable materials.",
  },
  {
    icon: HardHat,
    title: "Build the structure",
    description:
      "Project managers and skilled trades bring the design to life, with attention to precision and structural integrity.",
  },
  {
    icon: Armchair,
    title: "Deliver the finishes",
    description:
      "Furnishings, finishes and storage are selected for the needs of the people who will live, work or learn there.",
  },
];

export function Capabilities() {
  return (
    <>
      <section
        id="amenities"
        aria-labelledby="capabilities-heading"
        className="scroll-mt-20 bg-background text-primary"
      >
        <div className="mx-auto max-w-[82rem] px-4 py-10 md:px-6 md:py-14">
          <span className="eyebrow">Capabilities</span>
          <h2
            id="capabilities-heading"
            className="mt-2 max-w-4xl text-3xl font-semibold md:text-5xl"
          >
            Construction &amp; Interior Design Capabilities
          </h2>
          <p
            data-section-copy
            className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            Explore the types of spaces S S INFRA builds and designs.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {disciplines.map(({ title, icon: Icon, items }) => (
              <article
                key={title}
                className="resort-card-outline rounded-2xl border border-border bg-card p-5 md:p-6"
              >
                <div className="flex items-center gap-3 border-b border-border pb-3">
                  <Icon className="size-6 shrink-0 text-accent-ink" aria-hidden="true" />
                  <h3 className="font-sans text-base font-semibold md:text-lg">{title}</h3>
                </div>
                <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="construction-process"
        aria-labelledby="construction-process-heading"
        className="scroll-mt-20 border-y border-border bg-secondary/35 text-primary"
      >
        <div className="mx-auto max-w-[82rem] px-4 py-10 md:px-6 md:py-14">
          <h2 id="construction-process-heading" className="text-3xl font-semibold md:text-5xl">
            Our Construction Process
          </h2>
          <p
            data-section-copy
            className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            How the team works together from understanding the project to finishing the space.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {process.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                data-scroll-card
                className="resort-card-outline min-w-0 rounded-2xl border border-border border-t-2 border-t-accent bg-card p-5"
              >
                <div className="mb-4 flex items-center justify-between gap-3 text-accent-ink">
                  <Icon className="size-6" aria-hidden="true" />
                  <span className="font-serif text-3xl font-semibold" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-sans text-base font-semibold">{title}</h3>
                <p data-section-copy className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TechnicalExpertise />
    </>
  );
}
