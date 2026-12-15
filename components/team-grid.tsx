import Image from "next/image"
import BrandIcon, { type BrandIconName } from "@/components/brand-icon"
import { team, showSlots } from "@/lib/site-content"

function PersonLink({ href, icon, label, name }: { href: string; icon: BrandIconName; label: string; name: string }) {
  if (!href) {
    if (!showSlots) return null
    // Only in `pnpm dev`: a dashed slot marking a link still to fill in lib/site-content.ts.
    return (
      <span className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-dashed border-primary/40 px-4 text-sm text-primary">
        <BrandIcon name={icon} />
        Add {label}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on ${label}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-4 text-sm font-semibold text-primary transition-[background-color,color,transform] duration-200 ease-out hover:bg-primary hover:text-primary-foreground active:scale-[0.97]"
    >
      <BrandIcon name={icon} />
      {label}
    </a>
  )
}

export default function TeamGrid() {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-6 gap-y-12">
      {team.map((m) => (
        <li key={m.name} className="flex flex-col">
          <div className="mb-5 overflow-hidden rounded-[28px]">
            <Image
              src={m.img}
              alt={m.name}
              width={480}
              height={480}
              className="aspect-square w-full object-cover object-top"
            />
          </div>
          <h3 className="text-[24px] leading-tight">{m.name}</h3>
          <p className="text-muted-foreground">{m.role}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <PersonLink href={m.linkedin} icon="linkedin" label="LinkedIn" name={m.name} />
            <PersonLink href={m.site} icon="site" label="Website" name={m.name} />
          </div>
        </li>
      ))}
    </ul>
  )
}
