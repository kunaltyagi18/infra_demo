"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { SiteLogo } from "@/components/site-logo";
import { nav } from "@/lib/site-navigation";

export function Header({ sticky = false }: { sticky?: boolean }) {
  const pathname = usePathname()?.replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className={`resort-header inset-x-0 top-0 z-50 border-b text-primary-foreground ${sticky ? "sticky" : "fixed"}`}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div
        className={`mx-auto flex items-center justify-between px-4 py-0.5 md:px-6 ${sticky ? "max-w-[82rem]" : "max-w-6xl"}`}
      >
        <SiteLogo />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 min-[1100px]:flex min-[1280px]:gap-[30px] min-[1536px]:gap-8"
        >
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={pathname === href.split("#")[0] ? "page" : undefined}
              className="border-b-2 border-transparent px-2 py-2 text-xs font-bold tracking-wide whitespace-nowrap uppercase transition-colors hover:text-accent aria-[current=page]:border-accent aria-[current=page]:text-accent"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="/contact#enquiry"
          className="hidden min-h-11 shrink-0 items-center gap-2 rounded-md border border-accent/70 px-4 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground min-[1100px]:inline-flex"
        >
          Request a Quote <ArrowRight size={16} />
        </a>
        <button
          ref={menuToggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center min-[1100px]:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-secondary/15 bg-deep px-4 py-3 text-primary-foreground min-[1100px]:hidden"
      >
        {nav.map(([label, href]) => (
          <a
            key={href}
            href={href}
            aria-current={pathname === href.split("#")[0] ? "page" : undefined}
            onClick={() => setOpen(false)}
            className="block border-b border-secondary/15 px-2 py-3 text-sm font-medium aria-[current=page]:bg-accent/15 aria-[current=page]:text-accent-contrast"
          >
            {label}
          </a>
        ))}
        <a
          href="/contact#enquiry"
          onClick={() => setOpen(false)}
          className="mt-4 block rounded-full bg-accent px-5 py-2.5 text-center text-sm font-semibold text-accent-foreground"
        >
          Request a Quote
        </a>
      </nav>
    </header>
  );
}
