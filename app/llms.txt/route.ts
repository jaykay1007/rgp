import { BUSINESS_HOURS, CONTACT_INFO, SITE_CONFIG, getFullAddress } from "@/lib/seo-config"
import { guides } from "@/lib/guides-data"
import { locations } from "@/lib/locations-data"
import { services } from "@/lib/services-data"
import { SERVICE_FACTS } from "@/lib/service-facts"

// Plain-text summary for AI tools that read /llms.txt. Google Search ignores
// this file, so treat it as an extra, not a ranking signal. Generated from the
// site's own data so it cannot drift from the pages.
export const dynamic = "force-static"

export function GET() {
  const d = SITE_CONFIG.domain
  const body = `# ${SITE_CONFIG.name}

> Multicolour offset printing press in Bhavani, Erode district, Tamil Nadu, India.

- Address: ${getFullAddress()}
- Phone: ${CONTACT_INFO.phone}
- Email: ${CONTACT_INFO.email}
- Hours: Monday to Saturday, ${BUSINESS_HOURS.morning.opens}-${BUSINESS_HOURS.morning.closes} and ${BUSINESS_HOURS.evening.opens}-${BUSINESS_HOURS.evening.closes}. Closed Sunday.
- Languages: Tamil, English
- Map: ${CONTACT_INFO.googleMapsUrl}

## Services

${services.map((s) => `- [${s.name}](${d}/services/${s.slug}): ${SERVICE_FACTS[s.slug]?.answer ?? s.summary}`).join("\n")}

## Guides

${guides.map((g) => `- [${g.title}](${d}/guides/${g.slug}): ${g.answer}`).join("\n")}

## Areas served from the Bhavani press

There is one press, in Bhavani. These towns are served from it.

- [Bhavani](${d}/printing-press-bhavani-erode)
${locations.map((l) => `- [${l.name}](${d}/printing-press/${l.slug}): ${l.reach}`).join("\n")}

## Tamil

- [தமிழ் பக்கம்](${d}/ta)
`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
