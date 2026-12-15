"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

// A Vimeo clip that loads once half of it is on screen. The poster (one of the team's own photos)
// fills the frame until the player paints, so the box is never an empty grey panel.
export default function ScrollVideo({ id, poster, posterAlt }: { id: string; poster?: string; posterAlt?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          watcher.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    if (box.current) watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <div ref={box} className="relative aspect-video w-full overflow-hidden rounded-3xl bg-muted">
      {poster && (
        <Image src={poster} alt={posterAlt ?? ""} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
      )}
      {show && (
        <iframe
          src={`https://player.vimeo.com/video/${id}?autoplay=1&muted=1&loop=1&playsinline=1`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          title="MosquiPods video"
        />
      )}
    </div>
  )
}
