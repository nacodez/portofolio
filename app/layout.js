import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://portfolio.nazikdigital.workers.dev";
const title = "Nazik Nassar | Senior Full-Stack Developer in Dubai — React & Next.js";
const shortTitle = "Nazik Nassar | Senior Full-Stack Developer in Dubai";
const shortDescription = "Senior Full-Stack Developer with 8+ years building enterprise web apps. React, Next.js, TypeScript, Node.js. Based in Dubai, UAE.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: "Senior Full-Stack Developer based in Dubai with 8+ years building enterprise web applications. Expert in React, Next.js, TypeScript and Node.js. Available for freelance and full-time roles in UAE.",
  keywords: [
    "Full Stack Developer Dubai", "React Developer Dubai", "Next.js Developer UAE",
    "Senior Frontend Developer Dubai", "TypeScript Developer Dubai", "Node.js Developer UAE",
    "Freelance Web Developer Dubai", "Hire Developer Dubai", "Nazik Nassar",
    "Web Application Developer", "JavaScript Engineer Dubai", "Sitecore Developer"
  ],
  authors: [{ name: "Nazik Nassar", url: siteUrl }],
  creator: "Nazik Nassar",
  publisher: "Nazik Nassar",
  alternates: { canonical: siteUrl },
  icons: { icon: { url: "/favicon.jpeg", type: "image/jpeg", sizes: "32x32" } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: shortTitle,
    description: shortDescription,
    url: siteUrl,
    siteName: "Nazik Nassar — Portfolio",
    locale: "en_US",
    type: "website",
    images: [{ url: "/favicon.png", width: 1200, height: 630, alt: "Nazik Nassar — Senior Full-Stack Developer in Dubai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: shortTitle,
    description: shortDescription,
    images: ["/favicon.png"],
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Nazik Nassar",
    "jobTitle": "Senior Full-Stack Developer",
    "description": "Senior Full-Stack Developer with 8+ years building enterprise web applications using React, Next.js, TypeScript and Node.js.",
    "url": "https://portfolio.nazikdigital.workers.dev",
    "image": "https://portfolio.nazikdigital.workers.dev/favicon.png",
    "email": "naziknassar@gmail.com",
    "sameAs": [
      "https://www.linkedin.com/in/nazik-nassar-514a7baa/",
      "https://github.com/Nacodez"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Dubai",
      "addressCountry": "AE"
    },
    "worksFor": {
      "@type": "Organization",
      "name": "Westay",
      "url": "https://www.westayuae.com"
    },
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "University of Bedfordshire",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "GB"
      }
    },
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "name": "Sitecore XM Cloud Developer Certification",
      "credentialCategory": "Professional Certification"
    },
    "knowsAbout": [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Sitecore XM Cloud",
      "MongoDB",
      "Firebase",
      "Full-Stack Web Development",
      "Performance Optimization",
      "Enterprise Applications"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Nazik Nassar — Portfolio",
    "url": "https://portfolio.nazikdigital.workers.dev",
    "description": "Portfolio of Nazik Nassar, Senior Full-Stack Developer based in Dubai.",
    "author": {
      "@type": "Person",
      "name": "Nazik Nassar"
    }
  }
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {structuredData.map((data) => (
          <script
            key={data["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
