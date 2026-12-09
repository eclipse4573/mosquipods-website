'use client'

import { useState } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import MapDashboard from '@/components/map-dashboard'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <MapDashboard />
      <Footer />
    </main>
  )
}
