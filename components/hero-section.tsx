"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const scrollToDonation = () => {
    document.getElementById("donation")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('/pakistan-flood-disaster-relief-emergency-response-.jpg')`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 text-foreground">
          Support Flood Victims 2025 – Pakistan
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
          Rev9 Solutions stands with the flood-affected families. Together, we can bring hope.
        </p>

        <Button
          size="lg"
          className="text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          onClick={scrollToDonation}
        >
          Donate Now
          <ArrowDown className="ml-2 h-5 w-5" />
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  )
}
