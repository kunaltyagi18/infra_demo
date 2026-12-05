"use client";

import { useState } from "react";
import { Armchair, CalendarDays, Home, MapPin } from "lucide-react";

export function ProjectHighlights() {
  const highlights = [
    [CalendarDays, "Since 2014", "S S INFRA"],
    [Home, "Construction", "Four sectors"],
    [Armchair, "Interiors", "Three specialities"],
    [MapPin, "Faridabad", "Haryana"],
  ] as const;

  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Company at a glance" className="project-highlights">
      <div className="project-highlights-window" data-paused={paused} data-scroll-card>
        <div className="project-highlights-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="project-highlights-list"
              aria-hidden={copy === 1 || undefined}
            >
              {highlights.map(([Icon, label, detail]) => (
                <li key={label} className="project-highlight">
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
        data-scroll-card
        type="button"
        className="project-highlights-toggle"
        onClick={() => setPaused((current) => !current)}
        aria-label={paused ? "Play project highlights" : "Pause project highlights"}
      >
        {paused ? "Resume" : "Pause"}
      </button>
    </section>
  );
}
