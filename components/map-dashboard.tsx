'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { MapMarker } from './map-component'

// Load map component without SSR
const MapComponent = dynamic(() => import('./map-component'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-gray-200 rounded-lg animate-pulse" />
  )
})

export default function MapDashboard() {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null)

  // 🎯 You will pass data from Supabase here manually
  const markers: MapMarker[] = [
    // Deployed pod in HXLS Sector 62, Gurgaon
    {
      id: '1',
      lat: 28.4089,
      lng: 77.0677,
      type: 'deployed',
      title: 'MosquiPod Deployed',
      address: 'HXLS Sector 62, Gurgaon, Haryana',
      date: '2025-02-10'
    },
    // Deployment pending at DLF Park Place, Gurgaon
    {
      id: '2',
      lat: 28.4595,
      lng: 77.0266,
      type: 'needed',
      title: 'Deployment Pending',
      address: 'DLF Park Place, Golf Course Road, Gurgaon',
      date: '2025-02-12'
    },
    // Deployment pending at Tata Raisina Residency, Gurgaon
    {
      id: '3',
      lat: 28.4611,
      lng: 77.0737,
      type: 'needed',
      title: 'Deployment Pending',
      address: 'Tata Raisina Residency, Sector 59, Gurgaon',
      date: '2025-02-13'
    },
    // Deployment pending at The Close North, Gurgaon
    {
      id: '4',
      lat: 28.5011,
      lng: 77.0897,
      type: 'needed',
      title: 'Deployment Pending',
      address: 'The Close North, Nirvana Country, Gurgaon',
      date: '2025-02-14'
    }
  ]

  const deployed = markers.filter(m => m.type === 'deployed').length
  const needed = markers.filter(m => m.type === 'needed').length

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">

        <h1 className="text-4xl font-bold mb-2">MosquiPod Deployment Map</h1>
        <p className="text-gray-500 mb-6">A live visual map showing deployment & need areas</p>

        {/* MAP */}
        <div className="relative rounded-xl overflow-hidden border shadow-md h-[550px]">
          <MapComponent
            markers={markers}
            onSelectMarker={setSelectedMarker}
          />
        </div>

        {/* STATS */}
        <div className="flex gap-6 mt-6">
          <div className="flex-1 bg-white p-4 rounded-xl shadow border text-center">
            <div className="text-green-600 text-3xl font-bold">{deployed}</div>
            <div className="text-gray-500">Deployed</div>
          </div>
          <div className="flex-1 bg-white p-4 rounded-xl shadow border text-center">
            <div className="text-yellow-500 text-3xl font-bold">{needed}</div>
            <div className="text-gray-500">Needed</div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 flex gap-4 justify-center">
          <Button asChild className="text-lg">
            <Link href="/request">Request Deployment</Link>
          </Button>
          <Button asChild variant="outline" className="text-lg">
            <Link href="/report">Report Stagnant Water</Link>
          </Button>
        </div>

      </div>
    </div>
  )
}
