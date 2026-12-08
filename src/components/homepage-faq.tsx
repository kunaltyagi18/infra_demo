import { HomeArchitectureMotion } from "@/components/home-architecture-motion";
import { HomeFaq } from "@/components/home-faq";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { media } from "@/lib/client-content";
import styles from "./homepage-faq.module.css";

const uprightEdge =
  "C.63 .10 .50 .209 .53 .34C.55 .488 .795 .61 .757 .764C.729 .883 .538 .96 .325 1";
const upright = `M.82 0${uprightEdge}`;
const horizontalEdge = "C.79 .945 .643 .923 .483 .792C.306 .646 .166 .73 0 .855";
const horizontal = `M1 .766${horizontalEdge}`;

function CurvedArtwork() {
  return (
    <div className={styles["artwork"]} data-faq-visual="">
      <svg className={styles["definitions"]} width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="faq-upright-photo" clipPathUnits="objectBoundingBox">
            <path d={`M0 0H.82${uprightEdge}H0Z`} />
          </clipPath>
          <clipPath id="faq-horizontal-photo" clipPathUnits="objectBoundingBox">
            <path d={`M0 0H1V.766${horizontalEdge}Z`} />
          </clipPath>
          <linearGradient id="faq-ivory-ribbon" x1="0" y1="0" x2="1" y2=".85">
            <stop stopColor="var(--sand)" />
            <stop offset=".48" stopColor="var(--ivory)" />
            <stop offset="1" stopColor="var(--cream)" />
          </linearGradient>
          <linearGradient id="faq-gold-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--accent)" />
            <stop offset=".41" stopColor="var(--ivory)" />
            <stop offset=".69" stopColor="var(--sand)" />
            <stop offset="1" stopColor="var(--bronze)" />
          </linearGradient>
        </defs>
      </svg>

      <div className={styles["aperture"]}>
        <ImageShineFrame className={styles["photo"] ?? ""}>
          <SiteImage
            src={media("work-visuals/faq-limestone-architecture.webp")}
            alt="Architectural illustration of a limestone and glass façade in warm daylight"
            sizes="(min-width: 768px) max(43vw, 35rem), 100vw"
            className={styles["image"]}
            data-home-depth=""
            data-faq-image=""
          />
        </ImageShineFrame>
      </div>

      <svg
        className={styles["uprightCurves"]}
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={`${upright}H.59C.784 .935 .857 .833 .798 .709C.745 .595 .61 .476 .597 .36C.574 .213 .731 .084 .999 0Z`}
          fill="url(#faq-ivory-ribbon)"
        />
        <path
          d={`${upright}H.425C.637 .946 .789 .855 .781 .749C.772 .616 .568 .474 .555 .336C.542 .204 .681 .089 .902 0Z`}
          fill="url(#faq-gold-ribbon)"
        />
        <path
          d={upright}
          className={styles["innerStroke"]}
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          data-faq-stroke=""
        />
        <path
          d="M.902 0C.681 .089 .542 .204 .555 .336C.568 .474 .772 .616 .781 .749C.789 .855 .637 .946 .425 1"
          className={styles["outerStroke"]}
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          data-faq-stroke=""
        />
      </svg>

      <svg
        className={styles["horizontalCurves"]}
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={`${horizontal}V.972C.184 .847 .281 .79 .47 .927C.655 1.056 .819 .99 1 .914Z`}
          fill="url(#faq-ivory-ribbon)"
        />
        <path
          d={`${horizontal}V.888C.173 .765 .308 .684 .48 .825C.665 .97 .807 .98 1 .816Z`}
          fill="url(#faq-gold-ribbon)"
        />
        <path
          d={horizontal}
          className={styles["innerStroke"]}
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          data-faq-stroke=""
        />
        <path
          d="M1 .816C.807 .98 .665 .97 .48 .825C.308 .684 .173 .765 0 .888"
          className={styles["outerStroke"]}
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          data-faq-stroke=""
        />
      </svg>
    </div>
  );
}

function Blueprint() {
  return (
    <svg
      className={styles["blueprint"]}
      viewBox="0 0 640 320"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1" opacity=".27">
        <path d="M99 292 240 229l175 63M168 274v-75l172-94 185 99v92M340 105v190M195 231l145-78 185 99m-330-40 145-78 185 99M204 210v88m22-101v100m25-115v114m25-126v125m25-138v137m28-154v154m29-146v146m27-135v134m29-119v119m28-104v104m27-89v89" />
        <path d="M346 118V62L545 5l95 53m-95-53v274m-163-66V92l163-59 95 53M421 234V114l124-54 95 53m-137-86v217m-45-203v203m-44-190v173m-65 25 196-97 95 49m-171 34 76-37 95 48M8 305H640" />
      </g>
      <path
        d="M222 319C382 317 541 292 643 198"
        className={styles["sweep"]}
        pathLength="1"
        vectorEffect="non-scaling-stroke"
        data-faq-stroke=""
      />
    </svg>
  );
}

export function HomepageFaq() {
  return (
    <section id="faq" aria-labelledby="homepage-faq-heading" className={styles["section"]}>
      <CurvedArtwork />
      <Blueprint />
      <div className={styles["layout"]}>
        <div className={styles["content"]}>
          <div className={styles["heading"]}>
            <p className={styles["label"]} data-home-reveal="0">
              FAQs
            </p>
            <h2 id="homepage-faq-heading" data-home-reveal="1">
              Frequently Asked <span>Questions</span>
            </h2>
            <p className={styles["intro"]} data-section-copy data-home-reveal="2">
              Find quick answers to common questions about our construction and interior design
              services.
            </p>
          </div>
          <HomeFaq />
        </div>
      </div>
      <HomeArchitectureMotion />
    </section>
  );
}
