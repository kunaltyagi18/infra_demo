export const brand = "S S INFRA";
export const media = (file: string) => "/ss-infra/" + file;
export const phone = "+91 8796913228";
export const call = "tel:+918796913228";
export const email = "contact@ssiinfra.com";
export const address = "Faridabad, Haryana – 121009";
export const hours = "Monday to Saturday, 9:00 AM – 6:00 PM";
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Faridabad, Haryana 121009");
export const enquiryEndpoint = "https://email-58kr.onrender.com/mail/ssinfra";

export const description =
  "S S INFRA is a construction and interior design firm based in Faridabad, Haryana, established in 2014.";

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
    "godrej.jpg",
    "Appliances, furniture, industrial products and security systems.",
  ],
  [
    "Birla Vidya Niketan School",
    "birla.jpg",
    "School education with a focus on holistic development.",
  ],
  [
    "Doon Bharti Public School",
    "doon.jpg",
    "School education with an emphasis on modern teaching methods.",
  ],
  ["Jaypee Knit Fab", "jaypee.jpg", "Knit fabric manufacturing."],
  ["Akemi MFC Pvt Ltd", "akemi.jpg", "Furniture and construction solutions."],
  ["Lohum Cleantech", "lohum.jpg", "Battery material recycling, repurposing and refining."],
  ["MAX Healthcare", "max-healthcare.jpg", "Hospitals, diagnostics and home healthcare."],
  ["Reliance Retail", "reliance.jpg", "Retail operations across India."],
  ["Kewaunee", "kewaunee.jpg", "Laboratory furniture and modular scientific workspaces."],
] as const;

export const leadership = [
  {
    name: "Sameer Sher",
    role: "Chief Executive Officer",
    image: "leadership/sameer-sher-portrait.png",
    bioLead:
      "A visionary leader and dynamic entrepreneur, Sameer Sher leads S S INFRA as its CEO. With a Commerce background and",
    experience: "over 20 years of expertise in Business Development",
    bioDetail:
      ", Sameer excels in identifying growth opportunities, fostering strategic partnerships, and ensuring sustainable business expansion. His keen business acumen and relentless dedication have been instrumental in positioning S S INFRA as a trusted name in the construction industry.",
  },
  {
    name: "Sushil Sher",
    role: "Head of Civil Projects",
    image: "leadership/sushil-sher.png",
    bioLead:
      "Sushil Sher, our Head of Civil Projects, is a seasoned Civil Engineer with an illustrious career spanning",
    experience: "40+ years in the construction industry",
    bioDetail:
      ". His vast knowledge and hands-on experience in executing large-scale infrastructure projects make him a cornerstone of S S INFRA’s operations. Sushil’s commitment to precision, quality, and innovation has set the benchmark for excellence in every project he oversees.",
  },
  {
    name: "Saleem Khan",
    role: "Head of Interiors",
    image: "leadership/saleem-khan.png",
    bioLead:
      "Saleem Khan leads our interiors division with unmatched creativity and expertise. A graduate of Delhi University, he brings",
    experience: "12+ years of experience in the interior design industry",
    bioDetail:
      ", specializing in transforming spaces into functional and aesthetically pleasing environments. His attention to detail and ability to tailor designs to client needs have earned him accolades and loyal clients over the years.",
  },
];
