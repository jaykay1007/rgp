import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ServiceDetail from "@/components/ServiceDetail"
import { getService, getRelatedServices, serviceSlugs } from "@/lib/services-data"
import { SITE_CONFIG, SERVICE_AREAS } from "@/lib/seo-config"

interface ServicePageProps {
  params: Promise<{ service: string }>
}

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = getService((await params).service)
  if (!service) {
    return { title: "Service not found" }
  }

  const title = `${service.name} in Bhavani & Erode`
  const description = `${service.summary} Bhavani, Erode. Call +91 99944 66277.`
  const url = `${SITE_CONFIG.domain}/services/${service.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.name} | ${SITE_CONFIG.name}`,
      description,
      url,
      type: "website",
      // Social cards cannot show SVG plates; those fall back to the site image.
      ...(service.hero.src.endsWith(".svg")
        ? {}
        : { images: [{ url: service.hero.src, width: 1200, height: 630, alt: service.hero.alt }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.name} | ${SITE_CONFIG.name}`,
      description,
      ...(service.hero.src.endsWith(".svg") ? {} : { images: [service.hero.src] }),
    },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = getService((await params).service)
  if (!service) notFound()

  const related = getRelatedServices(service.slug)

  // Per-service structured data (Service + FAQ) for rich results
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.name,
        serviceType: service.name,
        description: service.summary,
        provider: { "@id": `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: SERVICE_AREAS.map((a) => ({ "@type": "City", name: a.name })),
        url: `${SITE_CONFIG.domain}/services/${service.slug}`,
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.domain}/services/${service.slug}#webpage`,
        url: `${SITE_CONFIG.domain}/services/${service.slug}`,
        name: `${service.name} in Bhavani & Erode`,
        description: service.summary,
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_CONFIG.domain}${service.hero.src}` },
        isPartOf: { "@type": "WebSite", "@id": `${SITE_CONFIG.domain}/#website` },
        about: { "@type": "LocalBusiness", "@id": `${SITE_CONFIG.domain}/#localbusiness` },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: `${SITE_CONFIG.domain}/services/${service.slug}`,
          },
        ],
      },
      ...(service.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: service.faqs.map((f) => ({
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetail service={service} related={related} />
    </>
  )
}
