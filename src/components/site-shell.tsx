import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  address,
  brand,
  call,
  description,
  directions,
  email,
  hours,
  media,
  phone,
} from "@/lib/client-content";
import { nav } from "@/lib/site-navigation";
import { Header } from "@/components/site-header";
import { SiteImage } from "@/components/site-image";
import { ImageShine, ImageShineFrame } from "@/components/image-shine";
import { SiteLogo } from "@/components/site-logo";
import { SiteMotion } from "@/components/site-motion";

const socials = [
  [Facebook, "Facebook", "https://www.facebook.com/share/19W4VVfUuw/?mibextid=wwXIfr"],
  [Linkedin, "LinkedIn", "https://www.linkedin.com/company/s-s-iinfra/"],
  [
    Instagram,
    "Instagram",
    "https://www.instagram.com/s.s.infra/profilecard/?igsh=anNsOWc2NWpucG8y",
  ],
] as const;

export function ContactDetails({ enquiryHref }: { enquiryHref?: string } = {}) {
  return (
    <section
      id="contact"
      className={`mx-auto scroll-mt-24 px-4 pb-12 md:px-6 md:pb-16 ${enquiryHref ? "max-w-[82rem]" : "max-w-6xl"}`}
    >
      <div className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
        <div className="relative min-h-48">
          <SiteImage
            data-scroll-image
            src={media("work-visuals/contact-entrance.webp")}
            alt=""
            sizes="(min-width: 768px) 560px, 100vw"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-deep/70" />
          <ImageShine />
          <div className="relative z-10 p-6 text-primary-foreground md:p-8">
            <span className="eyebrow">Talk to Our Team</span>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Discuss Your Project</h2>
            <p data-section-copy className="mt-3 max-w-sm">
              Speak with us about construction and interior design for your space.
            </p>
            {enquiryHref && (
              <a href={enquiryHref} className="resort-action mt-5 bg-accent text-accent-foreground">
                Request a Quote <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="p-5 md:p-8">
          <h3 data-card-heading>{brand}</h3>
          <p data-section-copy className="mt-2 text-sm text-muted-foreground">
            {address}
          </p>
          <p data-section-copy className="mt-2 text-sm text-muted-foreground">
            {hours}
          </p>
          <a
            href={"mailto:" + email}
            className="mt-2 inline-block text-sm underline [overflow-wrap:anywhere]"
          >
            {email}
          </a>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={call}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Phone size={16} /> {phone}
            </a>
          </div>
          <a
            href={directions}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold underline"
          >
            Get Directions <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="resort-footer border-t border-accent/30 bg-deep text-primary-foreground">
      <div className="mx-auto max-w-[82rem] px-4 pt-8 md:px-6 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-secondary/15 bg-background/5 p-5 md:p-7">
          <div>
            <p
              data-footer-reveal
              className="text-xs font-semibold tracking-[0.16em] text-accent-contrast uppercase"
            >
              S S INFRA · Faridabad
            </p>
            <h2 data-footer-reveal className="mt-2 text-2xl font-semibold md:text-3xl">
              Planning a Construction or Interiors Project?
            </h2>
            <p data-footer-reveal className="mt-2 text-sm text-primary-foreground/75">
              Share your requirements with our construction and interior design team.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              data-footer-reveal
              href="/contact#enquiry"
              className="resort-action bg-accent text-accent-foreground"
            >
              Request a Quote <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              data-footer-reveal
              href={call}
              className="resort-action border border-secondary/35 text-primary-foreground"
            >
              <Phone size={16} aria-hidden="true" /> Call Us
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-[82rem] gap-8 px-4 py-10 sm:grid-cols-2 md:px-6 md:py-12 lg:grid-cols-[1.2fr_0.75fr_0.9fr_1.15fr]">
        <div data-footer-reveal>
          <SiteLogo footer />
          <p className="mt-4 text-sm text-primary-foreground/75">{description}</p>
          <a
            href="/contact#enquiry"
            className="resort-action mt-4 border border-secondary/35 text-primary-foreground"
          >
            Enquire for Details <ArrowRight size={16} aria-hidden="true" />
          </a>
          <div className="mt-4 flex gap-4">
            {socials.map(([Icon, label, href]) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="py-1 transition-colors hover:text-accent-contrast"
              >
                <Icon size={19} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <nav data-footer-reveal aria-label="Footer navigation">
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent-contrast">
            Explore S S INFRA
          </h2>
          <ul className="space-y-1 text-sm text-primary-foreground/80">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="inline-block py-1.5 hover:text-accent-contrast">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav data-footer-reveal aria-label="Project resources">
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent-contrast">
            Project Resources
          </h2>
          <ul className="space-y-1 text-sm text-primary-foreground/80">
            {[
              ["Construction Services", "/services#construction-services"],
              ["Interior Design", "/services#interior-design"],
              ["Project Comparison", "/projects#project-comparison"],
              ["Our Clients", "/projects#clients"],
              ["Meet the Team", "/about#leadership"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="inline-block py-1.5 hover:text-accent-contrast">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div data-footer-reveal>
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent-contrast">Contact Us</h2>
          <address className="space-y-3 text-sm text-primary-foreground/75 not-italic">
            <a
              href={directions}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2 hover:text-accent-contrast"
            >
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              {address}
            </a>
            <a href={call} className="flex items-center gap-2 hover:text-accent-contrast">
              <Phone size={16} className="shrink-0 text-accent" aria-hidden="true" />
              {phone}
            </a>
            <a
              href={"mailto:" + email}
              className="flex items-start gap-2 hover:text-accent-contrast"
            >
              <Mail size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span className="[overflow-wrap:anywhere]">{email}</span>
            </a>
          </address>
          <a
            href={directions}
            target="_blank"
            rel="noreferrer"
            className="resort-action mt-4 border border-secondary/35 text-primary-foreground"
          >
            Find Faridabad on Maps <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="overflow-clip border-t border-primary-foreground/15">
        <div
          data-footer-reveal
          className="mx-auto flex max-w-[82rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4 text-xs text-primary-foreground/70 md:px-6"
        >
          <p>
            © {new Date().getFullYear()} {brand}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 py-1 hover:text-accent-contrast"
          >
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children, sticky = false }: { children: ReactNode; sticky?: boolean }) {
  return (
    <SiteMotion header={<Header sticky={sticky} />} footer={<Footer />}>
      {children}
    </SiteMotion>
  );
}

export function SitePage({
  title,
  image,
  intro,
  children,
}: {
  title: string;
  image: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <SiteFrame>
      <section
        data-shine-trigger
        className="resort-hero resort-page-hero relative isolate overflow-hidden bg-deep px-4 pt-28 pb-12 text-primary-foreground md:px-6 md:pt-36 md:pb-20"
      >
        <ImageShineFrame trackAncestor cursorOnly className="absolute inset-0 -z-20 block">
          <SiteImage
            src={image}
            alt=""
            sizes="100vw"
            preload
            className="resort-hero-image absolute inset-0 h-full w-full object-cover object-center"
          />
        </ImageShineFrame>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep via-deep/90 to-deep/70 md:via-deep/85 md:to-deep/40" />
        <div className="resort-hero-copy mx-auto max-w-[80rem]">
          <p className="text-xs font-semibold tracking-wider text-accent-contrast uppercase">
            {brand} · Faridabad
          </p>
          <h1 className="mt-2 text-4xl font-semibold md:text-5xl">{title}</h1>
          <p
            data-section-copy
            className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/90 md:text-base"
          >
            {intro}
          </p>
        </div>
      </section>
      {children}
    </SiteFrame>
  );
}
