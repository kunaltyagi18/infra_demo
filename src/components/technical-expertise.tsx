import { Layers3, Ruler, ShieldCheck } from "lucide-react";
import { ImageShine } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { media } from "@/lib/client-content";
import styles from "./technical-expertise.module.css";

const expertise = [
  {
    icon: ShieldCheck,
    title: "Structural integrity and safety",
    description: [
      "Safety and functionality guide construction for schools,",
      "hospitals and other institutional spaces.",
    ],
  },
  {
    icon: Layers3,
    title: "Durable materials and efficient systems",
    description: [
      "Industrial work focuses on durable facilities that support",
      "day-to-day operations, with energy-efficient systems where appropriate.",
    ],
  },
  {
    icon: Ruler,
    title: "Practical, detailed interiors",
    description: [
      "Layouts, lighting, storage and finishes are chosen to suit",
      "the purpose of each space.",
    ],
  },
];

const frame =
  "M130 44 621 22C650 21 676 43 675 73Q675 85 671 101L587 495C582 523 563 540 537 540L56 506C24 504 8 483 12 451L81 96C86 65 103 47 130 44Z";

function ConstructionArtwork() {
  return (
    <figure className={styles["artwork"]} data-technical-reveal="2">
      <svg className={styles["artworkLayer"]} viewBox="0 0 680 550" aria-hidden="true">
        <defs>
          <clipPath id="technical-photo-frame" clipPathUnits="objectBoundingBox">
            <path d={frame} transform="scale(0.001470588235 0.001818181818)" />
          </clipPath>
          <linearGradient id="technical-backplate" x2="0.85" y2="1">
            <stop stopColor="#103954" />
            <stop offset="0.42" stopColor="var(--midnight-navy)" />
          </linearGradient>
        </defs>
        <path
          d="M18 365 57 51C61 23 84-1 112 2L570 45Q606 50 603 84L536 468Q530 504 490 503L70 475Q13 472 18 365Z"
          fill="url(#technical-backplate)"
        />
      </svg>
      <div className={styles["photoShadow"]}>
        <div className={styles["photos"]}>
          <SiteImage
            src={media("archive/site-technical.webp")}
            alt="Construction worker overlooking a site at dusk"
            sizes="(min-width: 1774px) 887px, (min-width: 1024px) 50vw, (min-width: 736px) 680px, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[12%_center]"
          />
          <div className={styles["detailPhoto"]}>
            <SiteImage
              src={media("about.jpg")}
              alt="Hard hat and rolled plans at a construction site"
              sizes="(min-width: 1774px) 405px, (min-width: 1024px) 23vw, (min-width: 736px) 310px, 46vw"
              className="absolute inset-0 h-full w-full object-cover object-[center_67%]"
            />
          </div>
          <svg className={styles["artworkLayer"]} viewBox="0 0 680 550" aria-hidden="true">
            <path d="M310 523 615 363" fill="none" stroke="var(--background)" strokeWidth="4" />
          </svg>
          <ImageShine />
        </div>
        <svg
          className={styles["artworkLayer"]}
          viewBox="0 0 680 550"
          fill="none"
          aria-hidden="true"
        >
          <path d={frame} stroke="var(--background)" strokeWidth="8" />
          <path d={frame} stroke="var(--copper)" strokeWidth="1.7" />
        </svg>
      </div>
    </figure>
  );
}

function TechnicalDecoration() {
  return (
    <>
      <svg className={styles["waves"]} viewBox="0 0 510 132" fill="none" aria-hidden="true">
        {Array.from({ length: 15 }, (_, index) => (
          <path
            key={index}
            d={`M-12 ${3 + 8 * index}C158 ${84 + 2 * index} 186 ${127 + 3 * index} 318 ${91 + 4 * index}S464 ${70 + 5 * index} 525 ${122 + 6 * index}`}
            stroke="currentColor"
            strokeWidth="1.15"
          />
        ))}
      </svg>
      <svg className={styles["outlines"]} viewBox="0 0 366 180" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.1">
          <path d="M5 172 134 116 223 161M43 156v-23l87-36 91 42v31M130 97v83M60 151v-10l70-29 75 35v28M80 143v37m23-46v46m63-52v52m19-43v43" />
          <path d="M158 110V88l126-51 82 60m-150-31V48l84-36 66 44M282 39v141m18-168v164M170 115V97l112-45 84 62m-141 23V73m26 67V62m17 79V55m52 119V67m18 111V82m15 93V93" />
          <path
            d="m225 53 63-27 78 54m-81-6 81 56m-81-39 81 55m-81-38 81 55m-175-57 89-35m-85 54 85-36m-59 45 59-25"
            opacity="0.66"
          />
        </g>
      </svg>
    </>
  );
}

export function TechnicalExpertise() {
  return (
    <section
      id="technical-expertise"
      aria-labelledby="technical-expertise-heading"
      className={`${styles["section"]} relative isolate scroll-mt-20 overflow-hidden bg-background text-primary`}
    >
      <div className={styles["canvas"]}>
        <TechnicalDecoration />
        <div className={styles["layout"]}>
          <div className={styles["heading"]}>
            <p className={styles["kicker"]} data-technical-reveal="0">
              Our Capabilities
            </p>
            <h2
              id="technical-expertise-heading"
              className={styles["title"]}
              data-technical-reveal="1"
            >
              Technical Expertise &amp;{" "}
              <span className={styles["titleLine"]}>
                Quality <span className={styles["highlight"]}>Standards</span>
              </span>
            </h2>
          </div>
          <ConstructionArtwork />
          <dl className={styles["standards"]}>
            {expertise.map(({ icon: Icon, title, description }, index) => (
              <div className={styles["standard"]} data-technical-reveal={index + 3} key={title}>
                <div className={styles["iconBox"]} aria-hidden="true">
                  <Icon strokeWidth={1.8} />
                </div>
                <dt>{title}</dt>
                <dd data-section-copy>
                  {description[0]} <br className={styles["copyBreak"]} />
                  {description[1]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
