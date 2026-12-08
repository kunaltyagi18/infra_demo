export const brand = "S S INFRA";
export const media = (file: string) => "/ss-infra/" + file;
export const phone = "+91 8796913228";
export const call = "tel:+918796913228";
export const whatsapp = `https://wa.me/${phone.replace(/\D/g, "")}`;
export const email = "contact@ssiinfra.com";
export const address = "Faridabad, Haryana – 121009";
export const hours = "Mon – Sat 09:00 – 18:00 hrs, Sunday – CLOSED";
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Faridabad, Haryana 121009");
export const enquiryEndpoint = "https://email-58kr.onrender.com/mail/ssinfra";

export const description =
  "S S INFRA is a construction and interiors firm based in Faridabad, Haryana, established in 2014.";

export const residentialInteriorProject = {
  id: "residential-interiors",
  name: "Residential Interiors",
  cover: "projects/residential-interiors/arched-mural-cover.webp",
  galleryHref: "/photos?project=residential-interiors#gallery",
  photos: [
    ["living-room-balcony", "Living room facing the balcony", "Interiors"],
    ["galley-kitchen", "Galley kitchen with built-in cabinetry", "Interiors"],
    ["curved-ceiling", "Curved ceiling and balcony glazing", "Interiors"],
    ["vanity", "Vanity with a vessel basin and lit shelving", "Interiors"],
    ["wardrobes-and-flooring", "Built-in wardrobes and herringbone flooring", "Interiors"],
    ["living-room-reverse", "Living room from the balcony side", "Interiors"],
    ["marble-feature-wall", "Marble feature wall and timber slats", "Interiors"],
    ["glass-shower", "Bathroom with a glass shower enclosure", "Interiors"],
    ["wardrobe-wall", "Fitted wardrobe wall", "Interiors"],
    ["balcony-facing-room", "Room with full-height balcony glazing", "Interiors"],
    ["herringbone-flooring", "Herringbone flooring and white wall panelling", "Interiors"],
  ],
} as const;

export const services = [
  {
    id: "residential-construction",
    name: "Residential Construction",
    category: "Construction",
    image: "service-residential.jpg",
    project: "project-residential.jpg",
    description:
      "From single-family homes and villas to apartment complexes, S S INFRA designs for comfort and functionality, with an emphasis on natural light and ventilation.",
  },
  {
    id: "commercial-construction",
    name: "Commercial Construction",
    category: "Construction",
    image: "service-commercial.jpg",
    project: "project-commercial.jpg",
    description:
      "Shopping malls, office buildings and retail outlets with practical layouts that support day-to-day operations and adapt to business needs.",
  },
  {
    id: "institutional-construction",
    name: "Institutional Construction",
    category: "Construction",
    image: "service-institutional.jpg",
    project: "project-institutional.jpg",
    description:
      "Schools, hospitals and other institutional buildings designed around safety, functionality and the needs of the people who use them.",
  },
  {
    id: "industrial-construction",
    name: "Industrial Construction",
    category: "Construction",
    image: "service-industrial.jpg",
    project: "project-industrial.jpg",
    description:
      "Factories and warehouses built around operational efficiency, with durable materials and energy-efficient systems.",
  },
  {
    id: "office-interiors",
    name: "Office Interiors",
    category: "Interiors",
    image: "service-office.jpg",
    project: "project-office.jpg",
    description:
      "Open workspaces and executive offices with ergonomic layouts, furnishings and finishes tailored to the organisation.",
  },
  {
    id: residentialInteriorProject.id,
    name: residentialInteriorProject.name,
    category: "Interiors",
    image: "service-residential-interiors.png",
    project: residentialInteriorProject.cover,
    description:
      "Living rooms and bedrooms that reflect how clients live, with carefully selected materials and practical storage.",
  },
  {
    id: "institutional-interiors",
    name: "Institutional Interiors",
    category: "Interiors",
    image: "service-institutional-interiors.jpg",
    project: "project-institutional-interiors.jpg",
    description:
      "Durable, functional interiors for schools, colleges and other institutions, from libraries to lecture halls.",
  },
] as const;

