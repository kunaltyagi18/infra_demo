import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const images = "figure, [data-scroll-image]";
const cards = "article, dl > div, [data-scroll-card]";
const groups = images + ", " + cards + ", #enquiry form";
const copy = "h2, h3, h4, .eyebrow, p:not(.sr-only, [role]), .resort-action";
const targets = `.resort-content :is(${groups}, ${copy}), .resort-footer [data-footer-reveal]`;
const revealProperties = [
  "--reveal-opacity",
  "--reveal-x",
  "--reveal-y",
  "--reveal-scale",
  "--reveal-inset",
];

export function startSectionReveals(
  frame: HTMLElement,
  played: WeakSet<HTMLElement>,
  playedServiceCards: Set<string>,
) {
  gsap.registerPlugin(CustomEase);
  const featuredEase = CustomEase.create("", "0.22,1,0.36,1");
  const pending = new Set<HTMLElement>();
  const triggers = new Map<HTMLElement, ScrollTrigger>();
  const animating = new Map<HTMLElement, gsap.core.Tween>();
  let lastScrollY = window.scrollY;
  let refreshFrame = 0;

  function markPlayed(target: HTMLElement) {
    played.add(target);
    if (target.matches("#service-catalogue article[id]")) playedServiceCards.add(target.id);
    pending.delete(target);
  }

  function reset(target: HTMLElement) {
    delete target.dataset["scrollReveal"];
    for (const property of revealProperties) target.style.removeProperty(property);
    animating.delete(target);
  }

  function showImmediately(target: HTMLElement) {
    if (pending.has(target)) markPlayed(target);
    triggers.get(target)?.kill();
    triggers.delete(target);
    animating.get(target)?.kill();
    reset(target);
  }

  function playBatch(elements: Element[]) {
    const siblingCounts = new Map<HTMLElement | null, number>();
    const distance = window.matchMedia("(max-width: 639px)").matches ? 44 : 96;

    for (const element of elements) {
      if (!(element instanceof HTMLElement) || !pending.has(element)) continue;
      if (element.getBoundingClientRect().bottom <= 0 || element.contains(document.activeElement)) {
        showImmediately(element);
        continue;
      }

      markPlayed(element);
      triggers.delete(element);

      const parent = element.parentElement;
      const index = siblingCounts.get(parent) ?? 0;
      siblingCounts.set(parent, index + 1);
      const isImage = element.matches(images);
      const isGalleryImage = isImage && !!element.closest("#gallery");
      const isForm = element.matches("form");
      const isHeading = element.matches("h2, h3, h4");
      const isCard =
        !isImage &&
        !isForm &&
        (element.matches(cards) || element.hasAttribute("data-footer-reveal"));
      const isFeatured = element.matches("#residence article");
      let x = 0;
      let y = 0;
      let scale = isHeading ? 1 : 0.88;
      let opacity = isGalleryImage ? 0.4 : 0.05;
      let duration = 1;
      let ease: string | ((progress: number) => number) = "power3.out";
      let delay = 0.135 * index;

      if (
        (isImage && element.closest("#about, #enquiry")) ||
        element.matches("#company-details figure")
      ) {
        x = -distance;
        scale = 1;
      } else if (isForm || (isHeading && element.closest("#about, #company-details"))) {
        x = distance;
        scale = 1;
      } else if (isCard) {
        if (element.closest("#why-choose-us")) x = index % 2 === 0 ? -distance : distance;
        if (element.closest("#amenities")) y = distance;
        scale = element.closest("#gallery") ? 0.76 : 0.87;
        opacity = 0.08;
        duration = distance === 44 ? 0.85 : 1.15;
        ease = "power2.out";
      }

      if (isFeatured) {
        const position = parent ? Array.from(parent.children).indexOf(element) : index;
        x = position % 2 === 0 ? -72 : 72;
        scale = 0.86;
        opacity = 0.05;
        duration = 1;
        ease = featuredEase;
        delay = position * 0.13;
      }

      const technicalPosition = element.dataset["technicalReveal"];
      if (technicalPosition !== undefined) {
        y = distance === 44 ? 16 : 22;
        scale = 1;
        opacity = 0;
        duration = 0.64;
        ease = featuredEase;
        delay = Number(technicalPosition) * 0.065;
      }

      const aboutPosition = element.dataset["aboutReveal"];
      if (aboutPosition !== undefined) {
        x = 0;
        y = isImage ? 0 : distance === 44 ? 14 : 20;
        scale = 1;
        opacity = isImage ? 1 : 0;
        duration = isImage ? 0.9 : 0.65;
        ease = featuredEase;
        delay = Number(aboutPosition) * 0.06;
      }

      const homePosition = element.dataset["homeReveal"];
      if (homePosition !== undefined) {
        x = 0;
        y = isImage ? 0 : distance === 44 ? 14 : 20;
        scale = 1;
        opacity = isImage ? 1 : 0;
        duration = isImage ? 0.85 : 0.66;
        ease = featuredEase;
        delay = Number(homePosition) * 0.07;
      }
      const useSideMask = isImage && (aboutPosition !== undefined || homePosition !== undefined);

      element.dataset["scrollReveal"] = "entering";
      const tween = gsap.fromTo(
        element,
        {
          "--reveal-opacity": opacity,
          "--reveal-x": x + "px",
          "--reveal-y": y + "px",
          "--reveal-scale": scale,
          "--reveal-inset": useSideMask ? "100%" : isGalleryImage ? "75%" : "0%",
        },
        {
          "--reveal-opacity": 1,
          "--reveal-x": "0px",
          "--reveal-y": "0px",
          "--reveal-scale": 1,
          "--reveal-inset": "0%",
          duration,
          delay,
          ease,
          immediateRender: false,
          onComplete: () => reset(element),
        },
      );
      animating.set(element, tween);
    }
  }

  function observeTargets() {
    for (const target of pending) {
      if (frame.contains(target)) continue;
      triggers.get(target)?.kill();
      triggers.delete(target);
      pending.delete(target);
      reset(target);
    }
    for (const target of animating.keys()) {
      if (!frame.contains(target)) showImmediately(target);
    }

    const additions: HTMLElement[] = [];
    for (const target of frame.querySelectorAll<HTMLElement>(targets)) {
      if (
        played.has(target) ||
        pending.has(target) ||
        target.parentElement?.closest(groups) ||
        target.closest(".resort-hero, [aria-hidden='true']") ||
        !target.getClientRects().length ||
        (target.matches("#service-catalogue article[id]") && playedServiceCards.has(target.id))
      ) {
        continue;
      }

      // Keep anything already on screen visible while reloading, hydrating or filtering.
      const bounds = target.getBoundingClientRect();
      if (bounds.top < window.innerHeight || target.contains(document.activeElement)) {
        markPlayed(target);
        continue;
      }

      additions.push(target);
      pending.add(target);
      target.dataset["scrollReveal"] = "pending";
    }

    const queued = ScrollTrigger.batch(additions, {
      start: (self) => {
        const target = self.trigger;
        if (!target?.matches("#residence article")) return "clamp(top 88%)";
        const offset = window.innerHeight - target.getBoundingClientRect().height * 0.18;
        return `clamp(top ${Math.round(offset)}px)`;
      },
      once: true,
      interval: 0.06,
      batchMax: 6,
      onEnter: playBatch,
    });
    for (const trigger of queued) {
      if (trigger.trigger instanceof HTMLElement) triggers.set(trigger.trigger, trigger);
    }
    if (queued.length && !refreshFrame) {
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0;
        ScrollTrigger.refresh();
      });
    }
    showAnchor(location.hash);
  }

  function showAnchor(hash: string) {
    if (!hash) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const anchor = document.getElementById(id);
    if (!anchor || !frame.contains(anchor)) return;

    const anchorTop = anchor.getBoundingClientRect().top;
    const scrollMargin = parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0;
    const viewBottom = anchorTop + window.innerHeight - scrollMargin;
    for (const target of [...pending, ...animating.keys()]) {
      if (
        target.contains(anchor) ||
        (anchor.contains(target) && target.getBoundingClientRect().top < viewBottom)
      ) {
        showImmediately(target);
      }
    }
  }

  function onAnchorClick(event: MouseEvent) {
    if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link =
      event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (
      link?.hash &&
      (!link.target || link.target === "_self") &&
      link.origin === location.origin &&
      link.pathname === location.pathname &&
      link.search === location.search
    ) {
      showAnchor(link.hash);
    }
  }

  function onHashChange() {
    showAnchor(location.hash);
  }

  function onScroll() {
    const distance = Math.abs(window.scrollY - lastScrollY);
    lastScrollY = window.scrollY;
    if (distance < window.innerHeight * 0.65) return;

    // Skip stale entrances on a jump so on-screen content remains readable.
    for (const target of [...pending, ...animating.keys()]) {
      if (target.getBoundingClientRect().top < window.innerHeight) showImmediately(target);
    }
  }

  function onFocus(event: FocusEvent) {
    let target = event.target instanceof HTMLElement ? event.target : null;
    while (target && target !== frame) {
      if (pending.has(target) || animating.has(target)) showImmediately(target);
      target = target.parentElement;
    }
  }

  observeTargets();
  const mutations = new MutationObserver(observeTargets);
  for (const list of frame.querySelectorAll("#service-catalogue, [data-gallery-entries]")) {
    mutations.observe(list, { childList: true, subtree: true });
  }
  frame.addEventListener("focusin", onFocus);
  frame.addEventListener("click", onAnchorClick, true);
  window.addEventListener("hashchange", onHashChange);
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    mutations.disconnect();
    cancelAnimationFrame(refreshFrame);
    frame.removeEventListener("focusin", onFocus);
    frame.removeEventListener("click", onAnchorClick, true);
    window.removeEventListener("hashchange", onHashChange);
    window.removeEventListener("scroll", onScroll);
    triggers.forEach((trigger) => trigger.kill());
    pending.forEach(reset);
    pending.clear();
    for (const [target, tween] of animating) {
      tween.kill();
      reset(target);
    }
  };
}
