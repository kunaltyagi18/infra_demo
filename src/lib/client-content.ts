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
    id: "residential-interiors",
    name: "Residential Interiors",
    category: "Interiors",
    image: "service-residential-interiors.png",
    project: "project-residential-interiors.jpg",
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
    "Lohum Cleantech",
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
