// All text shown on the site. Components read it through t() in ./index.js.
const en = {
  meta: {
    title: "Nazik Nassar | Freelance React & Next.js Developer, Dubai",
    shortTitle: "Nazik Nassar | React & Next.js Developer in Dubai",
    description:
      "Senior React, Next.js and TypeScript developer in Dubai with 9+ years' experience. Available for freelance websites, online shops and Stripe payments.",
    shortDescription:
      "Senior React and Next.js developer in Dubai, 9+ years' experience. Freelance websites, online shops and web apps.",
    siteName: "NazikDigital",
    siteDescription: "Freelance web development by Nazik Nassar in Dubai: websites, online shops and web apps.",
    imageAlt: "Nazik Nassar, React and Next.js developer in Dubai",
    jobTitle: "Senior Software Engineer",
    personDescription:
      "Senior Software Engineer with 9+ years building web applications with React, Next.js, TypeScript and Node.js. Available for freelance projects in Dubai and remotely.",
    keywords: [
      "Freelance Web Developer Dubai",
      "React Developer Dubai",
      "Next.js Developer Dubai",
      "Hire React Developer UAE",
      "E-commerce Developer Dubai",
      "Stripe Integration Developer",
      "TypeScript Developer Dubai",
      "Full Stack Developer Dubai",
      "Node.js Developer UAE",
      "NazikDigital",
      "Nazik Nassar",
    ],
  },

  availability: "Available for freelance projects and senior roles",

  nav: {
    brand: "NazikDigital",
    portfolio: "Projects",
    services: "Hire me",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    darkMode: "Dark mode",
    light: "Light",
    dark: "Dark",
  },

  hero: {
    title: "Senior React & Next.js Developer",
    stack: "Freelance websites, online shops and web apps",
    subtitle: "I build fast, reliable websites and web apps for businesses in Dubai and beyond.",
    description:
      "{years}+ years across travel, fintech and e-commerce, currently on a luxury travel platform used by real customers. I handle the full picture, from the screen to the API and the payments.",
    hireMe: "Hire me",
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
    title: "Selected work",
    subtitle: "Each project shows the problem it solves, what I built and the result.",
    labels: {
      problem: "The problem",
      built: "What I built",
      result: "Result",
    },
  },

  services: {
    title: "Work with me",
    subtitle: "Clear scope, a fixed quote before work starts, and one person responsible from design to launch.",
    from: "From {price}",
    custom: "Custom quote",
    cta: "Get a quote",
    ctaFor: "Get a quote for {service}",
    note: "Starting prices in US dollars. Final price depends on the scope we agree.",
    items: {
      website: {
        title: "Business website",
        time: "1 to 2 weeks",
        description: "A fast, mobile-friendly Next.js site of up to 5 pages, with SEO basics and a contact form.",
      },
      shop: {
        title: "Online shop with Stripe",
        time: "3 to 4 weeks",
        description:
          "Product catalogue, cart, customer accounts, an admin area and secure card payments, like the Cakieez shop above.",
      },
      rescue: {
        title: "React app rescue",
        time: "3 to 5 days",
        description: "A code review and fixes for a React app that is slow, buggy or hard to change.",
      },
      custom: {
        title: "Custom web app",
        time: "Quote after a free call",
        description: "Dashboards, booking systems and API work. We agree the scope and price after a short call.",
      },
    },
  },

  experience: {
    title: "Professional Experience",
    subtitle:
      "{years}+ years of experience building enterprise and consumer products across travel, fintech, and e-commerce.",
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
    tagline: "Available for freelance projects and new roles",
    copyright: "© {year} {name}. Built with Next.js & Tailwind CSS",
  },
};

export default en;
