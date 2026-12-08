"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Armchair, ArrowRight, Factory, House, Landmark } from "lucide-react";
import { Photo } from "@/components/project-photo";
import { services } from "@/lib/client-content";
import styles from "./home-project-gallery.module.css";

const highlights = [
  {
    name: services[0].name,
    shortName: "Residential",
    file: "work-visuals/comparison-residential-villa.webp",
    Icon: House,
  },
  {
    name: services[2].name,
    shortName: "Institutional",
    file: "project-institutional.jpg",
    Icon: Landmark,
  },
  {
    name: services[3].name,
    shortName: "Industrial",
    file: "project-industrial.jpg",
    Icon: Factory,
  },
  {
    name: services[4].name,
    shortName: "Office Interiors",
    file: "project-office.jpg",
    Icon: Armchair,
  },
] as const;

export function HomeProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const showcase = useRef<HTMLDivElement>(null);
  const cursorDot = useRef<HTMLSpanElement>(null);
  const hoveredIndex = useRef<number | null>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  function selectCategory(index: number) {
    window.clearTimeout(hoverTimer.current);
    setActiveIndex(index);
    window.requestAnimationFrame(() => {
      showcase.current
        ?.querySelector<HTMLButtonElement>("[data-active-project-photo] button")
        ?.focus({ preventScroll: true });
    });
  }

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
    const stage = event.currentTarget;
    if (!stage.contains(event.target)) return;

    const dot = cursorDot.current;
    if (dot) {
      const { left, top } = stage.getBoundingClientRect();
      dot.style.transform = `translate3d(${event.clientX - left}px, ${event.clientY - top}px, 0)`;
      dot.dataset["visible"] = "";
    }

    const panel = event.target.closest<HTMLElement>("[data-project-index]");
    const index = panel ? Number(panel.dataset["projectIndex"]) : null;
    if (hoveredIndex.current === index) return;
    hoveredIndex.current = index;
    window.clearTimeout(hoverTimer.current);

    if (index !== null && index !== activeIndex && !stage.querySelector(":focus-visible")) {
      hoverTimer.current = window.setTimeout(() => setActiveIndex(index), 140);
    }
  }

  function clearPointer() {
    window.clearTimeout(hoverTimer.current);
    hoveredIndex.current = null;
    cursorDot.current?.removeAttribute("data-visible");
  }

  function selectByArrow(event: KeyboardEvent<HTMLElement>, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (!(event.target instanceof Node) || !event.currentTarget.contains(event.target)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    selectCategory((index + direction + highlights.length) % highlights.length);
  }

  return (
    <div
      ref={showcase}
      role="group"
      className={styles["showcase"]}
      aria-label="Browse project categories"
      onPointerMove={trackPointer}
      onPointerLeave={clearPointer}
      onPointerCancel={clearPointer}
    >
      {highlights.map(({ file, name, shortName, Icon }, index) => {
        const active = index === activeIndex;
        return (
          <div
            key={file}
            data-project-index={index}
            className={`${styles["panel"]} ${active ? styles["activePanel"] : ""}`}
            aria-current={active ? "true" : undefined}
            onKeyDown={(event) => selectByArrow(event, index)}
          >
            <div
              data-active-project-photo={active ? "" : undefined}
              className={styles["activeMedia"]}
              aria-hidden={!active}
              inert={!active}
              onClickCapture={(event) => {
                // A tab can expand under the pointer just before a click.
                if (
                  event.detail > 0 &&
                  event.target instanceof Element &&
                  event.currentTarget.contains(event.target) &&
                  !event.target.closest("[data-enlarge-project]")
                ) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }}
            >
              <Photo
                file={file}
                caption={`${name} example`}
                tile={styles["activePhoto"]!}
                sizes="(min-width: 1440px) 640px, (min-width: 1100px) 45vw, 480px"
                overlay={
                  <span className={styles["activeCaption"]} aria-hidden="true">
                    <span className={styles["activeTitle"]}>
                      <Icon className={styles["kindIcon"]} strokeWidth={1.35} />
                      <span>
                        <span className={styles["activeEyebrow"]}>
                          0{index + 1} / 0{highlights.length} · PROJECT CATEGORY
                        </span>
                        <strong>{name}</strong>
                      </span>
                    </span>
                    <span data-enlarge-project className={styles["photoArrow"]}>
                      <ArrowRight aria-hidden="true" />
                    </span>
                  </span>
                }
              />
            </div>
            {!active && (
              <button
                type="button"
                className={styles["categoryTab"]}
                aria-label={`Show ${name} category`}
                onClick={() => selectCategory(index)}
              >
                <span className={styles["tabNumber"]}>0{index + 1}</span>
                <span className={styles["tabLabel"]}>{shortName}</span>
              </button>
            )}
          </div>
        );
      })}
      <span ref={cursorDot} className={styles["cursorDot"]} aria-hidden="true" />
    </div>
  );
}
