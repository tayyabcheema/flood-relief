import { HeroSection } from "@/components/hero-section"
import { AboutInitiative } from "@/components/about-initiative"
import { VideosSection } from "@/components/videos-section"
import { DonationSection } from "@/components/donation-section"
import { AboutRev9 } from "@/components/about-rev9"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutInitiative />
      <VideosSection />
      <DonationSection />
      <AboutRev9 />
      <ContactSection />
      <Footer />
    </main>
  )
}
