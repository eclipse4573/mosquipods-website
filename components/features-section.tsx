"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplets, MapPin, AlertCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const features = [
    {
      icon: MapPin,
      title: "Real-time Deployment Map",
      description: "See where MosquiPods are deployed and where they are needed most in your area",
    },
    {
      icon: AlertCircle,
      title: "Report Stagnant Water",
      description: "Easily report areas with standing water that could harbor mosquito breeding grounds",
    },
    {
      icon: Droplets,
      title: "Request Deployment",
      description: "Submit requests for MosquiPod deployment in critical areas near you",
    },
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
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">How MosquiPods™ Work</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform makes it easy for communities to track and manage mosquito control efforts
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="border bg-white">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>
                  <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
