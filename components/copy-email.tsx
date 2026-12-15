"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"

// Copies the address for people whose mail app does not open from a mailto link.
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          setCopied(true)
        } catch {
          window.location.href = `mailto:${email}`
        }
      }}
      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-white px-6 font-semibold transition-[background-color,transform] duration-200 ease-out hover:bg-secondary active:scale-[0.97]"
    >
      {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
      <span aria-live="polite">{copied ? "Copied" : "Copy the address"}</span>
    </button>
  )
}
