import Image, { type ImageProps } from "next/image";

const imageDimensions: Record<string, readonly [number, number]> = {
  "about.jpg": [2000, 1333],
  "akemi.jpg": [200, 200],
  "archive/commercial-frame.webp": [500, 500],
  "archive/industrial-frame.webp": [601, 400],
  "archive/institutional-frame.webp": [500, 500],
  "archive/interior-fitout.webp": [600, 400],
  "archive/residential-frame.webp": [1632, 1224],
  "archive/residential-interior.webp": [1152, 648],
  "archive/site-technical.webp": [1920, 1080],
  "birla.jpg": [225, 225],
  "client-logos/birla.webp": [172, 217],
  "client-logos/doon.webp": [253, 303],
  "client-logos/godrej.webp": [600, 114],
  "client-logos/jaypee.webp": [200, 112],
  "client-logos/kewaunee.webp": [200, 157],
  "client-logos/lohum.webp": [268, 56],
  "client-logos/max-healthcare.webp": [413, 135],
  "client-logos/reliance.webp": [477, 238],
  "client-source/commercial-facade.webp": [2200, 1467],
  "client-source/construction-skyline.webp": [1920, 1010],
  "client-source/home-construction.webp": [2119, 1415],
  "client-source/industrial-in-progress.webp": [601, 400],
  "client-source/interior-design.webp": [1152, 648],
  "client-source/project-exterior.webp": [1171, 540],
  "client-source/project-planning.webp": [1170, 544],
  "client-source/residential-in-progress.webp": [1632, 1224],
  "client-source/saleem-khan.webp": [595, 1040],
  "client-source/sameer-sher.webp": [591, 771],
  "client-source/services-construction.webp": [1920, 1080],
  "client-source/site-survey.webp": [1920, 588],
  "client-source/sushil-sher.webp": [695, 664],
  "doon.jpg": [268, 326],
  "godrej.jpg": [640, 480],
  "hero.jpg": [1284, 604],
  "jaypee.jpg": [200, 200],
  "kewaunee.jpg": [200, 200],
  "lohum.jpg": [286, 274],
  "max-healthcare.jpg": [554, 554],
  "page-hero.jpg": [1284, 650],
  "project-commercial.jpg": [678, 452],
  "project-industrial.jpg": [1966, 1313],
  "project-institutional-interiors.jpg": [683, 449],
  "project-institutional.jpg": [5632, 3184],
  "project-office.jpg": [960, 640],
  "project-residential-interiors.jpg": [2048, 1152],
  "project-residential.jpg": [3024, 4032],
  "reliance.jpg": [1250, 834],
  "s-s-infra-white-mark.png": [320, 301],
  "sameer-sher.jpg": [591, 771],
  "service-commercial.jpg": [528, 793],
  "service-industrial.jpg": [682, 449],
  "service-institutional-interiors.jpg": [600, 405],
  "service-institutional.jpg": [601, 401],
  "service-office.jpg": [612, 408],
  "service-residential-interiors.png": [2560, 1707],
  "service-residential.jpg": [793, 529],
  "sushil-sher.png": [695, 664],
  "work-visuals/about-blue-glass-towers.webp": [1254, 1254],
  "work-visuals/about-facade-reference.webp": [734, 583],
  "work-visuals/about-meeting-room-reference.webp": [324, 398],
  "work-visuals/about-studio.webp": [1774, 887],
  "work-visuals/capabilities-workplace.webp": [2172, 724],
  "work-visuals/clients-facade.webp": [1672, 941],
  "work-visuals/commercial-dusk-hero.jpg": [3840, 2160],
  "work-visuals/commercial-facade-hero.webp": [1265, 824],
  "work-visuals/comparison-campus.webp": [1920, 1280],
  "work-visuals/comparison-residential.webp": [1920, 1277],
  "work-visuals/company-planning.webp": [1536, 1024],
  "work-visuals/construction-example.webp": [2172, 724],
  "work-visuals/consultation-materials.webp": [1672, 941],
  "work-visuals/daylight-commercial-hero.webp": [1448, 1086],
  "work-visuals/contact-entrance.webp": [2172, 724],
  "work-visuals/enquiry-dining-room.webp": [1122, 1402],
  "work-visuals/faq-limestone-architecture.webp": [1122, 1402],
  "work-visuals/gallery-colonnade.webp": [2172, 724],
  "work-visuals/home-lobby.webp": [1672, 941],
  "work-visuals/interior-example.webp": [1774, 887],
  "work-visuals/interior-services.webp": [1536, 1024],
  "work-visuals/office-detail.webp": [1254, 1254],
  "work-visuals/office-fitout.webp": [1672, 941],
  "work-visuals/planning-detail.webp": [1774, 887],
  "work-visuals/projects-stonework.webp": [2172, 724],
  "work-visuals/residential-fitout.webp": [1672, 941],
  "work-visuals/sector-site.webp": [1672, 941],
  "work-visuals/service-site.webp": [2172, 724],
  "work-visuals/services-civil-arch.webp": [3840, 2520],
  "work-visuals/services-civil-detail.webp": [1280, 960],
  "work-visuals/services-construction-reference.webp": [750, 319],
  "work-visuals/services-interior-arch.webp": [3840, 2520],
  "work-visuals/services-interior-detail.webp": [1280, 960],
  "work-visuals/services-interior-reference.webp": [743, 319],
  "work-visuals/services-interiors-lounge.webp": [1280, 960],
  "work-visuals/services-portico.webp": [2172, 724],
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
