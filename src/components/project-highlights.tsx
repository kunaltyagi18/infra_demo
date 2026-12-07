"use client";

import { useState } from "react";
import { Armchair, CalendarDays, Home, MapPin } from "lucide-react";
import styles from "./project-highlights.module.css";

const highlights = [
  [CalendarDays, "Since 2014", "S S INFRA"],
  [Home, "Construction", "Four sectors"],
  [Armchair, "Interiors", "Three specialities"],
  [MapPin, "Faridabad", "Haryana"],
] as const;

export function ProjectHighlights() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Company at a glance" className={styles["section"]}>
      <div className={styles["window"]} data-paused={paused}>
        <div className={styles["track"]}>
          {[0, 1].map((copy) => (
            <ul key={copy} className={styles["list"]} aria-hidden={copy === 1 || undefined}>
              {highlights.map(([Icon, label, detail]) => (
                <li key={label} className={styles["item"]}>
                  <Icon size={18} aria-hidden="true" />
                  <span>
                    <strong>{label}</strong>
                    <span>{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles["toggle"]}
        onClick={() => setPaused((current) => !current)}
        aria-label={paused ? "Resume project highlights" : "Pause project highlights"}
      >
        {paused ? "Resume" : "Pause"}
      </button>
    </section>
  );
}
