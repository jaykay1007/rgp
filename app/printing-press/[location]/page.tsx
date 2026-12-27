import type { Metadata } from "next"
import { notFound } from "next/navigation"
import LocationDetail from "@/components/LocationDetail"
import { getLocation, locationSlugs } from "@/lib/locations-data"
import { getService } from "@/lib/services-data"
import { SITE_CONFIG } from "@/lib/seo-config"
import type { Service } from "@/lib/services-data"

interface LocationPageProps {
  params: Promise<{ location: string }>
}

export function generateStaticParams() {
  return locationSlugs.map((location) => ({ location }))
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const loc = getLocation((await params).location)
  if (!loc) return { title: "Location not found" }

  const title = `Printing Press near ${loc.name}`
  const description = `${loc.summary} Printed in Bhavani. Call +91 99944 66277.`
  const url = `${SITE_CONFIG.domain}/printing-press/${loc.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
    },
  }
}

export default async function LocationPage({ params }: LocationPageProps) {
  const loc = getLocation((await params).location)
  if (!loc) notFound()

  const services = loc.popular
    .map((slug) => getService(slug))
    .filter((s): s is Service => Boolean(s))

  const url = `${SITE_CONFIG.domain}/printing-press/${loc.slug}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // A Service by the one Bhavani press, not a separate LocalBusiness: there
      // is no branch in this town, and duplicate businesses at one address
      // confuse search engines about which entity is real.
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Printing services for ${loc.name}`,
        serviceType: "Offset printing",
        description: loc.summary,
        url,
        provider: { "@id": `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: {
          "@type": "City",
          name: loc.name,
          alternateName: loc.tamilName,
          containedInPlace: { "@type": "AdministrativeArea", name: `${loc.district ?? "Erode"} district, Tamil Nadu` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_CONFIG.domain}/printing-press` },
          { "@type": "ListItem", position: 3, name: loc.name, item: url },
        ],
      },
      ...(loc.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: loc.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LocationDetail location={loc} services={services} />
    </>
  )
}
