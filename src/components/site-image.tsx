import Image, { type ImageProps } from "next/image";

const imageDimensions: Record<string, readonly [number, number]> = {
  "about.jpg": [2000, 1333],
  "akemi.jpg": [200, 200],
  "archive/commercial-frame.webp": [500, 500],
  "archive/institutional-frame.webp": [500, 500],
  "archive/interior-fitout.webp": [600, 400],
  "archive/residential-interior.webp": [1152, 648],
  "archive/site-technical.webp": [1920, 1080],
  "client-logos/birla.webp": [172, 217],
  "client-logos/doon.webp": [253, 303],
  "client-logos/godrej.webp": [600, 114],
  "client-logos/jaypee.webp": [200, 112],
  "client-logos/kewaunee.webp": [200, 157],
  "client-logos/lohum.webp": [268, 56],
  "client-logos/max-healthcare.webp": [413, 135],
  "client-logos/reliance.webp": [477, 238],
  "client-source/construction-skyline.webp": [1920, 1010],
  "client-source/home-construction.webp": [2119, 1415],
  "client-source/project-exterior.webp": [1171, 540],
  "client-source/project-planning.webp": [1170, 544],
  "client-source/site-survey.webp": [1920, 588],
  "project-commercial.jpg": [678, 452],
  "project-industrial.jpg": [1966, 1313],
  "project-institutional-interiors.jpg": [683, 449],
  "project-institutional.jpg": [5632, 3184],
  "project-office.jpg": [960, 640],
  "project-residential.jpg": [3024, 4032],
  "projects/construction-progress/concrete-frame.webp": [1280, 720],
  "projects/construction-progress/foundation-concrete.webp": [1599, 899],
  "projects/construction-progress/foundation-excavation.webp": [1600, 1200],
  "projects/construction-progress/foundation-reinforcement.webp": [1280, 720],
  "projects/construction-progress/site-setting-out.webp": [1599, 899],
  "projects/construction-progress/steel-grid-detail.webp": [1600, 713],
  "projects/construction-progress/structure-overview.webp": [1280, 720],
  "projects/construction-progress/upper-floor-formwork.webp": [1280, 720],
  "projects/construction-progress/upper-slab-reinforcement.webp": [1280, 720],
  "projects/lohum/ceiling-installation.webp": [1600, 1200],
  "projects/lohum/corridor-fitout.webp": [1600, 1200],
  "projects/lohum/early-site-interior.webp": [1280, 580],
  "projects/lohum/exterior-site.webp": [1600, 725],
  "projects/lohum/finished-corridor.webp": [809, 809],
  "projects/lohum/joinery.webp": [605, 605],
  "projects/lohum/lounge.webp": [605, 605],
  "projects/lohum/office-cover.webp": [605, 605],
  "projects/lohum/room-finishes.webp": [605, 400],
  "projects/lohum/workspace-fitout.webp": [1600, 1200],
  "projects/ms-structure/canopy-arch-detail.webp": [2160, 1620],
  "projects/ms-structure/canopy-from-neighbouring-roof.webp": [1600, 720],
  "projects/ms-structure/canopy-side-elevation.webp": [2160, 1620],
  "projects/ms-structure/completed-canopy-and-solar-panels.webp": [2160, 1620],
  "projects/ms-structure/exposed-steel-arches.webp": [2160, 1620],
  "projects/ms-structure/frame-along-panel-rows.webp": [2160, 1620],
  "projects/ms-structure/painted-steel-frame.webp": [2160, 1620],
  "projects/ms-structure/rooftop-overview.webp": [1156, 520],
  "projects/ms-structure/steel-frame-and-roof-services.webp": [2160, 1620],
  "projects/residential-interiors/arched-mural-cover.webp": [2048, 1152],
  "projects/residential-interiors/balcony-facing-room.webp": [2048, 1152],
  "projects/residential-interiors/curved-ceiling.webp": [2048, 1152],
  "projects/residential-interiors/galley-kitchen.webp": [2048, 1152],
  "projects/residential-interiors/glass-shower.webp": [1152, 2048],
  "projects/residential-interiors/herringbone-flooring.webp": [2048, 1152],
  "projects/residential-interiors/living-room-balcony.webp": [2048, 1152],
  "projects/residential-interiors/living-room-reverse.webp": [2048, 1152],
  "projects/residential-interiors/marble-feature-wall.webp": [2048, 1152],
  "projects/residential-interiors/vanity.webp": [2048, 1152],
  "projects/residential-interiors/wardrobe-wall.webp": [2048, 1152],
  "projects/residential-interiors/wardrobes-and-flooring.webp": [2048, 1152],
  "s-s-infra-white-mark.png": [320, 301],
  "service-commercial.jpg": [528, 793],
  "service-industrial.jpg": [682, 449],
  "service-institutional-interiors.jpg": [600, 405],
  "service-institutional.jpg": [601, 401],
  "service-office.jpg": [612, 408],
  "service-residential-interiors.png": [2560, 1707],
  "service-residential.jpg": [793, 529],
  "work-visuals/about-blue-glass-towers.webp": [1254, 1254],
  "work-visuals/about-studio.webp": [1774, 887],
  "work-visuals/capabilities-workplace.webp": [2172, 724],
  "work-visuals/clients-facade.webp": [1672, 941],
  "work-visuals/commercial-facade-hero.webp": [1265, 824],
  "work-visuals/commercial-portico.webp": [1962, 801],
  "work-visuals/comparison-campus.webp": [1920, 1280],
  "work-visuals/comparison-residential-villa.webp": [2160, 1442],
  "work-visuals/company-planning.webp": [1536, 1024],
  "work-visuals/construction-example.webp": [2172, 724],
  "work-visuals/daylight-commercial-hero.webp": [1448, 1086],
  "work-visuals/contact-entrance.webp": [2172, 724],
  "work-visuals/enquiry-dining-room.webp": [1122, 1402],
  "work-visuals/faq-limestone-architecture.webp": [1122, 1402],
  "work-visuals/home-lobby.webp": [1672, 941],
  "work-visuals/interior-example.webp": [1774, 887],
  "work-visuals/interior-services.webp": [1536, 1024],
  "work-visuals/office-detail.webp": [1254, 1254],
  "work-visuals/office-fitout.webp": [1672, 941],
  "work-visuals/projects-stonework.webp": [2172, 724],
  "work-visuals/residential-fitout.webp": [1672, 941],
  "work-visuals/sector-site.webp": [1672, 941],
  "work-visuals/service-site.webp": [2172, 724],
  "work-visuals/services-civil-arch.webp": [3840, 2520],
  "work-visuals/services-civil-detail.webp": [1280, 960],
  "work-visuals/services-interior-arch.webp": [3840, 2520],
  "work-visuals/services-interiors-lounge.webp": [1280, 960],
  "work-visuals/why-choose-engineering.webp": [1280, 853],
  "work-visuals/why-choose-experienced.webp": [1280, 853],
  "work-visuals/why-choose-quality.webp": [1280, 853],
  "work-visuals/why-choose-sustainable.webp": [1280, 853],
};

type SiteImageProps = Omit<ImageProps, "src" | "width" | "height" | "fill"> & {
  src: string;
  mobileCoverHeight?: number;
};

export function SiteImage({
  src,
  quality = 85,
  sizes,
  mobileCoverHeight,
  ...props
}: SiteImageProps) {
  const dimensions = imageDimensions[src.replace("/ss-infra/", "")];
  if (!dimensions) throw new Error("Missing image dimensions for " + src);
  const [width, height] = dimensions;
  const responsiveSizes = mobileCoverHeight
    ? `(max-width: 767px) max(100vw, ${Math.ceil((width / height) * mobileCoverHeight)}px), ${sizes ?? "100vw"}`
    : sizes;

  return (
    <Image
      {...props}
      {...(responsiveSizes ? { sizes: responsiveSizes } : {})}
      src={src}
      width={width}
      height={height}
      quality={quality}
    />
  );
}
