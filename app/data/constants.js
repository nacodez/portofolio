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

export const YEARS_EXPERIENCE = 9;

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
  "Payments (Stripe)",
  "Firebase / Firestore",
  "JWT Authentication",
  "Next.js API Routes",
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
  "Cloudflare / Netlify",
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

// Project data. problem / built / result are shown on each card, so they must stay factual.
export const projectsData = [
  {
    id: "barakahfi",
    image: barakahfi,
    href: "https://barakahfi.nazikdigital.com/",
    title: "BarakahFi",
    problem: "Muslim investors had no single place to check a stock for Sharia compliance, work out zakat and manage a budget.",
    built: "A full product built solo: Sharia stock screening, a zakat calculator, budgets and live market prices. NestJS API, PostgreSQL, Docker and CI.",
    result: "Live in production on Render and Cloudflare, with an automated CI pipeline.",
    tags: ["#NextJS", "#NestJS", "#TypeScript", "#PostgreSQL"]
  },
  {
    id: "cake-ordering",
    image: cakeshop,
    href: "https://cakieez.nazikdigital.com/",
    title: "Cakieez Cake Shop",
    problem: "A small cake shop needed online orders and card payments, without trusting the browser with prices.",
    built: "Browse, filter and sort, cart, customer accounts, an admin area and Stripe Checkout in test mode. Prices come from the database and payments are confirmed by a signed webhook.",
    result: "The product list loads 2.6 KB instead of 48.9 MB, and each photo shrinks from 1.49 MB to 24 KB.",
    tags: ["#React", "#Node.js", "#MongoDB", "#Stripe", "#Full-Stack"]
  },
  {
    id: "flight-booking",
    image: flightBooking,
    href: "https://flight-booking-app.nazikdigital.workers.dev",
    title: "SkyBook Flight Booking Platform",
    problem: "Travellers want to search flights, choose seats and get a ticket in one smooth flow.",
    built: "Search, seat selection, multi-passenger bookings and a PDF e-ticket on real airline data from the Duffel API sandbox. React, TypeScript, Node.js and Express.",
    result: "Runs on the same booking API that powers live bookings for carriers like Emirates, Etihad and flydubai.",
    tags: ["#React", "#TypeScript", "#Node.js", "#Duffel API", "#Full-Stack"]
  },
  {
    id: "hotel-booking",
    image: booking,
    href: "https://bookingsuite.netlify.app/",
    title: "Hotel Booking App",
    problem: "Guests need to see which rooms are free for their dates and manage bookings without calling the hotel.",
    built: "Live room availability and prices that change with the dates, secure sign-in and a page to manage bookings. React and Firebase.",
    result: "A complete flow from search to a managed reservation, live on Netlify.",
    tags: ["#React", "#JavaScript", "#Firebase", "#Booking"]
  },
  {
    id: "news-aggregator",
    image: meetingRoom,
    href: "https://github.com/naziknassar/news-aggregator",
    title: "News Aggregator",
    problem: "Readers have to visit several news sites to follow one story.",
    built: "One clean feed that pulls articles from several news sources. Next.js, TypeScript and REST APIs.",
    result: "Open source on GitHub, so the code can be reviewed.",
    tags: ["#TypeScript", "#NextJS", "#React", "#REST API"]
  }
];

// Services shown in "Work with me". Texts live in i18n under services.items.<id>.
// priceFrom is a starting price in PRICE_CURRENCY; null means "custom quote". Set your own prices here.
export const PRICE_CURRENCY = "USD";
export const servicesData = [
  { id: "website", priceFrom: 500 },
  { id: "shop", priceFrom: 1200 },
  { id: "rescue", priceFrom: 250 },
  { id: "custom", priceFrom: null },
];

// Section ids, in page order. Labels come from the nav texts in i18n.
export const navSections = ["portfolio", "services", "experience", "skills", "contact"];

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
