import design from "../../public/frontend-development.png";
import code from "../../public/backend.png";
import cakeshop from "../../public/cakeshop.jpg";
import booking from "../../public/booking.jpg";
import meetingRoom from "../../public/meeting-room.jpg";
import flightBooking from "../../public/flight-booking.jpg";
import barakahfi from "../../public/barakahfi.jpg";

export const siteUrl = "https://nazikdigital.com";
export const cvFileName = "Nazik_Nassar_CV.pdf";

// Formspree endpoint for the contact form (public by design, it only accepts submissions).
export const contactFormUrl = "https://formspree.io/f/xgaykado";

export const YEARS_EXPERIENCE = 8;

// Skills data
const frontEndSkills = [
  "React",
  "JavaScript", 
  "TypeScript",
  "NextJS",
  "Redux",
  "GraphQL",
  "RTK Query",
  "React Native",
  "Zustand / TanStack Query",
  "UI Libraries (Material UI, Fluent UI)",
  "HTML5 / CSS / SCSS",
  "CSS Frameworks (Tailwind, Bootstrap)",
  "i18n (English / Arabic RTL)",
  "Sitecore XM Cloud (Headless CMS)",
  "Performance Optimization",
  "Testing (Jest, React Testing Library, Vitest)"
];

const backEndSkills = [
  "Node.js",
  "Express",
  "NestJS",
  "RESTful APIs",
  "WebSockets (Socket.IO)",
  "API Docs (Swagger / OpenAPI)",
  "Payments (Braintree)",
  "Firebase / Firestore",
  "JWT Authentication",
  "Next.js API Routes",
  "RTK Query",
  "API Integration"
];

const toolsDevOps = [
  "Git & GitHub",
  "CI/CD Pipelines",
  "GitHub Actions",
  "Docker",
  "Monorepos (Turborepo, pnpm)",
  "NPM Package Development",
  "Webpack / Vite",
  "Cloudflare / Vercel / Netlify",
  "Render",
  "Sentry",
  "VS Code",
  "Postman"
];

export const databases = [
  "Firebase Firestore",
  "MongoDB",
  "PostgreSQL (Prisma ORM)",
  "Redis",
  "MySQL",
  "Database Optimization",
  "Query Performance"
];

export const methodologies = [
  "Agile Development",
  "Scrum",
  "Code Reviews",
  "TDD (Test Driven Development)", 
  "Version Control",
  "Documentation",
  "Team Collaboration"
];

// Experience data
export const experienceData = [
  {
    company: "Westay",
    role: "Senior Software Engineer",
    period: "Nov 2025 to Present",
    location: "Dubai, UAE",
    current: true,
    highlights: [
      "Building a luxury B2C & B2B travel booking platform serving premium hotel and destination reservations",
      "Published internal NPM design-system packages (@westayltd/design-tokens, @westayltd/icons) synced across web and React Native",
      "Implemented ISR/CSR hybrid rendering with CDN-cached static shells and live client-side pricing",
      "Delivered full bi-directional i18n (English/Arabic RTL) with locale-based routing"
    ]
  },
  {
    company: "IGT1 Lanka",
    role: "Senior Software Engineer",
    period: "Jan 2025 to Nov 2025",
    location: "Sri Lanka",
    current: false,
    highlights: [
      "Delivered headless CMS solutions using Sitecore XM Cloud for an Industrial Equipment & Energy Management Platform",
      "Architected multi-language content structures and reusable component library across channels",
      "Established front-end development standards and workflows for a greenfield platform"
    ]
  },
  {
    company: "Virtusa",
    role: "Senior Software Engineer",
    period: "Dec 2022 to Jan 2025",
    location: "Sri Lanka",
    current: false,
    highlights: [
      "Built scalable front-end architectures for banking, payroll, booking and record management systems",
      "Reduced application load times by 40% through code-splitting and lazy loading",
      "Mentored junior developers and led code reviews across distributed teams",
      "Transitioned legacy systems to modern React/TypeScript architecture"
    ]
  },
  {
    company: "Kerk Solutions",
    role: "Software Engineer",
    period: "Apr 2018 to Dec 2022",
    location: "Sri Lanka",
    current: false,
    highlights: [
      "Delivered complex insurance platforms covering life, motor, travel and small business coverage",
      "Built responsive UIs for banking and public housing systems using React and AngularJS",
      "Integrated front-end components with RESTful APIs with secure handling of financial data",
      "Collaborated with distributed Agile teams across international client projects"
    ]
  }
];

