import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CopyEmail from "@/components/copy-email"
import SocialLinks from "@/components/social-links"
import { PageShell } from "@/components/ui-bits"
import { contactEmail } from "@/lib/site-content"

export const metadata: Metadata = {
  title: "Contact | MosquiPods",
  description: "Email the MosquiPods student team about pilots, mentoring, research or funding: mosquipods@gmail.com.",
}

// One row per reason to get in touch. A subject line is pre-filled so the team can sort the inbox.
const reasons = [
  {
    who: "Housing societies, schools and councils",
    ask: "Tell us where water collects and roughly how many spots. We can place pods there as part of our pilots.",
    action: { label: "Request a pilot", href: "/request" },
  },
  {
    who: "Mentors, researchers and judges",
    ask: "We haven't run lab tests yet and want to. If you can help with trial design, entomology or materials, write to us.",
    action: { label: "Email about research", href: `mailto:${contactEmail}?subject=Research%20or%20mentoring` },
  },
  {
    who: "Donors, CSR teams and NGOs",
    ask: "We're raising money for lab trials and wider pilots. Ask us for our deck and what a deployment costs.",
    action: { label: "Email about funding", href: `mailto:${contactEmail}?subject=Funding%20or%20partnership` },
  },
  {
    who: "Spotted standing water?",
    ask: "Add it to the map with a photo and the location, so we know where pods are needed.",
    action: { label: "Report standing water", href: "/report" },
  },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />
      <PageShell>
        <header className="flex flex-col gap-8 rounded-[36px] bg-muted p-7 sm:p-16">
          <h1 className="max-w-[18ch] text-[clamp(40px,5.5vw,64px)] leading-[1.05] text-balance">
            Talk to the MosquiPods team
          </h1>
          <div className="flex flex-col gap-5">
            <a
              href={`mailto:${contactEmail}`}
              className="w-fit break-all font-heading text-[clamp(26px,4.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em] text-primary underline decoration-primary/25 decoration-[0.06em] underline-offset-[0.14em] transition-[text-decoration-color] duration-200 ease-out hover:decoration-primary"
            >
              {contactEmail}
            </a>
            <p className="max-w-[60ch] text-xl text-muted-foreground">
              The three of us on the team read every message ourselves.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-[background-color,transform] duration-200 ease-out hover:bg-primary/90 active:scale-[0.97]"
              >
                Write an email
              </a>
              <CopyEmail email={contactEmail} />
            </div>
          </div>
        </header>

        <section aria-labelledby="reasons" className="flex flex-col gap-4">
          <h2 id="reasons" className="text-4xl">
            What to send us
          </h2>
          <ul className="divide-y divide-border border-y border-border">
            {reasons.map((r) => (
              <li key={r.who} className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[minmax(0,18rem)_1fr_auto] md:items-baseline">
                <h3 className="text-[22px] leading-[1.2] text-balance">{r.who}</h3>
                <p className="max-w-[56ch] text-muted-foreground">{r.ask}</p>
                <Link
                  href={r.action.href}
                  className="group inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-[text-decoration-color] duration-200 ease-out hover:decoration-primary md:justify-self-end"
                >
                  {r.action.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[30px] leading-tight">Or follow the pilots as they happen</h2>
          <SocialLinks />
        </section>
      </PageShell>
      <Footer cta={false} />
    </main>
  )
}
