import type { Metadata } from "next"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import Specialties from "@/components/Specialties"
import PrintingProcess from "@/components/printing-process"
import WhyChooseUs from "@/components/WhyChooseUs"
import FinishLab from "@/components/FinishLab"
import Showcase from "@/components/Showcase"
import CalendarCatalogue from "@/components/CalendarCatalogue"
import FAQ from "@/components/FAQ"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import SmoothScroll from "@/components/smooth-scroll"
import { getHomePageStructuredData } from "@/lib/structured-data"
import { SITE_CONFIG } from "@/lib/seo-config"

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_CONFIG.domain,
    languages: {
      "en-IN": SITE_CONFIG.domain,
      "ta-IN": `${SITE_CONFIG.domain}/ta`,
      "x-default": SITE_CONFIG.domain,
    },
  },
}

export default function Home() {
  return (
    <SmoothScroll>
      {/* Homepage-only schemas (services ItemList + FAQPage matching the
          visible FAQ section). Site-wide entity graph lives in app/layout.tsx. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: getHomePageStructuredData() }}
      />
      <div className="min-h-screen bg-ink-50 overflow-x-clip">
        <Header />
        <main>
          <Hero />
          <Services />
          <Specialties />
          <Showcase />
          <CalendarCatalogue />
          <PrintingProcess />
          <WhyChooseUs />
          <FinishLab />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  )
}
