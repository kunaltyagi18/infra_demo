import { ArrowRight } from "lucide-react";
import { HomeProjectShowcase } from "@/components/home-project-showcase";
import styles from "./home-project-gallery.module.css";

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
            Explore our residential, institutional, industrial and office project categories. Photos
            illustrate each category.
          </p>
        </div>

        <HomeProjectShowcase />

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
