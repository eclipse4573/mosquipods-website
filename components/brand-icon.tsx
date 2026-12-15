// Real brand marks fetched with the Taste skill's icons.mjs into public/icons (credits in icons-credits.json).
// Drawn through a CSS mask so they take the text colour, like the rest of the type.
const files = {
  linkedin: "/icons/linkedin.svg",
  instagram: "/icons/instagram.svg",
  youtube: "/icons/youtube.svg",
  site: "/icons/ui-globe.svg",
} as const

export type BrandIconName = keyof typeof files

export default function BrandIcon({ name, className = "h-4 w-4" }: { name: BrandIconName; className?: string }) {
  const url = `url(${files[name]})`
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: url,
        WebkitMaskImage: url,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        maskSize: "contain",
        WebkitMaskSize: "contain",
      }}
    />
  )
}
