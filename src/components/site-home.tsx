import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ClipboardList,
  DraftingCompass,
  HardHat,
  Home,
  MapPin,
  Phone,
  SquarePlay,
  Users,
} from "lucide-react";
import { getImageProps } from "next/image";
import { HomeAbout } from "@/components/home-about";
import { HomeProjectGallery } from "@/components/home-project-gallery";
import { WhyChooseUs } from "@/components/home-architecture";
import { HomepageFaq } from "@/components/homepage-faq";
import { ImageShine, ImageShineFrame } from "@/components/image-shine";
import { ClientMarquee } from "@/components/client-marquee";
import { ConstructionSectors } from "@/components/construction-sectors";
import { FeaturedServices } from "@/components/featured-services";
import editorialStyles from "./editorial-sections.module.css";
import teamStyles from "./leadership.module.css";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SiteFrame } from "@/components/site-shell";
import { EnquiryForm } from "@/components/enquiry-form";
import { ConsultationLink } from "@/components/consultation-dialog";
import { SiteImage } from "@/components/site-image";
import { address, brand, description, leadership, media, services } from "@/lib/client-content";

const interiorIcons = [ClipboardList, Armchair, Users] as const;
const workHighlights = [
  {
    service: services[3],
    file: "work-visuals/service-site.webp",
    alt: "Steel structural frame on an industrial site",
  },
  {
    service: services[1],
    file: "work-visuals/daylight-commercial-hero.webp",
    alt: "Modern stone and glass commercial building",
  },
  {
    service: services[4],
    file: "work-visuals/office-fitout.webp",
    alt: "Contemporary office interiors concept",
  },
] as const;
const heroPhotos = [
  { file: "work-visuals/commercial-portico.webp", name: "Commercial architecture example" },
  { file: "client-source/home-construction.webp", name: "Crane and structural framing" },
  { file: "work-visuals/residential-fitout.webp", name: "Residential kitchen interiors example" },
] as const;
const heroImageOptions = { alt: "", loading: "eager", fetchPriority: "high", quality: 85 } as const;
const { props: desktopHero } = getImageProps({
  ...heroImageOptions,
  src: media("work-visuals/warm-beige-entrance-hero.webp"),
  width: 1881,
  height: 836,
  sizes: "max(100vw, min(175svh, 110rem))",
});
const { props: mobileHero } = getImageProps({
  ...heroImageOptions,
  src: media("work-visuals/warm-beige-entrance-hero-mobile.webp"),
  width: 1122,
  height: 1402,
  sizes: "max(100vw, min(70svh, 40rem))",
});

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

