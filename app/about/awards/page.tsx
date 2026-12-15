import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AboutTabs from "@/components/about-tabs"
import { PageShell } from "@/components/ui-bits"
import { awards, type Award } from "@/lib/site-content"

export const metadata: Metadata = {
  title: "Awards | MosquiPods",
  description:
    "MosquiPods won 1st place in the University of Sydney's India Innovation Challenge 2026. Every competition that has recognised the student team.",
}

function ResultLink({ href, className = "" }: { href: string; className?: string }) {
  const host = new URL(href).hostname.replace(/^www\./, "")
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4 transition-[text-decoration-color] duration-200 ease-out ${className}`}
    >
      See the result on {host}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

function LeadAward({ a }: { a: Award }) {
  return (
    <section
      aria-labelledby="lead-award"
      className="grid gap-10 rounded-[36px] bg-primary p-7 text-primary-foreground sm:p-16 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-16"
    >
      <p className="font-heading text-[clamp(88px,14vw,168px)] font-bold leading-[0.85] tracking-[-0.04em]">
        1<span className="align-top text-[0.4em] tracking-normal">st</span>
      </p>
      <div className="flex max-w-[56ch] flex-col gap-4">
        <h2 id="lead-award" className="text-[clamp(30px,3.4vw,44px)] leading-[1.1] text-balance">
          {a.event}
        </h2>
        <p className="text-xl font-semibold text-secondary">
          {a.title} · {a.by}
        </p>
        {a.note && <p className="text-secondary">{a.note}</p>}
        {a.href && (
          <ResultLink href={a.href} className="self-start decoration-white/40 hover:decoration-white" />
        )}
      </div>
    </section>
  )
}

function AwardRow({ a }: { a: Award }) {
  return (
    <li className="grid gap-x-10 gap-y-2 py-8 sm:grid-cols-[7rem_1fr_auto] sm:items-baseline">
      <span className="font-heading text-[28px] leading-none tabular-nums text-primary">{a.year}</span>
      <div className="flex max-w-[60ch] flex-col gap-1.5">
        <h3 className="text-[24px] leading-[1.2] text-balance">
          {a.title}, {a.event}
        </h3>
        <p className="text-muted-foreground">{a.by}</p>
        {a.note && <p className="text-muted-foreground">{a.note}</p>}
      </div>
      {a.href && (
        <ResultLink
          href={a.href}
          className="self-start text-primary decoration-primary/30 hover:decoration-primary sm:justify-self-end"
        />
      )}
    </li>
  )
}

export default function AwardsPage() {
  const lead = awards.find((a) => a.lead)
  const rest = awards.filter((a) => a !== lead).sort((x, y) => y.year - x.year)

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />
      <PageShell>
        <header className="flex flex-col gap-6 rounded-[36px] bg-muted p-7 sm:p-16">
          <AboutTabs current="/about/awards" />
          <h1 className="text-[clamp(40px,5.5vw,64px)] leading-[1.05] text-balance">Awards and recognition</h1>
          <p className="max-w-[60ch] text-xl text-muted-foreground">
            A pod still in pilots has to earn its trust somewhere. These are the panels that have looked hard at our
            work so far.
          </p>
        </header>

        {lead && <LeadAward a={lead} />}

        {rest.length > 0 && (
          <section aria-labelledby="more-awards" className="flex flex-col gap-4">
            <h2 id="more-awards" className="text-4xl">
              More recognition
            </h2>
            <ol className="divide-y divide-border border-y border-border">
              {rest.map((a) => (
                <AwardRow key={`${a.year}-${a.event}`} a={a} />
              ))}
            </ol>
          </section>
        )}
      </PageShell>
      <Footer />
    </main>
  )
}
