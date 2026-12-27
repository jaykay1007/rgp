import type { MetadataRoute } from "next"
import { CONTENT_UPDATED, SITE_CONFIG } from "@/lib/seo-config"
import { services } from "@/lib/services-data"
import { locationSlugs } from "@/lib/locations-data"
import { guides } from "@/lib/guides-data"

// Single canonical domain (SITE_CONFIG.domain) so the sitemap can never
// disagree with the canonical/OG/structured-data signals. changeFrequency and
// priority are left out on purpose: Google ignores both.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain
  const languages = { "en-IN": base, "ta-IN": `${base}/ta`, "x-default": base }
  const page = (path: string) => ({ url: `${base}${path}`, lastModified: CONTENT_UPDATED })

  return [
    { url: base, lastModified: CONTENT_UPDATED, alternates: { languages } },
    { ...page("/ta"), alternates: { languages } },
    page("/services"),
    page("/printing-press-bhavani-erode"),
    page("/printing-press"),
    page("/guides"),
    ...services.map((s) => {
      // Real photographs only; the SVG plates are decoration, not image results.
      const images = [s.hero, ...s.gallery]
        .map((i) => i.src)
        .filter((src) => src.startsWith("/") && !src.endsWith(".svg"))
      return {
        ...page(`/services/${s.slug}`),
        ...(images.length ? { images: [...new Set(images)].map((src) => `${base}${src}`) } : {}),
      }
    }),
    ...locationSlugs.map((slug) => page(`/printing-press/${slug}`)),
    ...guides.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: g.updated,
      images: [`${base}${g.image.src}`],
    })),
  ]
}
