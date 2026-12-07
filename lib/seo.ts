import type { Metadata } from "next"
import { profile, projects, skills } from "@/lib/content"

const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://die-niang.vercel.app")

if (!["https:", "http:"].includes(configuredUrl.protocol) || configuredUrl.username || configuredUrl.password) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be a public HTTP(S) URL without credentials.")
}

export const site = {
  url: `${configuredUrl.origin}/`,
  name: "Dié Niang",
  title: "Dié Niang | Développeuse Full Stack Web & Mobile à Dakar",
  description: "Dié Niang, développeuse Full Stack à Dakar, Sénégal. Applications web et mobiles avec React, Next.js, Flutter et Laravel. Découvrez mes projets et contactez-moi.",
  indexable: process.env.VERCEL_ENV !== "preview",
}

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString()
}

export const seoMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Dié Niang" },
  description: site.description,
  applicationName: "Portfolio de Dié Niang",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  robots: {
    index: site.indexable,
    follow: true,
    googleBot: {
      index: site.indexable,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_SN",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: absoluteUrl("/opengraph-image"), alt: "Dié Niang — Développeuse Full Stack Web et Mobile à Dakar, Sénégal" }],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "NPV22sAf4pvTHF_touUItfaCUiblvEfOoniB7X-FDkg",
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=dn-white", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon.svg?v=dn-white", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png?v=dn-white", sizes: "180x180", type: "image/png" },
  },
}

export function getStructuredData() {
  const personId = absoluteUrl("/#person")
  const websiteId = absoluteUrl("/#website")
  const profileId = absoluteUrl("/#profile")
  const portfolioId = absoluteUrl("/#portfolio")

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: "Die Niang",
        url: site.url,
        image: absoluteUrl("/die.jpeg"),
        jobTitle: "Développeuse Full Stack Web et Mobile",
        description: site.description,
        address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
        sameAs: [profile.github, profile.linkedin],
        knowsAbout: skills.flatMap(group => group.items),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        alternateName: "Portfolio de Dié Niang",
        inLanguage: "fr",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "fr",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        mentions: { "@id": portfolioId },
      },
      {
        "@type": "ItemList",
        "@id": portfolioId,
        name: "Réalisations web et mobiles de Dié Niang",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description.fr,
            url: project.demoUrl || project.repoUrl,
            image: project.image ? absoluteUrl(project.image) : undefined,
            keywords: project.tags,
            creator: { "@id": personId },
          },
        })),
      },
    ],
  }
}
