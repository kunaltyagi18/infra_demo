import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Clock3,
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
  whatsapp,
} from "@/lib/client-content";
import { nav } from "@/lib/site-navigation";
import { Header } from "@/components/site-header";
import { SiteImage } from "@/components/site-image";
import { ImageShineFrame } from "@/components/image-shine";
import { SiteLogo } from "@/components/site-logo";
import { SiteMotion } from "@/components/site-motion";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { ConsultationLink } from "@/components/consultation-dialog";

const socials = [
  [Facebook, "Facebook", "https://www.facebook.com/ssiinfra"],
  [Linkedin, "LinkedIn", "https://www.linkedin.com/company/s-s-iinfra/"],
  [Instagram, "Instagram", "https://www.instagram.com/s.s.infra/"],
  [WhatsAppIcon, "WhatsApp", whatsapp],
] as const;

export function ContactDetails({ enquiryHref }: { enquiryHref?: string } = {}) {
  return (
    <section
      id="contact"
      className={`mx-auto scroll-mt-24 px-4 pb-12 md:px-6 md:pb-16 ${enquiryHref ? "max-w-[82rem]" : "max-w-6xl"}`}
    >
      <div className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
        <div className="bg-secondary/55">
          <ImageShineFrame className="relative block overflow-hidden">
            <SiteImage
              data-scroll-image
              src={media("work-visuals/contact-entrance.webp")}
              alt="Daylight exterior of a modern building entrance"
              sizes="(min-width: 768px) 560px, 100vw"
              loading="lazy"
              className="aspect-[4/1] w-full object-cover object-center"
            />
          </ImageShineFrame>
          <div className="p-6 md:px-8 md:py-6">
            <span className="eyebrow">Talk to Our Team</span>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Discuss Your Project</h2>
            <p data-section-copy className="mt-3 max-w-sm">
              Speak with us about construction and interiors for your space.
            </p>
            {enquiryHref && (
              <ConsultationLink
                href={enquiryHref}
                className="resort-action mt-5 bg-accent text-accent-foreground"
              >
                Request a Quote <ArrowRight size={16} aria-hidden="true" />
              </ConsultationLink>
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
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground"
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

export function Footer({ showQuote = true }: { showQuote?: boolean }) {
  return (
    <footer className="resort-footer border-t border-accent/30 bg-secondary text-primary">
      {showQuote && (
        <div className="mx-auto max-w-[82rem] px-4 pt-7 md:px-6 md:pt-9">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-border bg-card p-5 md:p-7">
            <div>
              <p
                data-footer-reveal
                className="text-xs font-semibold tracking-[0.16em] text-accent-ink uppercase"
              >
                S S INFRA · Faridabad
              </p>
              <h2 data-footer-reveal className="mt-2 text-2xl font-semibold md:text-3xl">
                Planning a Construction or Interiors Project?
              </h2>
              <p data-footer-reveal className="mt-2 text-sm text-muted-foreground">
                Share your requirements with our construction and interiors team.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ConsultationLink
                data-footer-reveal
                className="resort-action bg-accent text-accent-foreground"
              >
                Request a Quote <ArrowRight size={16} aria-hidden="true" />
              </ConsultationLink>
              <a
                data-footer-reveal
                href={call}
                className="resort-action border border-border text-primary"
              >
                <Phone size={16} aria-hidden="true" /> Call Us
              </a>
            </div>
          </div>
        </div>
      )}
      <div className="mx-auto grid max-w-[82rem] gap-8 px-4 py-10 sm:grid-cols-2 md:px-6 md:py-12 lg:grid-cols-[1.2fr_0.75fr_0.9fr_1.15fr]">
        <div data-footer-reveal>
          <SiteLogo footer />
          <p className="mt-4 text-sm text-muted-foreground">{description}</p>
          <div className="mt-4 flex gap-4">
            {socials.map(([Icon, label, href]) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="py-1 transition-colors hover:text-accent-ink"
              >
                <Icon size={19} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <nav data-footer-reveal aria-label="Footer navigation">
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent-ink">
            Explore S S INFRA
          </h2>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="inline-block py-1.5 hover:text-accent-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav data-footer-reveal aria-label="Project resources">
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent-ink">
            Project Resources
          </h2>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {[
              ["Construction Services", "/services#construction-services"],
              ["Interiors", "/services#interior-design"],
              ["Project Comparison", "/projects#project-comparison"],
              ["Our Clients", "/projects#clients"],
              ["Meet the Team", "/about#leadership"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="inline-block py-1.5 hover:text-accent-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div data-footer-reveal>
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent-ink">Contact Us</h2>
          <address className="space-y-3 text-sm text-muted-foreground not-italic">
            <a
              href={directions}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2 hover:text-accent-ink"
            >
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
              {address}
            </a>
            <a href={call} className="flex items-center gap-2 hover:text-accent-ink">
              <Phone size={16} className="shrink-0 text-accent-ink" aria-hidden="true" />
              {phone}
            </a>
            <a href={"mailto:" + email} className="flex items-start gap-2 hover:text-accent-ink">
              <Mail size={16} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
              <span className="[overflow-wrap:anywhere]">{email}</span>
            </a>
            <p className="flex items-start gap-2">
              <Clock3 size={16} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
              {hours}
            </p>
          </address>
          <a
            href={directions}
            target="_blank"
            rel="noreferrer"
            className="resort-action mt-4 border border-border text-primary"
          >
            Find Faridabad on Maps <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="overflow-clip border-t border-primary-foreground/15">
        <div
          data-footer-reveal
          className="mx-auto flex max-w-[82rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 pr-20 pl-4 text-xs text-muted-foreground md:pl-6 min-[1560px]:pr-6"
        >
          <p>
            © {new Date().getFullYear()} {brand}
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 py-1 hover:text-accent-ink">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({
  children,
  sticky = false,
  hasEnquiry = false,
}: {
  children: ReactNode;
  sticky?: boolean;
  hasEnquiry?: boolean;
}) {
  return (
    <SiteMotion header={<Header sticky={sticky} />} footer={<Footer showQuote={!hasEnquiry} />}>
      {children}
    </SiteMotion>
  );
}

export function SitePage({
  title,
  image,
  intro,
  hasEnquiry = false,
  children,
}: {
  title: string;
  image: string;
  intro: string;
  hasEnquiry?: boolean;
  children: ReactNode;
}) {
  return (
    <SiteFrame hasEnquiry={hasEnquiry}>
      <section data-shine-trigger className="resort-hero resort-page-hero text-primary-foreground">
        <ImageShineFrame trackAncestor cursorOnly className="resort-page-hero-photo">
          <SiteImage src={image} alt="" mobileCoverHeight={300} preload />
        </ImageShineFrame>
        <div className="resort-page-hero-layout">
          <div className="resort-hero-copy">
            <span className="eyebrow resort-hero-accent">{brand} · Faridabad</span>
            <h1 className="mt-2 text-[clamp(2.35rem,calc(4.15*var(--site-vw)),4.1rem)] leading-none font-semibold">
              {title}
            </h1>
            <p data-section-copy className="mt-3 max-w-xl">
              {intro}
            </p>
          </div>
        </div>
      </section>
      {children}
    </SiteFrame>
  );
}
