import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  ClipboardList,
  Factory,
  HardHat,
  Home,
  Landmark,
  MapPin,
  Phone,
  SquarePlay,
  Users,
} from "lucide-react";
import { AboutIntro } from "@/components/about-intro";
import { ImageShine, ImageShineFrame } from "@/components/image-shine";
import { ClientMarquee } from "@/components/client-marquee";
import { ConstructionSectors } from "@/components/construction-sectors";
import { FeaturedServices } from "@/components/featured-services";
import editorialStyles from "./editorial-sections.module.css";
import teamStyles from "./leadership.module.css";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SiteFrame } from "@/components/site-shell";
import { EnquiryForm } from "@/components/enquiry-form";
import { ProjectHighlights } from "@/components/project-highlights";
import { Photo } from "@/components/project-photo";
import { ProjectComparison } from "@/components/project-comparison";
import { SiteImage } from "@/components/site-image";
import { address, brand, description, leadership, media, services } from "@/lib/client-content";

const serviceIcons = [Home, Building2, Landmark, Factory, ClipboardList, Armchair, Users] as const;
const serviceExamples = [
  "Homes and apartments",
  "Offices, malls and retail",
  "Schools and hospitals",
  "Factories and warehouses",
  "Workspaces and executive offices",
  "Living rooms and bedrooms",
  "Libraries and lecture halls",
] as const;
const workHighlights = [services[3], services[1], services[4]];

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 md:mb-8">
      <div className="max-w-2xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-2 text-2xl font-semibold text-primary md:text-4xl">{title}</h2>
        {sub && (
          <p data-section-copy className="mt-3 text-sm text-muted-foreground">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

const heroServices = [
  [Home, "Residential", "Construction"],
  [Building2, "Commercial", "Construction"],
  [Factory, "Industrial", "Construction"],
  [Armchair, "Interior", "Design"],
] as const;

function Hero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      data-shine-trigger
      className="resort-hero resort-home-hero text-primary-foreground"
    >
      <div className="resort-hero-backdrop" aria-hidden="true">
        <SiteImage
          src={media("work-visuals/commercial-dusk-hero.jpg")}
          alt=""
          preload
          sizes="100vw"
        />
        <ImageShine trackAncestor cursorOnly />
      </div>
      <div className="resort-hero-layout">
        <div className="resort-hero-intro">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[0.65rem] font-bold tracking-[0.2em] text-accent-contrast uppercase sm:text-xs">
              <span className="h-0.5 w-7 shrink-0 bg-accent sm:w-12" aria-hidden="true" />
              {brand}
            </p>
            <h1
              id="home-hero-title"
              className="font-serif text-[clamp(3rem,5.4vw,6.15rem)] leading-[0.94] font-semibold tracking-[-0.025em]"
            >
              Build your dream{" "}
              <span className="block">
                with <span className="resort-hero-location text-accent">{brand}</span>
              </span>
            </h1>
            <p className="mt-5 max-w-[57ch] text-sm leading-relaxed font-medium md:mt-7 md:text-base">
              From our base in Faridabad, we deliver construction and interior design for homes,
              workplaces, institutions and industrial spaces, with a focus on quality and
              sustainability.
            </p>
            <ul
              aria-label="Construction and interior design services"
              className="mt-5 grid max-w-xl grid-cols-2 gap-x-3 gap-y-3 text-xs md:mt-6 min-[1250px]:grid-cols-4"
            >
              {heroServices.map(([Icon, title, detail]) => (
                <li
                  key={title}
                  className="flex items-center gap-2 min-[1250px]:border-r min-[1250px]:border-primary-foreground/35 min-[1250px]:last:border-0"
                >
                  <Icon size={24} className="shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <strong className="block font-semibold">{title}</strong>
                    <span>{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#enquiry"
                className="resort-action bg-accent text-accent-foreground sm:min-h-12 sm:px-5"
              >
                Enquire for Details <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="resort-action border border-accent-contrast/75 bg-deep/45 text-primary-foreground hover:bg-deep/70 sm:min-h-12 sm:px-5"
                  >
                    <SquarePlay size={19} aria-hidden="true" /> View Project Photos
                  </button>
                </DialogTrigger>
                <DialogContent
                  aria-describedby={undefined}
                  className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-auto border-secondary/20 bg-deep text-primary-foreground sm:max-w-3xl"
                >
                  <DialogTitle className="pr-6">S S INFRA Project Photos</DialogTitle>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {workHighlights.map(({ name, project }) => (
                      <figure key={project}>
                        <ImageShineFrame className="relative block rounded-lg">
                          <SiteImage
                            className="aspect-video w-full rounded-lg object-cover"
                            src={media(project)}
                            alt={name}
                            sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
                          />
                        </ImageShineFrame>
                        <figcaption className="mt-1 text-xs text-primary-foreground/80">
                          {name}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  <a
                    href="/photos"
                    className="resort-action w-fit border border-secondary/35 text-primary-foreground"
                  >
                    Open Gallery <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="resort-hero-links relative z-20 mx-auto max-w-[88rem] pb-4 md:pb-6">
        <nav aria-label="Explore the project" className="resort-hero-actions">
          <a href="/contact#location" className="resort-hero-shortcut">
            <MapPin aria-hidden="true" size={18} />
            <span>
              <strong>Location</strong>
              <small>Faridabad</small>
            </span>
          </a>
          <a href="/services" className="resort-hero-shortcut">
            <Home aria-hidden="true" size={18} />
            <span>
              <strong>Services</strong>
              <small>Build &amp; design</small>
            </span>
          </a>
          <a href="/projects" className="resort-hero-shortcut">
            <HardHat aria-hidden="true" size={18} />
            <span>
              <strong>Projects</strong>
              <small>Completed Work</small>
            </span>
          </a>
        </nav>
      </div>
    </section>
  );
}

export function ServiceDetails() {
  return (
    <>
      <section
        id="construction-services"
        aria-labelledby="construction-heading"
        className="scroll-mt-20 bg-background"
      >
        <div className="relative isolate overflow-hidden bg-deep text-primary-foreground">
          <SiteImage
            src={media("work-visuals/sector-site.webp")}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_32%] saturate-[0.7]"
            sizes="100vw"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep/95 via-deep/90 to-deep/65 md:via-deep/80 md:to-deep/25" />
          <div className="mx-auto max-w-[82rem] px-4 py-8 md:px-6 md:py-10">
            <p className="flex flex-wrap items-center gap-2 text-sm text-primary-foreground/90">
              <a href="/#top" className="hover:underline">
                Home
              </a>{" "}
              /{" "}
              <a href="/services" className="hover:underline">
                Services
              </a>
            </p>
            <h2 id="construction-heading" className="mt-2 text-3xl font-semibold md:text-4xl">
              <span className="text-accent-contrast">Construction</span> Services
            </h2>
          </div>
        </div>
        <ConstructionSectors />
        <div className="bg-deep text-primary-foreground">
          <dl className="mx-auto grid max-w-[82rem] grid-cols-2 gap-y-3 px-4 py-3 md:grid-cols-4 md:px-6">
            {(
              [
                [Home, "Residential", "Homes and apartments"],
                [Building2, "Commercial", "Offices and retail"],
                [Landmark, "Institutional", "Schools and hospitals"],
                [Factory, "Industrial", "Factories and warehouses"],
              ] as const
            ).map(([Icon, value, label]) => (
              <div
                key={value}
                className="flex items-center gap-2.5 px-2 md:justify-center md:gap-3 md:border-r md:border-secondary/20 md:last:border-r-0"
              >
                <Icon className="size-5 shrink-0 text-accent md:size-6" aria-hidden="true" />
                <div className="flex flex-col-reverse">
                  <dt className="text-xs text-primary-foreground/80">{label}</dt>
                  <dd className="font-serif text-lg font-semibold md:text-xl">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bg-secondary">
        <div className="mx-auto max-w-[82rem] px-4 py-9 md:px-6 md:py-12">
          <h3 className="text-xl font-semibold text-primary">Construction Project Examples</h3>
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {services.slice(0, 4).map(({ project, name, id }, index) => (
              <article
                key={id}
                className="resort-shine-card overflow-hidden rounded-xl border border-border bg-card"
              >
                <a href={`/projects#${id}`} className="block">
                  <span className="resort-shine-surface relative block overflow-hidden">
                    <SiteImage
                      src={media(project)}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                      sizes="(min-width: 1024px) 420px, 50vw"
                    />
                    <ImageShine label="View Project" />
                  </span>
                  <div className="p-3">
                    <h4 className="text-sm font-semibold text-primary">{name}</h4>
                    <p className="mt-1 text-xs text-muted-foreground">{serviceExamples[index]}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
          <section
            id="interior-design"
            className="mt-10 scroll-mt-24 border-t border-border pt-8 md:mt-12 md:pt-10"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center justify-center gap-3 text-xs font-bold tracking-[0.16em] text-accent-ink uppercase before:h-px before:w-6 before:bg-accent after:h-px after:w-6 after:bg-accent sm:before:w-12 sm:after:w-12">
                Interior Design
              </p>
              <h3
                data-section-heading
                className="mt-2 text-3xl font-semibold text-primary md:text-4xl"
              >
                Interiors for <span className="text-accent-ink">Everyday Use</span>
              </h3>
              <p data-section-copy className="mt-2 text-sm text-muted-foreground md:text-base">
                Office, residential and institutional spaces planned around how people use them.
              </p>
            </div>
            <div className="mt-7 grid gap-5 lg:grid-cols-[0.86fr_1.14fr]">
              <figure data-scroll-image className="relative isolate min-h-0 pt-2 pl-2">
                <span className="absolute top-0 left-0 -z-10 size-24 rounded-xl bg-accent" />
                <div className="relative aspect-[16/10] h-full overflow-hidden rounded-xl border border-border lg:aspect-auto">
                  <SiteImage
                    src={media("work-visuals/interior-services.webp")}
                    alt="Office workstation design concept"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
                  />
                  <ImageShine />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 to-transparent px-4 pt-7 pb-3 text-xs font-medium text-primary-foreground">
                    Office interiors example
                  </figcaption>
                </div>
              </figure>
              <dl className="grid gap-3 sm:grid-cols-2">
                {services.slice(4).map(({ name, image, description, id }, index) => {
                  const Icon = serviceIcons[index + 4] ?? Armchair;
                  return (
                    <div
                      data-scroll-card
                      className="resort-card-outline grid min-h-28 grid-cols-[0.7fr_1.3fr] overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm"
                      key={id}
                    >
                      <div className="relative">
                        <SiteImage
                          src={media(image)}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                          sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
                        />
                        <ImageShine />
                      </div>
                      <div className="min-w-0 px-3 py-3">
                        <Icon size={21} className="mb-1.5 text-accent-ink" aria-hidden="true" />
                        <dt className="font-serif text-lg leading-tight font-semibold text-primary">
                          {name}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {description}
                        </dd>
                      </div>
                    </div>
                  );
                })}
                <div
                  data-scroll-card
                  className="resort-card-outline flex flex-col justify-center rounded-xl border border-border/80 bg-card p-4 shadow-sm"
                >
                  <dt className="font-serif text-lg font-semibold text-primary">
                    Explore completed interiors
                  </dt>
                  <dd>
                    <a
                      href="/photos"
                      className="resort-action mt-2 border border-border text-primary"
                    >
                      Open Gallery <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </section>
      <section id="company-details" className="scroll-mt-24 border-y border-border bg-background">
        <div className="mx-auto grid max-w-[82rem] items-center gap-7 px-5 py-9 md:grid-cols-[minmax(0,1.07fr)_minmax(0,0.93fr)] md:gap-8 md:px-7 md:py-12 lg:gap-12">
          <figure
            className={`${editorialStyles["photo-frame"]} ${editorialStyles["company-photo"]}`}
          >
            <ImageShineFrame className="relative block rounded-2xl">
              <SiteImage
                src={media("work-visuals/company-planning.webp")}
                alt="Illustration of construction planning and material samples"
                loading="lazy"
                sizes="(min-width: 1320px) 646px, (min-width: 768px) 50vw, 93vw"
              />
            </ImageShineFrame>
          </figure>
          <div className="min-w-0">
            <p className="eyebrow">Company Details</p>
            <h2 className="mt-2 text-3xl font-semibold text-primary md:text-4xl">
              About S S INFRA
            </h2>
            <p
              data-section-copy
              className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground"
            >
              {description}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {[
                ["Based in", address],
                ["Established", "2014"],
                ["Construction", "Four sectors"],
                ["Interior design", "Three specialities"],
              ].map(([label, value]) => (
                <div key={label} className={editorialStyles["company-detail"]}>
                  <dt className="text-xs font-medium text-accent-ink">{label}</dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-sm font-semibold text-primary">
              <a
                href="/about#leadership"
                className="resort-action border border-border bg-card text-primary"
              >
                Meet the Team
              </a>
              <a href="/projects#clients" className="resort-action bg-deep text-primary-foreground">
                View Our Clients <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function WhyChooseUs() {
  const reasons = services.map(({ name, description }, index) => ({
    icon: serviceIcons[index] ?? HardHat,
    title: name,
    copy: description,
  }));

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="scroll-mt-20 bg-deep text-primary-foreground"
    >
      <div className="mx-auto grid max-w-[82rem] gap-8 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
        <div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-contrast uppercase">
              Construction &amp; Interiors
            </p>
            <h2 id="why-choose-heading" className="mt-2 text-3xl font-semibold md:text-4xl">
              Why Choose S S INFRA?
            </h2>
            <p
              data-section-copy
              className="mt-2 max-w-xl text-sm leading-relaxed text-primary-foreground/80"
            >
              Explore the construction and interior design services our team offers across seven
              project categories.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href="/projects" className="resort-action bg-accent text-accent-foreground">
              View Completed Projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="/about#leadership"
              className="resort-action border border-secondary/45 text-primary-foreground"
            >
              Meet the Team
            </a>
          </div>

          <div className="mt-7 grid gap-x-6 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, copy }) => (
              <article
                key={title}
                className="flex items-start gap-3 border-t border-secondary/15 py-3 sm:last:col-span-2"
              >
                <Icon size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold">{title}</h3>
                  <p
                    data-section-copy
                    className="mt-1 text-sm leading-relaxed text-primary-foreground/75"
                  >
                    {copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[1fr_0.52fr] items-end pb-3">
          <figure className="resort-card-outline col-span-2 col-start-1 row-start-1 mr-[12%] overflow-hidden rounded-2xl border border-secondary/15">
            <ImageShineFrame>
              <SiteImage
                src={media("work-visuals/services-portico.webp")}
                alt="Commercial building exterior concept"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
                sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
              />
            </ImageShineFrame>
            <figcaption className="bg-background/10 px-4 py-2 text-xs">
              Commercial construction example
            </figcaption>
          </figure>
          <figure className="resort-card-outline z-10 col-start-2 row-start-1 translate-y-3 overflow-hidden rounded-xl border border-accent/50 bg-deep shadow-xl">
            <ImageShineFrame>
              <SiteImage
                src={media("work-visuals/office-detail.webp")}
                alt="Office meeting room fit-out concept"
                loading="lazy"
                className="aspect-square w-full object-cover"
                sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
              />
            </ImageShineFrame>
            <figcaption className="px-2 py-2 text-xs">Office interiors example</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  const insights = workHighlights.map(
    ({ id, project, name, description }) =>
      [project, name, name, description, "/projects#" + id, "View Project Category"] as const,
  );

  return (
    <section id="featured-work" className="border-t border-border bg-secondary/60">
      <div className="mx-auto max-w-[82rem] px-4 py-10 md:px-6 md:py-14">
        <SectionHead eyebrow="Completed Projects" title="Explore Our Work" />
        <div className="grid gap-4 md:grid-cols-2 md:grid-rows-2">
          {insights.map(([file, alt, title, description, href, action], index) => (
            <article
              key={title}
              className={`resort-shine-card overflow-hidden rounded-xl border border-border bg-card ${index === 0 ? "flex flex-col md:row-span-2" : "grid grid-cols-[0.8fr_1.2fr] sm:grid-cols-[1fr_1.5fr]"}`}
            >
              <a
                href={href}
                aria-label={"View " + title}
                className={`resort-shine-surface relative block w-full overflow-hidden ${index === 0 ? "aspect-[16/8] md:flex-1" : "min-h-36"}`}
              >
                <SiteImage
                  src={media(file)}
                  alt={alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
                />
                <ImageShine label="View Project" />
              </a>
              <div className="flex min-w-0 flex-col items-start p-3 sm:p-5">
                <h3 className="text-xl font-semibold text-primary">{title}</h3>
                <p data-section-copy className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <div className="mt-auto pt-4">
                  <a
                    href={href}
                    className="resort-action border border-border bg-background text-primary"
                  >
                    {action} <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className={teamStyles["section"]}>
      <div className={teamStyles["layout"]}>
        <div className={teamStyles["intro"]}>
          <span className="eyebrow">Our Team</span>
          <h2 id="leadership-heading" className={teamStyles["title"]}>
            Meet the Visionaries Behind <span className="whitespace-nowrap">S S INFRA</span>
          </h2>
          <p data-section-copy className={teamStyles["introCopy"]}>
            At S S INFRA, our strength lies in the expertise, experience, and leadership of our core
            team. Each member brings a proven track record in delivering results for our clients.
          </p>
        </div>
        <div className={teamStyles["cards"]}>
          {leadership.map(({ name, image, role, bioLead, experience, bioDetail }) => (
            <article key={name} className={teamStyles["card"]}>
              <div className={`relative ${teamStyles["portrait"]}`}>
                <SiteImage
                  src={media(image)}
                  alt={name}
                  loading="lazy"
                  sizes="(min-width: 768px) 31vw, 92vw"
                />
                <ImageShine />
              </div>
              <div className={teamStyles["caption"]}>
                <p className={teamStyles["role"]}>{role}</p>
                <h3 className={teamStyles["name"]}>{name}</h3>
                <p data-section-copy className={teamStyles["bio"]}>
                  {bioLead} <strong>{experience}</strong>
                  {bioDetail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects({ linkable = false }: { linkable?: boolean }) {
  return (
    <section id="completed-projects" className="scroll-mt-16 bg-deep text-primary-foreground">
      <div className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <span className="eyebrow">Our Work</span>
        <h2 className="mt-2 text-2xl font-semibold md:text-4xl">Completed Projects</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, name, project, description }) => (
            <article
              id={linkable ? id : undefined}
              key={id}
              className="resort-property-card resort-shine-card flex scroll-mt-20 flex-col overflow-hidden rounded-xl border border-secondary/15 bg-background/5"
            >
              <Photo file={project} caption={name} tile="aspect-[2/1] w-full rounded-b-none" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold">{name}</h3>
                <p data-section-copy className="mt-2 mb-3 text-sm text-primary-foreground/75">
                  {description}
                </p>
                <a
                  href={`/contact?service=${id}#enquiry`}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                >
                  Enquire About {name}{" "}
                  <ArrowRight size={16} className="shrink-0 text-accent" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const construction = services.filter(({ category }) => category === "Construction");
  const interiors = services.filter(({ category }) => category === "Interiors");
  const additional = [services[3], services[0], services[6], services[5]];

  return (
    <section id="gallery" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <SectionHead
          eyebrow="Project Gallery"
          title="Construction & Interior Photos"
          sub="See the buildings, workspaces and interiors featured in the S S INFRA portfolio."
        />
        <h3 data-card-heading className="mb-3 text-primary">
          Construction Projects
        </h3>
        <div className="grid grid-cols-2 gap-3 md:auto-rows-[10rem] md:grid-cols-4">
          {construction.map(({ project, name }, index) => (
            <Photo
              key={project}
              file={project}
              caption={name}
              tile={
                index === 0
                  ? "col-span-2 aspect-video md:row-span-2 md:aspect-auto"
                  : "aspect-[4/3] md:aspect-auto"
              }
            />
          ))}
          <Photo
            file="work-visuals/planning-detail.webp"
            caption="Site planning illustration"
            tile="aspect-[4/3] md:aspect-auto"
          />
        </div>
        <h3 data-card-heading className="mt-8 text-primary">
          Interior Projects
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
          {interiors.map(({ project, name }) => (
            <Photo key={project} file={project} caption={name} />
          ))}
        </div>
        <h3 data-card-heading className="mt-8 text-primary">
          More Service Examples
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {additional.map(({ name, image }) => (
            <article key={image}>
              <Photo file={image} caption={name} tile="aspect-video w-full" />
              <h4 className="mt-2 text-sm font-semibold">{name}</h4>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Clients({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="clients"
      data-shine-trigger
      className="relative isolate scroll-mt-24 overflow-hidden border-y border-border bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-80 md:block"
      >
        <ImageShineFrame
          trackAncestor
          className="absolute top-0 right-0 block h-full w-[52%] [mask-image:linear-gradient(to_right,transparent,black_36%)]"
        >
          <SiteImage
            src={media("work-visuals/clients-facade.webp")}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-[center_24%]"
            sizes="52vw"
          />
        </ImageShineFrame>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>
      <div className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <div className="mb-6 max-w-xl md:mb-8 md:max-w-[48%]">
          <p className="eyebrow">S S INFRA</p>
          <h2 className="mt-2 text-3xl font-semibold text-primary md:text-4xl">Our Clients</h2>
          <p
            data-section-copy
            className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            The S S INFRA portfolio includes clients in education, healthcare, retail, manufacturing
            and other sectors.
          </p>
          <div
            className="mt-4 h-0.5 w-20 bg-gradient-to-r from-accent to-accent/10"
            aria-hidden="true"
          />
        </div>
        <ClientMarquee />
        {compact && (
          <>
            <div className="mt-6 grid gap-4 lg:grid-cols-[1.45fr_1fr]">
              <article className="resort-card-outline grid min-w-0 gap-4 rounded-2xl border border-accent/60 bg-deep p-5 text-primary-foreground shadow-sm sm:grid-cols-[auto_minmax(0,1fr)] md:p-6">
                <span className="grid size-14 shrink-0 place-items-center rounded-full border border-accent/50 bg-accent/10 text-accent">
                  <Building2 size={26} aria-hidden="true" />
                </span>
                <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_auto]">
                  <div>
                    <h3
                      data-card-label
                      className="font-sans text-xs font-bold tracking-wider text-accent-contrast uppercase"
                    >
                      S S INFRA
                    </h3>
                    <p className="mt-1 font-serif text-xl leading-tight font-semibold sm:text-2xl">
                      Construction &amp; Interior Design
                    </p>
                    <p
                      data-section-copy
                      className="mt-2 text-sm leading-relaxed text-primary-foreground/80"
                    >
                      {description}
                    </p>
                    <a
                      href="/projects#clients"
                      className="resort-action mt-4 border border-accent/60 text-accent-contrast"
                    >
                      View All Clients <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="border-t border-secondary/20 pt-3 xl:self-center xl:border-t-0 xl:border-l xl:pt-0 xl:pl-4">
                    <p className="text-xs font-semibold text-accent-contrast">Established</p>
                    <p className="mt-1 font-serif text-xl font-semibold">2014</p>
                  </div>
                </div>
              </article>
              <article className="resort-card-outline flex min-w-0 flex-col justify-center rounded-2xl border border-accent/30 bg-card p-5 shadow-sm md:p-6">
                <h3 className="flex items-center gap-3 text-2xl font-semibold text-primary">
                  <MapPin size={30} className="shrink-0 text-accent-ink" aria-hidden="true" /> Based
                  in Faridabad
                </h3>
                <p data-section-copy className="mt-2 text-sm text-muted-foreground">
                  {address}
                </p>
                <a
                  href="/contact#location"
                  className="resort-action mt-4 self-start border border-border bg-secondary text-primary"
                >
                  View Location <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {(
                [
                  [
                    HardHat,
                    "Civil Projects",
                    "Led by civil engineer Sushil Sher, who brings over 40 years of construction experience.",
                  ],
                  [
                    Armchair,
                    "Interior Design",
                    "Led by Saleem Khan, with more than 12 years in interior design.",
                  ],
                ] as const
              ).map(([Icon, title, text]) => (
                <article
                  className="resort-card-outline flex gap-3 rounded-2xl border border-accent/30 bg-secondary/50 p-5 md:p-6"
                  key={title}
                >
                  <Icon size={26} className="shrink-0 text-accent-ink" aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary">{title}</h3>
                    <p
                      data-section-copy
                      className="mt-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      {text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export function HomePage({ requestedService }: { requestedService?: string | undefined }) {
  return (
    <SiteFrame sticky>
      <Hero />
      <ProjectHighlights />
      <AboutIntro />
      <ServiceDetails />
      <WhyChooseUs />
      <FeaturedServices />
      <FeaturedProjects />
      <ProjectComparison />
      <Gallery />
      <Clients compact />
      <div className="mx-auto max-w-[82rem] px-4 py-10 md:px-6 md:py-14">
        <EnquiryForm requestedService={requestedService} />
      </div>
    </SiteFrame>
  );
}
