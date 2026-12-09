"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section className="py-32 md:py-40 px-4 bg-background relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center space-y-8">
          <div className="space-y-5">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-balance leading-tight tracking-tight animate-fade-in">
              Stopping Mosquitoes
              <br />
              at the Source
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed animate-fade-in animate-delay-200 opacity-0">
              Community-driven mosquito control with bio-friendly MosquiPods
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 animate-slide-up animate-delay-300 opacity-0">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-11 px-7 rounded-lg shadow-sm transition-all hover:scale-105"
            >
              <Link href="/dashboard">Explore Map</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base h-11 px-7 rounded-lg border-2 hover:bg-muted bg-background transition-all hover:scale-105"
            >
              <Link href="/report">Report a Hotspot</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 pt-2 text-sm text-muted-foreground animate-fade-in animate-delay-500 opacity-0">
            <span>Eliminate breeding grounds</span>
            <span className="text-border">•</span>
            <span>Bio-friendly approach</span>
            <span className="text-border">•</span>
            <span>Protect your community</span>
          </div>
        </div>
      </div>
    </section>
  )
}