export const lohumProject = {
  id: "lohum",
  name: "Lohum Cleantech",
  cover: "projects/lohum/office-cover.webp",
  galleryHref: "/photos?project=lohum#gallery",
  photos: [
    ["lounge", "Furnished lounge", "Interiors"],
    ["room-finishes", "Room finishes and fitted cabinet", "Interiors"],
    ["finished-corridor", "Corridor with wood-look flooring", "Interiors"],
    ["joinery", "Fitted desk and storage", "Interiors"],
    ["workspace-fitout", "Workspace fit-out", "Interiors"],
    ["corridor-fitout", "Corridor during fit-out", "Interiors"],
    ["ceiling-installation", "Ceiling installation in progress", "Interiors"],
    ["early-site-interior", "Building interior during site work", "Construction"],
    ["exterior-site", "Exterior site preparation", "Construction"],
  ],
} as const;

export const constructionProgressGallery = {
  id: "construction-progress",
  name: "Construction Progress",
  photos: [
    ["site-setting-out", "Site layout markings", "Construction"],
    ["foundation-excavation", "Foundation excavation", "Construction"],
    ["foundation-concrete", "Concrete work at foundation level", "Construction"],
    ["foundation-reinforcement", "Foundation reinforcement grid", "Construction"],
    ["steel-grid-detail", "Steel reinforcement and column starter bars", "Construction"],
    ["concrete-frame", "Concrete frame and column formwork", "Construction"],
    ["upper-floor-formwork", "Formwork and temporary supports for the upper floor", "Construction"],
    ["structure-overview", "Elevated view of the structure under construction", "Construction"],
    ["upper-slab-reinforcement", "Steel reinforcement for the upper slab", "Construction"],
  ],
} as const;

export const msStructureGallery = {
  id: "ms-structure",
  name: "MS Structure",
  photos: [
    ["rooftop-overview", null, "Construction"],
    ["exposed-steel-arches", "Exposed steel arches", "Construction"],
    ["steel-frame-and-roof-services", "Steel frame beside roof services", "Construction"],
    ["painted-steel-frame", "Painted steel frame beside solar panels", "Construction"],
    ["frame-along-panel-rows", "Side view along the solar panel rows", "Construction"],
    ["completed-canopy-and-solar-panels", "Covered canopy beside solar panels", "Construction"],
    ["canopy-arch-detail", "Canopy arch and support column", "Construction"],
    ["canopy-side-elevation", "Side elevation of the rooftop canopy", "Construction"],
    ["canopy-from-neighbouring-roof", "Canopy viewed from the neighbouring roof", "Construction"],
  ],
} as const;

export const clients = [
  [
    "Godrej & Boyce",
    "client-logos/godrej.webp",
    "Appliances, furniture, industrial products and security systems.",
  ],
  [
    "Birla Vidya Niketan School",
    "client-logos/birla.webp",
    "School education with a focus on holistic development.",
  ],
  [
    "Doon Bharti Public School",
    "client-logos/doon.webp",
    "School education with an emphasis on modern teaching methods.",
  ],
  ["Jaypee Knit Fab", "client-logos/jaypee.webp", "Knit fabric manufacturing."],
  ["Akemi MFC Pvt Ltd", "akemi.jpg", "Furniture and construction solutions."],
  [
    lohumProject.name,
    "client-logos/lohum.webp",
    "Battery material recycling, repurposing and refining.",
  ],
  [
    "MAX Healthcare",
    "client-logos/max-healthcare.webp",
    "Hospitals, diagnostics and home healthcare.",
  ],
  ["Reliance Retail", "client-logos/reliance.webp", "Retail operations across India."],
  [
    "Kewaunee",
    "client-logos/kewaunee.webp",
    "Laboratory furniture and modular scientific workspaces.",
  ],
] as const;

export const leadership = [
  {
    name: "Sameer K Sher",
    role: "Chief Executive Officer",
    bioLead: "With a Commerce background and",
    experience: "over 20 years of expertise in Business Development",
    bioDetail: ", he builds partnerships and guides business growth.",
  },
  {
    name: "Sushil Sher",
    role: "Head of Civil Projects",
    bioLead: "A civil engineer with",
    experience: "40+ years in the construction industry",
    bioDetail: ", he oversees large-scale infrastructure projects.",
  },
  {
    name: "Saleem Khan",
    role: "Head of Interiors",
    bioLead: "A Delhi University graduate with",
    experience: "12+ years of experience in interiors",
    bioDetail: ", he leads the interiors team.",
  },
];
