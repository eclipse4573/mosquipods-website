// A band of "standing water" along the bottom of a tile, with a soft wave on top.
// Purely decorative: the tile's text sits above it, so it never affects contrast.
export default function WaterLine({ height, className = "" }: { height: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 text-[#D2E6DF] ${className}`}
      style={{ height }}
    >
      <svg
        className="absolute -top-[9px] left-0 h-[10px] w-full"
        viewBox="0 0 240 10"
        preserveAspectRatio="none"
      >
        <path d="M0 6 Q 30 0 60 6 T 120 6 T 180 6 T 240 6 V10 H0 Z" fill="currentColor" />
      </svg>
      <div className="h-full w-full bg-current" />
    </div>
  )
}
