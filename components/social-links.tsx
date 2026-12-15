import BrandIcon from "@/components/brand-icon"
import { socials, showSlots } from "@/lib/site-content"

// MosquiPods' own channels. Links come from lib/site-content.ts; an empty one is hidden on the live site.
export default function SocialLinks({ compact = false }: { compact?: boolean }) {
  const items = socials.filter((s) => s.href || showSlots)

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) =>
        s.href ? (
          <li key={s.id}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={compact ? `MosquiPods on ${s.label}` : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full font-semibold transition-[background-color,color,transform] duration-200 ease-out active:scale-[0.97] ${
                compact
                  ? "min-w-11 justify-center text-muted-foreground hover:bg-secondary hover:text-primary"
                  : "bg-secondary px-5 text-primary hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              <BrandIcon name={s.id} className={compact ? "h-[18px] w-[18px]" : "h-4 w-4"} />
              {!compact && s.label}
            </a>
          </li>
        ) : (
          <li
            key={s.id}
            title={`Add the ${s.label} link in lib/site-content.ts`}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-dashed border-primary/40 text-sm text-primary ${
              compact ? "min-w-11 justify-center" : "px-5"
            }`}
          >
            <BrandIcon name={s.id} />
            {!compact && `Add ${s.label}`}
          </li>
        ),
      )}
    </ul>
  )
}
