"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./image-shine.module.css";

const hoverQuery =
  "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

// Render inside an existing, positioned image surface. The overlay never handles clicks.
export function ImageShine({
  label,
  trackAncestor = false,
  cursorOnly = false,
}: {
  label?: string;
  trackAncestor?: boolean;
  cursorOnly?: boolean;
}) {
  const overlay = useRef<HTMLSpanElement>(null);
  const sweep = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const layer = overlay.current;
    const glint = sweep.current;
    const surface = layer?.parentElement;
    if (!layer || !surface) return;
    const trigger = trackAncestor ? surface.closest<HTMLElement>("[data-shine-trigger]") : surface;
    if (!trigger) return;
    surface.setAttribute("data-shine-surface", "");

    const media = window.matchMedia(hoverQuery);
    let animation: Animation | undefined;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const updatePosition = () => {
      frame = 0;
      const { left, top } = layer.getBoundingClientRect();
      layer.style.setProperty("--shine-x", pointerX - left + "px");
      layer.style.setProperty("--shine-y", pointerY - top + "px");
    };

    const enter = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        !media.matches ||
        surface.hasAttribute("data-shine-active")
      ) {
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      updatePosition();
      surface.setAttribute("data-shine-active", "");

      if (glint) {
        animation?.cancel();
        animation = glint.animate(
          [{ transform: "translateX(-105%)" }, { transform: "translateX(105%)" }],
          { duration: 1000, easing: "cubic-bezier(.2, .65, .4, 1)" },
        );
      }
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !media.matches) return;
      if (trackAncestor) {
        const bounds = layer.getBoundingClientRect();
        const nestedSurface =
          event.target instanceof Element && event.target.closest("[data-shine-surface]");
        if (
          (nestedSurface && nestedSurface !== surface) ||
          event.clientX < bounds.left ||
          event.clientX >= bounds.right ||
          event.clientY < bounds.top ||
          event.clientY >= bounds.bottom
        ) {
          hide();
          return;
        }
      }
      if (!surface.hasAttribute("data-shine-active")) {
        // A pointer can already be over an image when the page hydrates.
        enter(event);
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(updatePosition);
    };

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      surface.removeAttribute("data-shine-active");
    };

    const reset = () => {
      hide();
      animation?.cancel();
    };

    trigger.addEventListener("pointerenter", move);
    trigger.addEventListener("pointermove", move, { passive: true });
    trigger.addEventListener("pointerleave", hide);
    trigger.addEventListener("pointercancel", hide);
    media.addEventListener("change", reset);

    return () => {
      reset();
      surface.removeAttribute("data-shine-surface");
      trigger.removeEventListener("pointerenter", move);
      trigger.removeEventListener("pointermove", move);
      trigger.removeEventListener("pointerleave", hide);
      trigger.removeEventListener("pointercancel", hide);
      media.removeEventListener("change", reset);
    };
  }, [trackAncestor, cursorOnly]);

  return (
    <span ref={overlay} className={styles["shine"]} data-image-shine aria-hidden="true">
      {!cursorOnly && <span ref={sweep} className={styles["glint"]} />}
      <span className={styles["highlight"]} />
      {label && (
        <span className={styles["label"]}>
          {label} <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      )}
    </span>
  );
}

export function ImageShineFrame({
  children,
  className = "relative block",
  trackAncestor = false,
  cursorOnly = false,
}: {
  children: ReactNode;
  className?: string;
  trackAncestor?: boolean;
  cursorOnly?: boolean;
}) {
  return (
    <span className={cn("isolate", className)}>
      {children}
      <ImageShine trackAncestor={trackAncestor} cursorOnly={cursorOnly} />
    </span>
  );
}
