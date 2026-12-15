"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Map" },
  { href: "/report", label: "Report" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`))

  return (
    <div className="sticky top-0 z-50 px-5 pt-5 pb-2">
      <nav className="mx-auto max-w-[1180px] rounded-[28px] border border-border bg-white px-5 py-2 sm:rounded-full sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-heading text-[22px] font-bold text-primary"
            onClick={() => setIsOpen(false)}
          >
            <Image
              src="/images/mosquipods-logo-shield.png"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
              priority
            />
            MosquiPods
          </Link>

          <div className="hidden items-center gap-6 font-medium md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-2 transition-colors hover:text-primary ${
                  isActive(l.href) ? "text-primary underline underline-offset-8" : "text-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/request"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Request Deployment
            </Link>
          </div>

          <button
            className="rounded-full p-2 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="flex flex-col gap-1 pb-3 pt-2 md:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className={`py-2 font-medium ${isActive(l.href) ? "text-primary underline underline-offset-8" : ""}`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/request"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-primary px-5 py-3 text-center font-semibold text-primary-foreground"
            >
              Request Deployment
            </Link>
          </div>
        )}
      </nav>
    </div>
  )
}
