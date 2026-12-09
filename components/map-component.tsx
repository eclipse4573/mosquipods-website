'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { Search, Navigation } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'

import 'leaflet/dist/leaflet.css'

const createSoftIcon = (color: string) => {
  const svgIcon = `
    <svg width="32" height="42" viewBox="0 0 32 42" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
          <feOffset dx="0" dy="2" result="offsetblur"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.3"/>
          </feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <path d="M16 2C9.373 2 4 7.373 4 14c0 8.5 12 24 12 24s12-15.5 12-24c0-6.627-5.373-12-12-12z" 
            fill="${color}" 
            filter="url(#shadow)"
            stroke="white"
            strokeWidth="1.5"/>
      <circle cx="16" cy="14" r="5" fill="white" opacity="0.9"/>
    </svg>
  `
  return new L.DivIcon({
    html: svgIcon,
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    className: 'custom-soft-pin',
  })
}

const greenIcon = createSoftIcon('#10b981')
const yellowIcon = createSoftIcon('#fbbf24')
const blueIcon = createSoftIcon('#3b82f6')

interface MapMarker {
  id: string
  lat: number
  lng: number
  type: 'deployed' | 'needed'
  title: string
  address: string
  date: string
}

interface MapComponentProps {
  markers: MapMarker[]
  onSelectMarker: (marker: MapMarker) => void
}

// Helper for recenter map (used for search + user location)
function Recenter({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap()
  useEffect(() => {
    map.setView([lat, lng], 15, { animate: true })
  }, [lat, lng, map])
  return null
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

export default function MapComponent({ markers, onSelectMarker }: MapComponentProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [center, setCenter] = useState<[number, number]>([28.4595, 77.0266])
  const [searchQuery, setSearchQuery] = useState('')
  const [userLocation, setUserLocation] = useState<[number, number]>([28.4595, 77.0266])
  const [searchResult, setSearchResult] = useState<[number, number] | null>(null)
  
  const dropPinMode = searchParams?.get('mode') === 'drop-pin'
  const returnTo = searchParams?.get('returnTo') || 'report'

  // Working search handler
  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      searchQuery
    )}&format=json&limit=1`

    const res = await fetch(url)
    const data = await res.json()

    if (data?.length > 0) {
      const lat = parseFloat(data[0].lat)
      const lon = parseFloat(data[0].lon)
      setSearchResult([lat, lon])
      setCenter([lat, lon])
    }
  }

  // User location
  const locateUser = () => {
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords
        setUserLocation([latitude, longitude])
        setCenter([latitude, longitude])
      },
      () => alert('Location permissions denied')
    )
  }

  const handleMapClick = async (lat: number, lng: number) => {
    // Reverse geocode to get address
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
      const res = await fetch(url)
      const data = await res.json()
      const address = data.display_name || `Location: ${lat.toFixed(4)}, ${lng.toFixed(4)}`
      
      // In drop-pin mode, go to the form specified by returnTo
      // In regular mode, always go to report form
      const targetForm = dropPinMode ? returnTo : 'report'
      router.push(`/${targetForm}?lat=${lat}&lng=${lng}&address=${encodeURIComponent(address)}`)
    } catch {
      const targetForm = dropPinMode ? returnTo : 'report'
      router.push(`/${targetForm}?lat=${lat}&lng=${lng}`)
    }
  }

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden">

      {dropPinMode && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[999] bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg">
          Click anywhere on the map to select location
        </div>
      )}

      {/* SEARCH BAR */}
      <div className="absolute top-4 left-4 z-[999] bg-white shadow-lg rounded-xl px-4 py-2 flex items-center gap-2 w-72">
        <Search className="w-4 h-4 text-gray-500" />
        <input
          className="w-full outline-none text-sm"
          placeholder="Search location..."
          value={searchQuery}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      {/* LOCATE BUTTON */}
      <button
        onClick={locateUser}
        className="absolute top-4 right-4 z-[999] bg-white hover:bg-gray-100 border shadow-md p-2 rounded-full"
      >
        <Navigation className="w-5 h-5 text-blue-600" />
      </button>

      {/* LEGEND */}
      <div className="absolute top-20 left-4 z-[999] bg-white shadow-xl rounded-xl px-4 py-3 text-xs">
        <div className="font-semibold mb-2">Legend</div>

        <div className="flex items-center gap-2 mb-1">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span> Deployed
        </div>

        <div className="flex items-center gap-2 mb-1">
          <span className="w-3 h-3 bg-yellow-400 rounded-full"></span> Needed
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-blue-500 rounded-full"></span> You
        </div>
      </div>

      {/* MAP */}
      <MapContainer
        center={center}
        zoom={13}
        className="w-full h-full z-10"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap"
        />

        <MapClickHandler onMapClick={handleMapClick} />

        {/* Recenter on search */}
        {searchResult && <Recenter lat={searchResult[0]} lng={searchResult[1]} />}

        {/* Recenter on user */}
        {userLocation && <Recenter lat={userLocation[0]} lng={userLocation[1]} />}

        <Marker position={userLocation} icon={blueIcon}>
          <Popup>You are here</Popup>
        </Marker>
        <Circle center={userLocation} radius={40} color="#3b82f6" />

        {markers.map(m => (
          <Marker
            key={m.id}
            position={[m.lat, m.lng]}
            icon={m.type === 'deployed' ? greenIcon : yellowIcon}
            eventHandlers={{
              click: () => onSelectMarker(m),
            }}
          >
            <Popup>
              <b>{m.title}</b> <br />
              {m.address} <br />
              <i>{m.date}</i>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <style jsx global>{`
        .custom-soft-pin {
          background: none !important;
          border: none !important;
        }
        .leaflet-container {
          cursor: url('data:image/svg+xml;utf8,<svg width="24" height="32" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C7.589 2 4 5.589 4 10c0 6 8 18 8 18s8-12 8-18c0-4.411-3.589-8-8-8z" fill="%23ef4444" stroke="white" strokeWidth="1.5"/><circle cx="12" cy="10" r="3" fill="white" opacity="0.9"/></svg>') 12 32, pointer !important;
        }
      `}</style>
    </div>
  )
}
