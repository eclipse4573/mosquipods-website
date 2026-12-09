import Link from "next/link"
import { Instagram } from "lucide-react"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="px-5 pb-8 pt-16">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6">
        <div className="flex flex-col gap-3.5 rounded-[36px] bg-primary p-7 text-white sm:p-14">
          <h2 className="text-4xl leading-[1.15]">Want to help us test or improve it?</h2>
          <p className="text-secondary">We&apos;d love to hear from mentors, researchers and housing societies.</p>
          <p className="font-semibold">
            Write to us:{" "}
            <a href="mailto:mosquipods@gmail.com" className="underline underline-offset-4">
              mosquipods@gmail.com
            </a>
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {year} BuzzOff. MosquiPods™ is a trademark of BuzzOff. A student project, prototype stage.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-primary">About</Link>
            <Link href="/report" className="hover:text-primary">Report</Link>
            <Link href="/dashboard" className="hover:text-primary">Map</Link>
            <a
              href="https://www.instagram.com/mosquipods/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
