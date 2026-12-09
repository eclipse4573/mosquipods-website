import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import TeamGrid from "@/components/team-grid"
import ScrollVideo from "@/components/scroll-video"
import { PageShell, SectionTitle, PhotoSlot } from "@/components/ui-bits"

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-x-hidden">
      <Navigation />
      <PageShell>
        <header className="flex flex-wrap items-center gap-10 rounded-[36px] bg-muted p-7 sm:p-16">
          <div className="flex min-w-[min(100%,420px)] flex-[1_1_420px] flex-col items-start gap-6">
            <span className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white">
              A student project, prototype stage
            </span>
            <h1 className="text-[clamp(40px,5.5vw,68px)] leading-[1.05]">Stopping mosquitoes at the source.</h1>
            <p className="text-xl text-muted-foreground">
              MosquiPods is a small slow-release pod for standing water, designed to target mosquito larvae using Bti,
              a biological larvicide.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#how" className="rounded-full bg-primary px-[26px] py-3.5 font-semibold text-white hover:bg-primary/90">
                See how it works
              </a>
              <a
                href="#testing"
                className="rounded-full border-2 border-border bg-background px-[26px] py-3.5 font-semibold hover:bg-white"
              >
                What we&apos;ve tested
              </a>
            </div>
          </div>
          {/* TODO: replace with a real prototype photo, e.g. <Image src="/images/prototype.jpg" ... /> */}
          <PhotoSlot
            label="Prototype photo"
            className="aspect-square w-full max-w-[460px] flex-[1_1_340px] rounded-[32px]"
          />
        </header>

        <section className="-mt-16 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-4">
          {[
            ["Bti-based", "Uses a naturally occurring soil bacterium."],
            ["Slow release", "Design target: about 20 to 40 days per pod."],
            ["50 to 100 L", "Design target for the water one pod treats."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl border border-border bg-white p-6">
              <h3 className="text-2xl text-primary">{t}</h3>
              <p>{d}</p>
            </div>
          ))}
          <div className="rounded-3xl bg-primary p-6 text-white">
            <h3 className="text-2xl">Drop it in</h3>
            <p>No spraying and no electricity.</p>
          </div>
        </section>

        <section id="problem" className="flex flex-col gap-6">
          <div className="flex max-w-[720px] flex-col gap-3">
            <SectionTitle>The problem is sitting in still water</SectionTitle>
            <p>
              Mosquitoes lay eggs in or near water. In warm weather, an egg can become a biting adult in about a week
              or so, often just outside our homes.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-4">
            {[
              ["Desert coolers", "The water tray often stays filled for days."],
              ["Buckets and tanks", "Stored water can be a quiet breeding spot if left uncovered."],
              ["Society drains", "Blocked or slow drains hold water that is easy to miss."],
              ["Shaded corners", "Water out of the sun can linger long after rain."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[28px] bg-secondary p-7">
                <h3 className="text-[22px]">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="how"
          className="flex flex-col gap-7 rounded-[36px] border border-border bg-white p-7 sm:p-14"
        >
          <SectionTitle>How it works</SectionTitle>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
            {[
              ["Drop", "Place a pod in standing water."],
              ["Release", "The pod is designed to let out Bti slowly over time."],
              ["Target", "Larvae (baby mosquitoes) eat the Bti, which damages their gut."],
            ].map(([t, d], i) => (
              <div key={t} className="flex flex-col gap-2.5 rounded-[28px] bg-muted p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="text-[22px]">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[28px] bg-primary p-7 text-white">
            <h3 className="text-[22px]">What is Bti?</h3>
            <p className="text-secondary">
              Short for <em>Bacillus thuringiensis israelensis</em>, a bacterium found in soil. It makes proteins that
              are toxic to the larvae of mosquitoes and some related flies. It is used for mosquito control in many
              countries.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>See MosquiPods in action</SectionTitle>
          <ScrollVideo id="1130655612" />
        </section>

        <section id="testing" className="flex flex-col gap-6">
          <SectionTitle>What we&apos;ve tested so far</SectionTitle>
          <div className="flex flex-wrap gap-4">
            <div className="flex-[1_1_320px] rounded-[28px] border border-border bg-white p-8">
              <h3 className="text-[22px]">Where</h3>
              <ul className="mt-3 list-disc pl-5">
                <li>School coolers</li>
                <li>Buckets and tanks</li>
                <li>Society drains</li>
                <li>Shaded outdoor water</li>
              </ul>
            </div>
            <div className="flex-[1_1_320px] rounded-[28px] border border-border bg-white p-8">
              <h3 className="text-[22px]">What we watched</h3>
              <ul className="mt-3 list-disc pl-5">
                <li>How the pod dissolves</li>
                <li>Water clarity and residue</li>
                <li>How long release lasts</li>
                <li>Larval activity</li>
              </ul>
            </div>
            <div className="flex-[1_1_320px] rounded-[28px] bg-secondary p-8">
              <h3 className="text-[22px]">What&apos;s still to do</h3>
              <p className="mt-3">
                Our observations so far are descriptive. We still need measured results, such as larval counts compared
                against untreated water.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-6 rounded-[36px] bg-secondary p-7 sm:p-14">
          <SectionTitle>Where we&apos;re headed</SectionTitle>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
            {[
              ["Now: better prototype", "Prototyping was hard at first, and we're still improving the pod."],
              ["Next: measured trials", "Controlled tests with numbers we can compare and share."],
              ["Later: communities", "Explore work with housing societies, local bodies and NGOs."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-3xl border border-border bg-white p-6">
                <h3 className="text-xl">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Get involved</SectionTitle>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
            <Link href="/dashboard" className="rounded-3xl border border-border bg-white p-6 no-underline transition-colors hover:border-primary">
              <h3 className="text-xl text-primary">Explore the map</h3>
              <p className="text-foreground">See where pods are deployed and where they&apos;re needed.</p>
            </Link>
            <Link href="/report" className="rounded-3xl border border-border bg-white p-6 no-underline transition-colors hover:border-primary">
              <h3 className="text-xl text-primary">Report standing water</h3>
              <p className="text-foreground">Spotted a breeding spot? Tell us where.</p>
            </Link>
            <Link href="/request" className="rounded-3xl border border-border bg-white p-6 no-underline transition-colors hover:border-primary">
              <h3 className="text-xl text-primary">Request a deployment</h3>
              <p className="text-foreground">Ask for a pod to be placed at your location.</p>
            </Link>
          </div>
        </section>

        <section id="faq" className="flex flex-col gap-4">
          <SectionTitle>Questions people ask</SectionTitle>
          {[
            [
              "Can I use it in drinking water?",
              "Not yet. Some Bti products have been assessed for this, but our pod has not been independently tested for drinking water safety.",
            ],
            ["Does it kill adult mosquitoes?", "No. Bti acts on larvae, so it works at the breeding stage."],
            ["Can I buy it?", "Not at the moment. MosquiPods is still a prototype."],
            [
              "What can I do today?",
              "Once a week, empty and scrub containers that collect water, and keep stored water covered.",
            ],
          ].map(([q, a]) => (
            <div key={q} className="rounded-3xl border border-border bg-white px-7 py-6">
              <h3 className="text-xl">{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </section>

        <section id="team" className="flex flex-col gap-6">
          <SectionTitle>Meet the team</SectionTitle>
          <TeamGrid />
        </section>
      </PageShell>
      <Footer />
    </main>
  )
}
