import "./globals.css";
import { Inter } from "next/font/google";
import { personalInfo, profile, servicesData, siteUrl, socialLinks } from "./data/constants";
import { t } from "./i18n";
import { themeInitScript } from "./lib/theme";

const inter = Inter({ subsets: ["latin"] });

const OG_IMAGE = "/og-image.png";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: t("meta.title"),
  description: t("meta.description"),
  keywords: t("meta.keywords"),
  authors: [{ name: personalInfo.name, url: siteUrl }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  alternates: { canonical: siteUrl },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: t("meta.shortTitle"),
    description: t("meta.shortDescription"),
    url: siteUrl,
    siteName: t("meta.siteName"),
    locale: "en_US",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: t("meta.imageAlt") }],
  },
  twitter: {
    card: "summary_large_image",
    title: t("meta.shortTitle"),
    description: t("meta.shortDescription"),
    images: [OG_IMAGE],
  },
};

const serviceTypes = () => servicesData.map(({ id }) => t(`services.items.${id}.title`));

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: t("meta.jobTitle"),
    description: t("meta.personDescription"),
    url: siteUrl,
    image: `${siteUrl}${OG_IMAGE}`,
    email: personalInfo.email,
    sameAs: socialLinks.map(({ href }) => href),
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.address.city,
      addressCountry: profile.address.country,
    },
    worksFor: { "@type": "Organization", ...profile.employer },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.university.name,
      address: { "@type": "PostalAddress", addressCountry: profile.university.country },
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: profile.certification,
      credentialCategory: "Professional Certification",
    },
    knowsAbout: profile.knowsAbout,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: t("meta.siteName"),
    url: siteUrl,
    description: t("meta.siteDescription"),
    author: { "@type": "Person", name: personalInfo.name },
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: t("meta.siteName"),
    url: siteUrl,
    description: t("meta.siteDescription"),
    founder: { "@type": "Person", name: personalInfo.name },
    areaServed: [{ "@type": "Country", name: "United Arab Emirates" }, "Worldwide"],
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.address.city,
      addressCountry: profile.address.country,
    },
    knowsAbout: serviceTypes(),
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {structuredData.map((data) => (
          <script
            key={data["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
      </head>
      <body className={`${inter.className} bg-white text-black dark:bg-gray-900 dark:text-white`}>{children}</body>
    </html>
  );
}
