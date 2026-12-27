import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, Phone } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { getGuide, guides } from "@/lib/guides-data"
import { CONTACT_INFO, SITE_CONFIG } from "@/lib/seo-config"

interface GuidePageProps {
  params: Promise<{ guide: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map((g) => ({ guide: g.slug }))
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const g = getGuide((await params).guide)
  if (!g) return { title: "Guide not found" }
  const url = `${SITE_CONFIG.domain}/guides/${g.slug}`
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: { canonical: url },
    openGraph: {
      title: g.title,
      description: g.description,
      url,
      type: "article",
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: g.image.src, alt: g.image.alt }],
    },
    twitter: { card: "summary_large_image", title: g.title, description: g.description, images: [g.image.src] },
  }
}

export default async function GuidePage({ params }: GuidePageProps) {
  const g = getGuide((await params).guide)
  if (!g) notFound()

  const url = `${SITE_CONFIG.domain}/guides/${g.slug}`
  const business = { "@id": `${SITE_CONFIG.domain}/#localbusiness` }
  const others = guides.filter((o) => o.slug !== g.slug)
  const updated = new Date(`${g.updated}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: g.title,
        description: g.description,
        image: `${SITE_CONFIG.domain}${g.image.src}`,
        datePublished: g.published,
        dateModified: g.updated,
        author: business,
        publisher: business,
        mainEntityOfPage: url,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_CONFIG.domain}/guides` },
          { "@type": "ListItem", position: 3, name: g.title, item: url },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-ink-50 overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="mx-auto max-w-[760px] px-5 pb-24 pt-28 md:pb-32 md:pt-36">
        <article>
          <nav aria-label="Breadcrumb" className="text-[13px] text-ink-500">
            <Link href="/" className="hover:text-ink-900">Home</Link>
            <span aria-hidden> / </span>
            <Link href="/guides" className="hover:text-ink-900">Guides</Link>
          </nav>
          <h1 className="mt-5 text-balance font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.08] tracking-[-0.03em] text-ink-900">
            {g.title}
          </h1>
          <p className="mt-4 text-[14px] text-ink-500">
            By {SITE_CONFIG.name}, Bhavani. Updated <time dateTime={g.updated}>{updated}</time>
          </p>

          <p className="mt-8 text-[clamp(18px,1.7vw,21px)] font-medium leading-[1.6] text-ink-800">{g.answer}</p>

          <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-2xl bg-ink-100">
            <Image
              src={g.image.src}
              alt={g.image.alt}
              fill
              priority
              sizes="(min-width: 760px) 760px, 100vw"
              className="object-cover object-top"
            />
          </div>

          {g.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="font-display text-[clamp(23px,2.6vw,31px)] font-semibold leading-snug tracking-[-0.02em] text-ink-900">
                {s.heading}
              </h2>
              {s.table && s.body?.map((p) => (
                <p key={p} className="mt-4 text-[17px] leading-[1.65] text-ink-700">{p}</p>
              ))}
              {s.table && (
                <div className="mt-5 overflow-x-auto rounded-xl border border-ink-200 bg-white">
                  <table className="w-full min-w-[560px] text-left text-[15px]">
                    <caption className="sr-only">{s.table.caption}</caption>
                    <thead>
                      <tr className="border-b border-ink-200">
                        {s.table.head.map((h, i) => (
                          <th key={i} scope="col" className="px-4 py-3 font-semibold text-ink-900">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r[0]} className="border-b border-ink-100 last:border-0">
                          {r.map((c, i) =>
                            i === 0 ? (
                              <th key={i} scope="row" className="px-4 py-3 align-top font-medium text-ink-800">{c}</th>
                            ) : (
                              <td key={i} className="px-4 py-3 align-top text-ink-600">{c}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.list && (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[17px] leading-[1.6] text-ink-700 marker:text-accent">
                  {s.list.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
              {!s.table && s.body?.map((p) => (
                <p key={p} className="mt-4 text-[17px] leading-[1.65] text-ink-700">{p}</p>
              ))}
            </section>
          ))}
        </article>

        <aside className="mt-16 rounded-2xl bg-ink-900 p-7 text-white md:p-9">
          <p className="font-display text-[23px] font-semibold">See samples before you decide</p>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-white/70">
            Visit us at {CONTACT_INFO.address.street}, Bhavani, opposite CSI School. Open Monday to Saturday,
            9:30 AM to 2 PM and 4 PM to 8 PM.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href={`tel:${CONTACT_INFO.phoneFormatted}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-medium text-ink-900 hover:bg-ink-100"
            >
              <Phone className="h-4 w-4" aria-hidden /> Call +91 99944 66277
            </a>
            <Link href={g.service.href} className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white hover:underline">
              {g.service.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </aside>

        <nav aria-label="More guides" className="mt-14">
          <h2 className="font-display text-[21px] font-semibold text-ink-900">More guides</h2>
          <ul className="mt-4 space-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/guides/${o.slug}`} className="text-[16px] text-accent hover:underline">{o.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
