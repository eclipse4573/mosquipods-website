import type React from "react"

export function PageShell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex max-w-[1180px] flex-col gap-16 px-5 pb-4 pt-8 sm:gap-[88px]">{children}</div>
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[32px] leading-[1.15] sm:text-[40px]">{children}</h2>
}

export function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-[28px] bg-secondary text-primary ${className}`}
      role="img"
      aria-label={label}
    >
      {label}
    </div>
  )
}