function Hero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      data-shine-trigger
      className="resort-hero resort-home-hero text-primary"
    >
      <div className="resort-hero-backdrop" aria-hidden="true">
        <picture>
          <source
            media="(min-width: 54rem) and (min-aspect-ratio: 6/5)"
            srcSet={desktopHero.srcSet}
            sizes={desktopHero.sizes}
          />
          <img {...mobileHero} />
        </picture>
        <ImageShine trackAncestor cursorOnly />
      </div>

      <div className="resort-hero-layout">
        <div className="resort-hero-intro">
          <div>
            <p className="resort-hero-accent mb-5 flex items-center gap-3 text-[0.65rem] font-bold tracking-[0.2em] uppercase sm:text-xs">
              <span className="h-0.5 w-7 shrink-0 bg-accent sm:w-12" aria-hidden="true" />
              {brand}
            </p>
            <h1
              id="home-hero-title"
              className="font-serif text-[clamp(3rem,calc(5*var(--site-vw)),5.4rem)] leading-[0.98] font-semibold tracking-[-0.025em]"
            >
              Build your dream{" "}
              <span className="block">
                with <span className="resort-hero-location resort-hero-accent">{brand}</span>
              </span>
            </h1>
            <p data-section-copy className="mt-5 max-w-[57ch] font-medium md:mt-7">
              From our base in Faridabad, we provide construction and interior work for homes,
              workplaces, institutions and industrial spaces, with a focus on quality and
              sustainability.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ConsultationLink
                id="home-consultation-trigger"
                href="#enquiry"
                className="resort-action bg-accent text-accent-foreground sm:min-h-12 sm:px-5"
              >
                Enquire for Details <ArrowRight size={16} aria-hidden="true" />
              </ConsultationLink>
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="resort-action border border-border bg-card text-primary hover:bg-secondary sm:min-h-12 sm:px-5"
                  >
                    <SquarePlay size={19} aria-hidden="true" /> View Project Photos
                  </button>
                </DialogTrigger>
                <DialogContent
                  aria-describedby={undefined}
                  className="max-h-[calc(90*var(--site-dvh))] w-[calc(100%-2rem)] max-w-3xl overflow-auto border-border bg-secondary text-primary sm:max-w-3xl"
                >
                  <DialogTitle className="pr-6">Construction &amp; Interiors Photos</DialogTitle>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {heroPhotos.map(({ name, file }) => (
                      <figure key={file}>
                        <ImageShineFrame className="relative block rounded-lg">
                          <SiteImage
                            className="aspect-video w-full rounded-lg object-cover"
                            src={media(file)}
                            alt={name}
                            sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
                          />
                        </ImageShineFrame>
                        <figcaption className="mt-1 text-xs text-muted-foreground">
                          {name}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  <a
                    href="/photos"
                    className="resort-action w-fit border border-border text-primary"
                  >
                    Open Gallery <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="resort-hero-links">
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
              <small>Build &amp; finish</small>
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
        <ConstructionSectors />
      </section>
      <section
        id="interior-design"
        aria-labelledby="interiors-heading"
        className="scroll-mt-24 border-y border-border bg-secondary"
      >
        <div className="site-section-shell site-section-space">
          <div className="max-w-2xl">
            <p className="eyebrow">Interiors</p>
            <h2 id="interiors-heading" className="mt-2 text-primary">
              Interiors for <span className="text-accent-ink">Everyday Use</span>
            </h2>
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
                  alt="Office interiors example with open workstations"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
                />
                <ImageShine />
                <figcaption className="absolute inset-x-3 bottom-3 w-fit rounded-lg border border-border bg-card/95 px-3 py-1.5 text-xs font-medium text-primary">
                  Office interiors example
                </figcaption>
              </div>
            </figure>
            <dl className="grid gap-3 sm:grid-cols-2">
              {services.slice(4).map(({ name, description, id }, index) => {
                const Icon = interiorIcons[index] ?? Armchair;
                return (
                  <div
                    data-scroll-card
                    className="resort-card-outline rounded-xl border border-border bg-card p-4 sm:p-5"
                    key={id}
                  >
                    <Icon size={21} className="mb-1.5 text-accent-ink" aria-hidden="true" />
                    <dt data-card-heading className="text-primary">
                      {name}
                    </dt>
                    <dd data-section-copy className="mt-1 text-muted-foreground">
                      {description}
                    </dd>
                  </div>
                );
              })}
              <div
                data-scroll-card
                className="resort-card-outline flex flex-col justify-center rounded-xl border border-border/80 bg-card p-4 shadow-sm"
              >
                <dt data-card-heading className="text-primary">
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
        </div>
      </section>
      <section id="company-details" className="scroll-mt-24 border-y border-border bg-background">
        <div className="site-section-shell site-section-space grid items-center gap-7 md:grid-cols-[minmax(0,1.07fr)_minmax(0,0.93fr)] md:gap-8 lg:gap-12">
          <figure
            className={`${editorialStyles["photo-frame"]} ${editorialStyles["company-photo"]}`}
          >
            <ImageShineFrame className="relative block rounded-2xl">
              <SiteImage
                src={media("client-source/project-planning.webp")}
                alt="Hands reviewing architectural plans at a table"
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
                ["Interiors", "Three specialities"],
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
              <a href="/projects#clients" className="resort-action bg-secondary text-primary">
                View Our Clients <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function FeaturedProjects() {
  const insights = workHighlights.map(
    ({ file, alt, service: { id, name, description } }) =>
      [file, alt, name, description, "/projects#" + id] as const,
  );

  return (
    <section id="featured-work" className="border-t border-border bg-secondary/60">
      <div className="site-section-shell site-section-space">
        <SectionHead
          eyebrow="Project Categories"
          title="Explore Our Work"
          sub="Browse the portfolio by construction sector or interior speciality."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map(([file, alt, title, description, href]) => (
            <article
              key={title}
              className="resort-shine-card flex flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              <a
                href={href}
                aria-label={"View " + title}
                className="resort-shine-surface relative block aspect-[16/10] w-full overflow-hidden"
              >
                <SiteImage
                  src={media(file)}
                  alt={alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  sizes="(min-width: 1440px) 430px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 94vw"
                />
                <ImageShine label="View Project" />
              </a>
              <div className="flex min-w-0 flex-1 flex-col items-start p-4 sm:p-5">
                <h3 className="text-xl font-semibold text-primary">{title}</h3>
                <p data-section-copy className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <div className="mt-auto pt-4">
                  <a
                    href={href}
                    className="resort-action border border-border bg-background text-primary"
                  >
                    View Project Category <ArrowRight size={15} aria-hidden="true" />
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

const leadershipIcons = [BriefcaseBusiness, HardHat, DraftingCompass];

function LeadershipWaves() {
  return (
    <svg
      className={teamStyles["waves"]}
      viewBox="0 0 480 140"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 18 }, (_, index) => (
        <path
          key={index}
          d={`M-8 ${76 + index * 3} C 138 ${166 + index * 1.1}, 222 ${154 + index * 2.5}, 488 ${-2 + index * 7.7}`}
        />
      ))}
    </svg>
  );
}

export function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className={teamStyles["section"]}>
      <div className={teamStyles["layout"]}>
        <div className={teamStyles["intro"]}>
          <span className="eyebrow">Our Team</span>
          <h2 id="leadership-heading" className={teamStyles["title"]}>
            <span>Meet the</span> <span>Visionaries</span> <span>Behind</span>{" "}
            <span className="whitespace-nowrap">S S INFRA</span>
          </h2>
          <p data-section-copy className={teamStyles["introCopy"]}>
            At S S INFRA, our strength lies in the expertise, experience, and leadership of our core
            team. Each member brings a proven track record in delivering results for our clients.
          </p>
        </div>
        <div className={teamStyles["cards"]}>
          {leadership.map(({ name, role, bioLead, experience, bioDetail }, index) => {
            const Icon = leadershipIcons[index] ?? BriefcaseBusiness;
            return (
              <article key={name} className={teamStyles["card"]}>
                <div className={teamStyles["medallion"]} aria-hidden="true">
                  <Icon strokeWidth={1.05} focusable="false" />
                  <ImageShine />
                </div>
                <div className={teamStyles["caption"]}>
                  <p className={`${teamStyles["role"]} text-xs font-bold tracking-wider uppercase`}>
                    {role}
                  </p>
                  <h3 className={teamStyles["name"]} data-card-heading>
                    {name}
                  </h3>
                  <p data-section-copy className={teamStyles["bio"]}>
                    {bioLead} <strong>{experience}</strong>
                    {bioDetail}
                  </p>
                </div>
                <LeadershipWaves />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HomeClients() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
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
      <div className="site-section-shell site-section-space">
        <div className="mb-6 max-w-xl md:mb-8 md:max-w-[48%]">
          <p className="eyebrow">S S INFRA</p>
          <h2 id="clients-heading" className="mt-2 text-3xl font-semibold text-primary md:text-4xl">
            Our Clients
          </h2>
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
      </div>
    </section>
  );
}

export function HomePage({ requestedService }: { requestedService?: string | undefined }) {
  return (
    <SiteFrame sticky hasEnquiry>
      <Hero />
      <HomeAbout />
      <FeaturedServices homepage />
      <WhyChooseUs />
      <HomeProjectGallery />
      <HomeClients />
      <HomepageFaq />
      <div className="site-section-shell site-section-space">
        <EnquiryForm requestedService={requestedService} />
      </div>
    </SiteFrame>
  );
}
