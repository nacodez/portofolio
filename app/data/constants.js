// Skills data
export const frontEndSkills = [
  "React",
  "JavaScript", 
  "TypeScript",
  "NextJS",
  "Redux",
  "GraphQL",
  "RTK Query",
  "UI Libraries (Material UI, Fluent UI)",
  "CSS Frameworks (Tailwind, Bootstrap)",
  "Testing (Jest)"
];

export const backEndSkills = [
  "Node.js",
  "RESTful APIs",
  "Firebase / Firestore",
  "JWT Authentication",
  "Next.js API Routes",
  "RTK Query",
  "API Integration"
];

export const toolsDevOps = [
  "Git & GitHub",
  "CI/CD Pipelines",
  "NPM Package Development",
  "Webpack / Vite",
  "Cloudflare / Vercel / Netlify",
  "VS Code",
  "Postman"
];

export const databases = [
  "Firebase Firestore",
  "MongoDB",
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
    period: "Nov 2025 – Present",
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
    period: "Jan 2025 – Nov 2025",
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
    period: "Dec 2022 – Jan 2025",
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
    period: "Apr 2018 – Dec 2022",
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
    href: "https://barakahfi.nazikdigital.workers.dev/",
    title: "BarakahFi",
    description: "Sharia-compliant finance app: halal stock screener, zakat calculator, portfolio tracking and budgets. Personal finance that respects your faith, with live market prices",
    tags: ["#NextJS", "#NestJS", "#TypeScript", "#PostgreSQL"]
  },
  {
    id: "flight-booking",
    href: "https://flight-booking-app.nazikdigital.workers.dev",
    title: "SkyBook Flight Booking Platform",
    description: "Built this to show what I can bring to aviation tech, and it's not far from what I've already shipped at previous clients. Runs on the Duffel API sandbox with real flight data and real airline codes, the same backend powering live bookings for Emirates, Etihad, flydubai and hundreds of other carriers worldwide. React 18 and TypeScript on the frontend, Node.js with Express on the backend, full booking flow with seat selection, multi-passenger support and PDF e-ticket download.",
    tags: ["#React", "#TypeScript", "#Node.js", "#Duffel API", "#Full-Stack"]
  },
  {
    id: "hotel-booking",
    href: "https://bookingsuite.netlify.app/",
    title: "Hotel Booking App",
    description: "A hotel booking platform built with React featuring real-time room availability, secure user authentication, dynamic pricing, and a complete booking management flow.",
    tags: ["#React", "#JavaScript", "#Firebase", "#Booking"]
  },
  {
    id: "news-aggregator",
    href: "https://github.com/nacodez/news-aggregator",
    title: "News Aggregator",
    description: "TypeScript web application that pulls articles from multiple news sources and presents them in a clean, readable format. Built with Next.js and REST API integration.",
    tags: ["#TypeScript", "#NextJS", "#React", "#REST API"]
  },
  {
    id: "cake-ordering",
    href: "https://github.com/nacodez/ecommerce-production",
    title: "Cake Ordering Platform",
    description: "Production e-commerce platform built for a real client — Cakes n' Sprinkles. Features product browsing, custom order management, and a complete checkout experience.",
    tags: ["#React", "#JavaScript", "#E-commerce", "#Client Work"]
  }
];

// Navigation links
export const navigationLinks = [
  { id: 'experience', label: 'Professional Experience' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'portfolio', label: 'Portfolio Projects' }, 
  { id: 'contact', label: 'Contact' }
];

// Social links
export const socialLinks = [
  {
    href: "https://www.linkedin.com/in/nazik-nassar-514a7baa/",
    icon: "AiFillLinkedin",
    label: "LinkedIn"
  },
  {
    href: "https://github.com/Nacodez", 
    icon: "AiFillGithub",
    label: "GitHub"
  }
];

// Personal information
export const personalInfo = {
  name: "Nazik Nassar",
  title: "Full-Stack Developer — React, Next.js & Node.js",
  subtitle: "8 years turning complex problems into clean, scalable products.",
  location: "Dubai, UAE",
  experience: "8+ Years Experience",
  description: "Based in Dubai with 8 years of experience across travel, fintech, and e-commerce. Currently building a luxury travel platform used by real customers. I care about the full picture — from the UI a user touches to the API behind it."
};
