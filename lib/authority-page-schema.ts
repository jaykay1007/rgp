import { SITE_CONFIG } from "./seo-config"

const url = `${SITE_CONFIG.domain}/printing-press-bhavani-erode`

export type PageFAQ = { q: string; a: string }

// The business itself is described once, site-wide, in lib/structured-data.ts.
// This page only references that entity by @id. FAQs are passed in from the page
// so the markup is always exactly what the visitor can read.
export const getAuthorityPageSchemaJSON = (faqs: PageFAQ[]) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: "Raja Ganapathi Offset, Offset Printing Press in Bhavani",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
        mainEntity: { "@id": `${SITE_CONFIG.domain}/#localbusiness` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Printing Press in Bhavani", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  })
