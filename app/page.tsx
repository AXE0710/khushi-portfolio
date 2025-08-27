"use client"

import { useState } from "react"
import { LoadingScreen } from "@/components/loading-screen"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { GamingSection } from "@/components/gaming-section"
import { DanceSection } from "@/components/dance-section"
import { DrawingSection } from "@/components/drawing-section"
import { Contact } from "@/components/contact"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />
  }

  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <GamingSection />
      <DanceSection />
    
      <Contact />
    </main>
  )
}
