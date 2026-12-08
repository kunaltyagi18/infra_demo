"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { SiteLogo } from "@/components/site-logo";
import { ConsultationLink } from "@/components/consultation-dialog";
import { nav } from "@/lib/site-navigation";

export function Header({ sticky = false }: { sticky?: boolean }) {
  const pathname = usePathname()?.replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const mobileNavigation = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const toggle = menuToggle.current;
    const resizeObserver = new ResizeObserver(() => {
      if (toggle?.offsetWidth === 0) setOpen(false);
    });
    if (toggle) resizeObserver.observe(toggle);
    const closeOnOutsidePress = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !menuToggle.current?.contains(target) &&
        !mobileNavigation.current?.contains(target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      resizeObserver.disconnect();
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [open]);

  return (
    <header
      className={`resort-header @container/header inset-x-0 top-0 z-50 border-b text-primary ${sticky ? "sticky" : "fixed"}`}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuToggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <div
        className={`mx-auto flex items-center justify-between px-4 py-px md:px-6 ${sticky ? "max-w-[82rem]" : "max-w-6xl"}`}
      >
        <SiteLogo />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 @min-[1100px]/header:flex @min-[1280px]/header:gap-[30px] @min-[1536px]/header:gap-8"
        >
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={pathname === href.split("#")[0] ? "page" : undefined}
              className="border-b-2 border-transparent px-2 py-2 text-xs font-bold tracking-wide whitespace-nowrap uppercase transition-colors hover:text-accent-ink aria-[current=page]:border-accent aria-[current=page]:text-accent-ink"
            >
              {label}
            </a>
          ))}
        </nav>
        <ConsultationLink className="hidden min-h-11 shrink-0 items-center gap-2 rounded-md border border-accent/70 px-4 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent hover:text-accent-foreground @min-[1100px]/header:inline-flex">
          Request a Quote <ArrowRight size={16} />
        </ConsultationLink>
        <button
          type="button"
          id="site-mobile-menu-toggle"
          ref={menuToggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((current) => !current)}
          className="grid size-11 place-items-center @min-[1100px]/header:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="mobile-nav"
        ref={mobileNavigation}
        aria-label="Mobile navigation"
        hidden={!open}
        className="absolute top-[calc(100%-1px)] right-[clamp(1rem,calc(5.8*var(--site-vw)),2rem)] max-h-[calc(100*var(--site-dvh)-var(--site-header-height)-0.5rem)] w-[clamp(13rem,calc(58*var(--site-vw)),19rem)] max-w-[calc(100%-2rem)] origin-top-right overflow-y-auto overscroll-contain rounded-md border border-border bg-card p-2 text-primary shadow-lg motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-1 motion-safe:duration-150 @min-[1100px]/header:hidden"
      >
        {nav.map(([label, href]) => (
          <a
            key={href}
            href={href}
            aria-current={pathname === href.split("#")[0] ? "page" : undefined}
            onClick={() => setOpen(false)}
            className="flex min-h-11 items-center rounded-sm px-3 py-2.5 text-sm font-semibold uppercase transition-colors hover:bg-secondary hover:text-accent-ink aria-[current=page]:bg-secondary aria-[current=page]:text-accent-ink"
          >
            {label}
          </a>
        ))}
        <ConsultationLink
          focusFallback="site-mobile-menu-toggle"
          onClick={() => setOpen(false)}
          className="mt-2 flex min-h-11 items-center justify-center rounded-sm bg-accent px-3 py-2.5 text-center text-sm font-bold text-accent-foreground uppercase transition-colors hover:bg-accent/85"
        >
          Request a Quote
        </ConsultationLink>
      </nav>
    </header>
  );
}
