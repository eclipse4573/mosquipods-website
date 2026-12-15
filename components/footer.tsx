import Link from "next/link"
import SocialLinks from "@/components/social-links"

// `cta={false}` drops the green "Write to us" band, for pages (like /contact) that already lead with the address.
export default function Footer({ cta = true }: { cta?: boolean }) {
  const year = new Date().getFullYear()

  return (
    <footer className="px-5 pb-8 pt-16">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6">
        {cta && (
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
        )}

        <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {year} BuzzOff. MosquiPods™ is a trademark of BuzzOff. A student project, prototype stage.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-primary">About</Link>
            <Link href="/about/awards" className="hover:text-primary">Awards</Link>
            <Link href="/report" className="hover:text-primary">Report</Link>
            <Link href="/dashboard" className="hover:text-primary">Map</Link>
            <Link href="/contact" className="hover:text-primary">Contact</Link>
            <SocialLinks compact />
          </div>
        </div>
      </div>
    </footer>
  )
}
