"use client"

import { useEffect, useRef, useState } from "react"

export default function ScrollVideo({ id }: { id: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    // watches for the box to scroll into view
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          watcher.disconnect()
        }
      },
      { threshold: 0.5 } // half of the video is visible
    )
    if (box.current) watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <div ref={box} className="aspect-video w-full overflow-hidden rounded-3xl bg-muted">
      {show && (
        <iframe
          src={`https://player.vimeo.com/video/${id}?autoplay=1&muted=1&loop=1&playsinline=1`}
          className="h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          title="MosquiPods video"
        />
      )}
    </div>
  )
}
