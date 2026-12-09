'use client'

import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import RequestForm from '@/components/request-form'

export default function RequestPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <RequestForm />
      <Footer />
    </main>
  )
}
