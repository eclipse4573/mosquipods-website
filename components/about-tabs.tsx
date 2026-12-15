import Link from "next/link"

const tabs = [
  { href: "/about", label: "Our story" },
  { href: "/about/awards", label: "Awards" },
]

// The two pages of the About section. Plain links, so each page has its own URL and back button.
export default function AboutTabs({ current }: { current: "/about" | "/about/awards" }) {
  return (
    <nav aria-label="About MosquiPods" className="flex w-fit gap-1 rounded-full border border-border bg-white p-1">
      {tabs.map((t) => {
        const active = t.href === current
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition-[background-color,color] duration-200 ease-out active:scale-[0.97] ${
              active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
            }`}
          >
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}