// Project data
export const projectsData = [
  {
    id: "barakahfi",
    image: barakahfi,
    href: "https://barakahfi.nazikdigital.com/",
    title: "BarakahFi",
    description: "Built solo, end to end, so people can screen stocks for Sharia compliance, work out zakat and track budgets in one place, with live market prices. NestJS API, PostgreSQL, Docker and CI, deployed on Render and Cloudflare.",
    tags: ["#NextJS", "#NestJS", "#TypeScript", "#PostgreSQL"]
  },
  {
    id: "cake-ordering",
    image: cakeshop,
    href: "https://cakieez.nazikdigital.com/",
    title: "Cakieez Cake Shop",
    description: "A full-stack cake shop: customers browse, filter and sort cakes, add to cart and pay with Stripe Checkout (test mode). Server-side pricing, signed webhooks and JWT auth. React on Cloudflare, Node.js and MongoDB API on Render.",
    tags: ["#React", "#Node.js", "#MongoDB", "#Stripe", "#Full-Stack"]
  },
  {
    id: "flight-booking",
    image: flightBooking,
    href: "https://flight-booking-app.nazikdigital.workers.dev",
    title: "SkyBook Flight Booking Platform",
    description: "A full booking flow on real airline data from the Duffel API sandbox: search, seat selection, multi-passenger bookings and a PDF e-ticket. The same backend powers live bookings for carriers like Emirates, Etihad and flydubai. React, TypeScript, Node.js and Express.",
    tags: ["#React", "#TypeScript", "#Node.js", "#Duffel API", "#Full-Stack"]
  },
  {
    id: "hotel-booking",
    image: booking,
    href: "https://bookingsuite.netlify.app/",
    title: "Hotel Booking App",
    description: "Guests see live room availability and prices that change with their dates, then sign in securely and manage their bookings in one flow. Built with React and Firebase.",
    tags: ["#React", "#JavaScript", "#Firebase", "#Booking"]
  },
  {
    id: "news-aggregator",
    image: meetingRoom,
    href: "https://github.com/naziknassar/news-aggregator",
    title: "News Aggregator",
    description: "Readers get articles from several news sources in one clean feed, so they do not have to visit each site. Built with Next.js, TypeScript and REST APIs.",
    tags: ["#TypeScript", "#NextJS", "#React", "#REST API"]
  }
];

// Section ids, in page order. Labels come from the nav texts in i18n.
export const navSections = ["portfolio", "experience", "skills", "contact"];

export const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/nazik-nassar-514a7baa/" },
  { id: "github", label: "GitHub", href: "https://github.com/naziknassar" },
];

export const personalInfo = {
  name: "Nazik Nassar",
  email: "nazik@nazikdigital.com",
  location: "Dubai, UAE",
};

// Ids of the CV highlights, in display order. Texts live in i18n under highlights.<id>.
export const highlightIds = ["years", "loadTime", "isr", "languages", "designSystem", "fullStack"];

// Texts live in i18n under skills.<id>. The first three show in the top row.
export const skillGroups = [
  { id: "frontend", image: design, items: frontEndSkills },
  { id: "backend", image: code, items: backEndSkills },
  { id: "tools", icon: "🛠️", items: toolsDevOps },
  { id: "databases", icon: "🗄️", items: databases },
  { id: "methodologies", icon: "⚡", items: methodologies },
];

// Labels and placeholders live in i18n under contact.form.<name>.
export const contactFields = [
  { name: "name", type: "text", half: true },
  { name: "email", type: "email", half: true },
  { name: "subject", type: "text" },
  { name: "message", type: "textarea" },
];

// Facts used only for the structured data that search engines read.
export const profile = {
  employer: { name: "Westay", url: "https://www.westayuae.com" },
  university: { name: "University of Bedfordshire", country: "GB" },
  certification: "Sitecore XM Cloud Developer Certification",
  address: { city: "Dubai", country: "AE" },
  knowsAbout: [
    "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Sitecore XM Cloud",
    "NestJS", "PostgreSQL", "React Native", "Docker",
    "MongoDB", "Firebase", "Full-Stack Web Development", "Performance Optimization",
    "Enterprise Applications",
  ],
};
