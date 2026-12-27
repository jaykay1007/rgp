import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { guides } from "@/lib/guides-data"
import { SITE_CONFIG } from "@/lib/seo-config"

const url = `${SITE_CONFIG.domain}/guides`
const description =
  "Short answers from a Bhavani printing press: calendar sizes, PVC or paper cards, offset or digital, and what a Tamil wedding invitation needs."

export const metadata: Metadata = {
  title: "Printing Guides",
  description,
  alternates: { canonical: url },
  openGraph: { title: `Printing Guides | ${SITE_CONFIG.name}`, description, url, type: "website" },
}

export default function GuidesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Printing Guides",
        description,
        isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Guides", item: url },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-ink-50 overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="container-apple mx-auto pb-24 pt-32 md:pb-32 md:pt-40">
        <h1 className="max-w-3xl font-display text-[clamp(36px,5.4vw,68px)] font-bold leading-[1.04] tracking-[-0.035em] text-ink-900">
          Printing guides
        </h1>
        <p className="mt-5 max-w-2xl text-[18px] leading-[1.55] text-ink-600">
          The questions customers ask us at the counter, answered before you order.
        </p>
        <ul className="mt-14 divide-y divide-ink-200 border-y border-ink-200">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="group flex items-start justify-between gap-6 py-7">
                <span>
                  <span className="block font-display text-[clamp(20px,2.2vw,28px)] font-semibold leading-snug text-ink-900 group-hover:text-accent">
                    {g.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-[15.5px] leading-[1.6] text-ink-600">{g.description}</span>
                </span>
                <ArrowUpRight className="mt-2 h-5 w-5 flex-shrink-0 text-accent" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  )
}
