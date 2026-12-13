// All text shown on the site. Components read it through t() in ./index.js.
const en = {
  meta: {
    title: "Nazik Nassar | Senior Software Engineer in Dubai (React & Next.js)",
    shortTitle: "Nazik Nassar | Senior Software Engineer in Dubai",
    description:
      "Senior Software Engineer based in Dubai with 8+ years building enterprise web applications. Expert in React, Next.js and TypeScript, with full-stack work in Node.js and NestJS. Available for freelance and full-time roles in UAE.",
    shortDescription:
      "Senior Software Engineer with 8+ years building enterprise web apps. React, Next.js, TypeScript, Node.js. Based in Dubai, UAE.",
    siteName: "Nazik Nassar Portfolio",
    siteDescription: "Portfolio of Nazik Nassar, Senior Software Engineer based in Dubai.",
    imageAlt: "Nazik Nassar, Senior Software Engineer in Dubai",
    jobTitle: "Senior Software Engineer",
    personDescription:
      "Senior Software Engineer with 8+ years building enterprise web applications using React, Next.js, TypeScript and Node.js.",
    keywords: [
      "Full Stack Developer Dubai",
      "React Developer Dubai",
      "Next.js Developer UAE",
      "Senior Frontend Developer Dubai",
      "TypeScript Developer Dubai",
      "Node.js Developer UAE",
      "Freelance Web Developer Dubai",
      "Hire Developer Dubai",
      "Nazik Nassar",
      "Web Application Developer",
      "JavaScript Engineer Dubai",
      "Sitecore Developer",
    ],
  },

  availability: "Open to senior roles in Dubai or remote",

  nav: {
    brand: "NazikDigital",
    portfolio: "Projects",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    toLightMode: "Switch to light mode",
    toDarkMode: "Switch to dark mode",
  },

  hero: {
    title: "Senior Software Engineer",
    stack: "React, Next.js and TypeScript",
    subtitle: "Turning complex problems into clean, scalable products.",
    description:
      "Based in Dubai, building web apps across travel, fintech and e-commerce. Currently working on a luxury travel platform used by real customers. I care about the full picture, from the UI to the API.",
    viewProjects: "View Projects",
    downloadCv: "Download CV",
  },

  highlights: {
    title: "Career Highlights",
    years: {
      metric: "{years}+",
      description: "Years building enterprise web apps at 4 companies across Sri Lanka and the UAE.",
    },
    loadTime: {
      metric: "40%",
      description: "Faster page loads at Virtusa, through code-splitting and lazy loading.",
    },
    isr: {
      metric: "ISR",
      description:
        "Implemented Incremental Static Regeneration on the Westay hotel detail page, which improved loading time.",
    },
    languages: {
      metric: "EN + AR",
      description: "Shipped full English and Arabic (RTL) support with locale-based routing at Westay.",
    },
    designSystem: {
      metric: "NPM",
      description:
        "Published internal design-system packages (design tokens and icons) used across web and React Native at Westay.",
    },
    fullStack: {
      metric: "Full-stack",
      description:
        "Built and deployed BarakahFi end to end: NestJS API, PostgreSQL, Docker and CI, live on Render and Cloudflare.",
    },
  },

  portfolio: {
    title: "Portfolio",
    subtitle:
      "A collection of web applications showcasing modern development practices, full-stack capabilities, and user-centered design. Each project demonstrates different aspects of web development from booking systems to e-commerce solutions.",
  },

  experience: {
    title: "Professional Experience",
    subtitle:
      "{years} years of progressive experience building enterprise and consumer products across travel, fintech, and e-commerce.",
    current: "Current",
  },

  skills: {
    title: "Technical Skills",
    subtitle: "Comprehensive expertise across the full stack development lifecycle",
    frontend: {
      title: "Frontend Development",
      description: "Modern user interfaces with React ecosystem and responsive design",
      subtitle: "Technologies I use",
    },
    backend: {
      title: "Backend Development",
      description: "Scalable server-side solutions and API development",
      subtitle: "Technologies I use",
    },
    tools: {
      title: "Tools & DevOps",
      description: "Development tools and deployment pipelines",
      subtitle: "Tools I use",
    },
    databases: {
      title: "Database Technologies",
      description: "Data storage and optimization solutions",
      subtitle: "Databases I use",
    },
    methodologies: {
      title: "Methodologies",
      description: "Development practices and team collaboration",
      subtitle: "Approaches I follow",
    },
  },

  contact: {
    title: "Let's Work Together",
    subtitle: "Ready to bring your project to life? Get in touch and let's discuss how I can help.",
    linkedin: "Message me on LinkedIn",
    timezone: "Based in Dubai (GMT+4). Or send a note with the form below.",
    form: {
      name: { label: "Your Name", placeholder: "John Doe" },
      email: { label: "Email Address", placeholder: "john@example.com" },
      subject: { label: "Subject", placeholder: "Project Discussion" },
      message: { label: "Message", placeholder: "Tell me about your project..." },
      submit: "Send Message",
      sending: "Sending...",
      success: "Thank you! Your message has been sent successfully. I'll get back to you soon!",
      error: "Failed to send message. Please try again.",
      network: "Network error. Please check your connection and try again.",
      errors: {
        name: "Please enter your name (at least 2 characters).",
        email: "Please enter a valid email address.",
        subject: "Please add a short subject (at least 3 characters).",
        messageMin: "Please write at least 10 characters.",
        messageMax: "Please keep your message under {max} characters.",
      },
    },
  },

  footer: {
    quickLinks: "Quick Links",
    getInTouch: "Get In Touch",
    tagline: "Open to new opportunities and collaborations",
    copyright: "© {year} {name}. Built with Next.js & Tailwind CSS",
  },
};

export default en;
