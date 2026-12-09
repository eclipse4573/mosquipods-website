"use client"

import { Shield, FileText, MapPin, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const stats = [
    { label: "Active Deployments", value: "8", icon: Shield },
    { label: "Reports Submitted", value: "49", icon: FileText },
    { label: "Areas Protected", value: "4", icon: MapPin },
    { label: "Community Members", value: "30", icon: Users },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-24 px-4 bg-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-3xl mb-6">
                  <Icon className="w-12 h-12 text-white" strokeWidth={2} />
                </div>
                <p className="text-5xl md:text-6xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
