import type { MetadataRoute } from "next"
import { absoluteUrl, site } from "@/lib/seo"
import { projects } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  // Sections belong to this page, so hash anchors are not separate sitemap URLs.
  return [{
    url: site.url,
    images: [absoluteUrl("/die.jpeg"), ...projects.filter(project => project.image).map(project => absoluteUrl(project.image))],
  }]
}
