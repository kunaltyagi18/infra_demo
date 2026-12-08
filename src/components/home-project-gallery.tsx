import { Armchair, ArrowRight, Factory, House, Landmark } from "lucide-react";
import { Photo } from "@/components/project-photo";
import { services } from "@/lib/client-content";
import styles from "./home-project-gallery.module.css";

const highlights = [
  { name: services[0].name, file: "archive/residential-frame.webp", Icon: House },
  { name: services[2].name, file: "service-institutional.jpg", Icon: Landmark },
  { name: services[3].name, file: "archive/industrial-frame.webp", Icon: Factory },
  { name: services[4].name, file: "service-office.jpg", Icon: Armchair },
] as const;

function GalleryWaves() {
  return (
    <svg
      aria-hidden="true"
      className={styles["waves"]}
      viewBox="0 0 1774 887"
      preserveAspectRatio="none"
      fill="none"
    >
      {Array.from({ length: 14 }, (_, index) => (
        <path
          key={index}
          stroke="currentColor"
          strokeWidth="1.2"
          opacity={1 - index * 0.038}
          d={`M1040 ${274 + index * 5}C1325 ${290 + index * 3} 1458 ${-17 + index * 15} 1788 ${47 + index * 13}M1075 ${914 + index * 8}C1378 ${919 + index * 2} 1493 ${672 + index * 12} 1793 ${756 + index * 8}`}
        />
      ))}
    </svg>
  );
}

export function HomeProjectGallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="featured-work-heading"
      className={`${styles["section"]} scroll-mt-24 border-y border-border`}
    >
      <GalleryWaves />
      <div id="featured-work" className="site-section-shell site-section-space scroll-mt-24">
        <div className={styles["intro"]}>
          <span className="eyebrow">Our Work</span>
          <h2 id="featured-work-heading">Construction &amp; Interior Projects</h2>
          <p data-section-copy>
            Explore residential, institutional, industrial and office project categories.
          </p>
        </div>

        <div className={styles["cards"]}>
          {highlights.map(({ file, name, Icon }) => {
            const [firstWord, ...rest] = name.split(" ");
            return (
              <Photo
                key={file}
                file={file}
                caption={name}
                tile="block w-full"
                sizes="(min-width: 1440px) 330px, (min-width: 896px) 25vw, 48vw"
                overlay={
                  <span className={styles["caption"]} aria-hidden="true">
                    <Icon className={styles["kindIcon"]} strokeWidth={1.35} />
                    <span className={styles["projectName"]}>
                      <span>{firstWord}</span>
                      <span>{rest.join(" ")}</span>
                    </span>
                    <span className={styles["photoArrow"]}>
                      <ArrowRight />
                    </span>
                  </span>
                }
              />
            );
          })}
        </div>

        <div id="project-comparison" className={`${styles["actions"]} scroll-mt-24`}>
          <a href="/projects" className={`resort-action ${styles["primary"]}`}>
            View Projects <ArrowRight aria-hidden="true" />
          </a>
          <a href="/photos" className="resort-action">
            Open Gallery
          </a>
          <a href="/projects#project-comparison" className="resort-action">
            Compare Project Types
          </a>
        </div>
      </div>
    </section>
  );
}
