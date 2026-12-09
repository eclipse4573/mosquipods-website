'use client'

import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import ReportForm from '@/components/report-form'

export default function ReportPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ReportForm />
      <Footer />
    </main>
  )
}
