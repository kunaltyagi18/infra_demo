import { ArrowRight, ArrowUpRight, Check, HardHat, Layers, UsersRound } from "lucide-react";
import { FeaturedServicesShowcase } from "@/components/featured-services-showcase";
import { ImageShine } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { media } from "@/lib/client-content";
import styles from "./featured-services.module.css";

const featuredServices = [
  {
    id: "construction-services",
    photo: "work-visuals/sector-site.webp",
    alt: "Commercial building under construction in daylight",
    // Pexels photos 41195818 (site) and 8470864 (detail).
    showcasePhoto: "work-visuals/services-civil-arch.webp",
    showcaseAlt: "Illustrative photo of a tower crane over a commercial construction site",
    detailPhoto: "work-visuals/services-civil-detail.webp",
    detailAlt: "White hard hat, floor plans and a spirit level",
    caption: "Commercial construction",
    title: "Construction",
    label: "Civil Construction",
    description:
      "Construction across four sectors, with practical layouts and attention to materials and finishes.",
    items: ["Residential", "Commercial", "Industrial", "Institutional"],
    href: "/services?category=construction#service-catalogue",
  },
  {
    id: "interior-design",
    photo: "work-visuals/interior-example.webp",
    alt: "Residential living and dining room example",
    // Pexels photos 32207487 (room) and 6707628 (lounge).
    showcasePhoto: "work-visuals/services-interior-arch.webp",
    showcaseAlt: "Illustrative photo of a contemporary living room with large windows",
    detailPhoto: "work-visuals/services-interiors-lounge.webp",
    detailAlt: "Illustrative photo of a lounge corner with an armchair, sideboard and brass table",
    caption: "Residential interiors",
    title: "Interiors",
    label: "Interiors",
    description:
      "Interior work for homes, offices and institutions, with practical finishes suited to how each space is used.",
    items: ["Offices", "Homes", "Institutions"],
    href: "/services?category=interiors#service-catalogue",
  },
] as const;

const features = [
  [HardHat, "End-to-End Execution", "From planning to handover"],
  [Layers, "Quality & Durability", "Reliable construction and finishes"],
  [UsersRound, "Experienced Team", "Engineering and on-site expertise"],
] as const;

function ServicesBlueprint() {
  return (
    <svg className={styles["architecture"]} viewBox="0 0 380 265" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="0.9">
        <path d="M7 237 145 88l38-66 138 74v105L183 121 7 237Zm176-215v204m132-126-132-71-38 68L7 246m152-165 24-59V8m-24 73v153m17-107v126m34-213v200m28-186v199m29-182v190m28-177v163" />
        <path d="M17 219v28m17-47v53m18-72v67m19-86v83m19-103v93m20-115v104m20-126v118m15-133v128m38-147 131 72m-131-39 131 72M43 227l140-108 136 78m-249 31 113-76 151 75m-210-48 59-51 168 94m-30-59 31 17m-31-51 22 10m-22 55 42 24" />
        <path
          d="m125 75 58-63 157 79m-79-27 68-26M96 125l87-80 153 77M10 231l77-60m59 60 35-25 110 51"
          opacity="0.6"
        />
      </g>
    </svg>
  );
}

function ServicesWaves({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  const middleFade = `service-waves-${side}-middle`;
  const bottomFade = `service-waves-${side}-bottom`;

  return (
    <svg
      className={styles["waves"]}
      data-services-wave={side}
      viewBox={left ? "0 0 480 730" : "900 0 480 730"}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={middleFade}
          x1={left ? 0 : 1380}
          x2={left ? 211 : 1159}
          y1="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={bottomFade}
          x1={left ? 0 : 1380}
          x2={left ? 450 : 1195}
          y1="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g strokeWidth="0.75">
        {Array.from({ length: 12 }, (_, index) => (
          <g key={index}>
            <path
              d={
                left
                  ? `M-15 ${251 + index * 8}C74 ${336 + index * 4} 75 ${344 + index * 4} 211 ${412 + index * 4}`
                  : `M1395 ${156 + index * 11}C1331 ${232 + index * 9} 1309 ${282 + index * 9} 1159 ${413 + index * 6}`
              }
              stroke={`url(#${middleFade})`}
            />
            <path
              d={
                left
                  ? `M-12 ${647 + index * 4.5}C137 ${749 + index * 4.5} 242 ${732 + index * 5} 480 ${726 + index * 5}`
                  : `M1391 ${649 + index * 9}C1322 ${729 + index * 7} 1282 ${755 + index * 5} 1181 ${794 + index * 6}`
              }
              stroke={`url(#${bottomFade})`}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function FeaturedServices({ homepage = false }: { homepage?: boolean }) {
  return (
    <section
      id="residence"
      aria-labelledby="featured-services-heading"
      className={`${styles["section"]} scroll-mt-20 bg-background text-primary`}
    >
      <ServicesWaves side="left" />
      <ServicesWaves side="right" />
      <div className={styles["canvas"]}>
        <ServicesBlueprint />
        <div className={styles["layout"]}>
          <header className={styles["header"]}>
            <div>
              <span className={`eyebrow ${styles["eyebrow"]}`}>Our Services</span>
              <h2 id="featured-services-heading" className={styles["heading"]}>
                Construction &amp; Interiors
              </h2>
              <p data-section-copy className={styles["intro"]}>
                Explore construction across four sectors and interior work for homes, offices and
                institutions.
              </p>
            </div>
            <a
              href={homepage ? "/services" : "#service-catalogue"}
              className={`resort-action ${styles["allServices"]}`}
            >
              See All Services <ArrowRight aria-hidden="true" />
            </a>
          </header>

          {homepage ? (
            <FeaturedServicesShowcase services={featuredServices} />
          ) : (
            <div className={styles["cards"]}>
              {featuredServices.map(({ photo, alt, caption, title, items, href }) => (
                <article key={title} className={`resort-shine-card scroll-mt-24 ${styles["card"]}`}>
                  <figure className={styles["media"]}>
                    <a
                      href={href}
                      aria-label={"Explore " + title}
                      className={`resort-shine-surface ${styles["photo"]}`}
                    >
                      <SiteImage
                        src={media(photo)}
                        alt={alt}
                        loading="lazy"
                        sizes="(min-width: 1312px) 620px, (min-width: 768px) 47vw, 94vw"
                      />
                      <ImageShine label="Explore" />
                    </a>
                    <figcaption className={styles["caption"]}>{caption}</figcaption>
                  </figure>
                  <div className={styles["cardBody"]}>
                    <h3>{title}</h3>
                    <ul className={styles["categories"]} aria-label={title + " categories"}>
                      {items.map((item) => (
                        <li key={item}>
                          <Check aria-hidden="true" /> {item}
                        </li>
                      ))}
                    </ul>
                    <a href={href} className={styles["explore"]}>
                      Explore {title} <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          <ul
            className={`${styles["features"]}${homepage ? ` ${styles["transparentFeatures"]}` : ""}`}
            aria-label="Service strengths"
          >
            {features.map(([Icon, title, description]) => (
              <li key={title} data-scroll-card>
                <span className={styles["featureIcon"]}>
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <span className={styles["featureCopy"]}>{description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
