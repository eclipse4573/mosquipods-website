import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import TeamGrid from "@/components/team-grid"
import ScrollVideo from "@/components/scroll-video"
import WaterLine from "@/components/water-line"
import { PageShell, SectionTitle } from "@/components/ui-bits"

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
          {/* mix-blend-multiply turns the photo's white background into the hero's colour
              while its soft drop shadow stays visible */}
          <figure className="flex w-full max-w-[460px] flex-[1_1_340px] flex-col">
            <div className="relative aspect-square w-full">
              <Image
                src="/images/prototype-pack.jpg"
                alt="A teal MosquiPods box with two cream-coloured spherical pods in front of it"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <figcaption className="text-center text-sm text-muted-foreground">
              Prototype pods and concept packaging
            </figcaption>
          </figure>
        </header>

        {/* Key facts: one joined strip instead of four separate cards */}
        <section className="-mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-border bg-border lg:grid-cols-4">
          {[
            ["Bti", "A naturally occurring soil bacterium."],
            ["20 to 40 days", "Design target for slow release from one pod."],
            ["50 to 200 L", "Design target for the water one pod treats."],
          ].map(([t, d]) => (
            <div key={t} className="flex flex-col gap-2 bg-white p-6 sm:p-7">
              <p className="font-heading text-[clamp(26px,3vw,36px)] leading-none text-primary">{t}</p>
              <p className="text-[15px] text-muted-foreground">{d}</p>
            </div>
          ))}
          <div className="flex flex-col gap-2 bg-primary p-6 text-white sm:p-7">
            <p className="font-heading text-[clamp(26px,3vw,36px)] leading-none">Drop it in</p>
            <p className="text-[15px] text-secondary">No spraying and no electricity.</p>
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
          {/* Each tile holds a different amount of "standing water" */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-4">
            {(
              [
                ["Desert coolers", "The water tray often stays filled for days.", 72],
                ["Buckets and tanks", "Stored water can be a quiet breeding spot if left uncovered.", 96],
                ["Society drains", "Blocked or slow drains hold water that is easy to miss.", 44],
                ["Shaded corners", "Water out of the sun can linger long after rain.", 60],
              ] as const
            ).map(([t, d, level]) => (
              <div
                key={t}
                className="relative flex flex-col gap-1.5 overflow-hidden rounded-[28px] border border-border bg-white p-7 pb-[124px]"
              >
                <h3 className="text-[22px]">{t}</h3>
                <p>{d}</p>
                <WaterLine height={level} />
              </div>
            ))}
          </div>
        </section>

        <section
          id="how"
          className="flex flex-col gap-7 rounded-[36px] border border-border bg-white p-7 sm:p-14"
        >
          <SectionTitle>How it works</SectionTitle>
          {/* Real photos from the team's prototyping, under a dark fade so the text stays readable */}
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
            {[
              ["Drop", "Place a pod in standing water.", "/images/prototype-pod-shells.jpg", "Hands pressing soft pod shells into a mould"],
              ["Release", "The pod is designed to let out Bti slowly over time.", "/images/lab-mixing-shell.jpg", "Gloved hands stirring the shell mixture in a beaker"],
              ["Target", "Larvae eat the Bti, which damages their gut.", "/images/pod-ingredients.jpg", "The pod's ingredients on a lab bench, including Bt larvicide powder"],
            ].map(([t, d, src, alt], i) => (
              <li key={t} className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[28px] bg-foreground p-7 text-white">
                <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 340px, 100vw" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#04130E] via-[#04130E]/70 to-[#04130E]/0" />
                <div className="relative flex flex-col gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white font-semibold text-primary">
                    {i + 1}
                  </span>
                  <h3 className="text-[26px]">{t}</h3>
                  <p className="text-white/90">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          {/* A dictionary entry rather than another card */}
          <div className="grid items-center gap-4 rounded-[28px] bg-primary p-7 text-white sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-10">
            <p className="font-heading text-[clamp(64px,9vw,112px)] leading-none">Bti</p>
            <div className="flex flex-col gap-2">
              <h3 className="text-[22px]">What is Bti?</h3>
              <p className="text-secondary">
                Short for <em>Bacillus thuringiensis israelensis</em>, a bacterium found in soil. It makes proteins that
                are toxic to the larvae of mosquitoes and some related flies. It is used for mosquito control in many
                countries.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>See MosquiPods in action</SectionTitle>
          <ScrollVideo id="1130655612" />
        </section>

        <section id="testing" className="flex flex-col gap-6">
          <SectionTitle>What we&apos;ve tested so far</SectionTitle>
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
            {/* Two ruled lists in one sheet, like a field log */}
            <div className="grid rounded-[28px] border border-border bg-white sm:grid-cols-2">
              {[
                ["Where", ["School coolers", "Buckets and tanks", "Society drains", "Shaded outdoor water"]],
                ["What we watched", ["How the pod dissolves", "Water clarity and residue", "How long release lasts", "Larval activity"]],
              ].map(([t, items], i) => (
                <div key={t as string} className={`p-8 ${i ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}>
                  <h3 className="text-[22px]">{t}</h3>
                  <ul className="mt-4">
                    {(items as string[]).map((item) => (
                      <li key={item} className="border-t border-border py-3 last:pb-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {/* Dashed edge: this part is not done yet */}
            <div className="flex flex-col gap-3 rounded-[28px] border-2 border-dashed border-primary/50 p-8">
              <h3 className="text-[22px]">What&apos;s still to do</h3>
              <p>
                Our observations so far are descriptive. We still need measured results, such as larval counts compared
                against untreated water.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-10 rounded-[36px] bg-secondary p-7 sm:p-14">
          <SectionTitle>Where we&apos;re headed</SectionTitle>
          {/* A timeline: filled dot for now, ring for next, dashed ring for later */}
          <ol className="grid gap-10 sm:grid-cols-3 sm:gap-6">
            {[
              ["Now: better prototype", "Prototyping was hard at first, and we're still improving the pod.", "bg-primary"],
              ["Next: measured trials", "Controlled tests with numbers we can compare and share.", "border-[3px] border-primary bg-secondary"],
              ["Later: communities", "Explore work with housing societies, local bodies and NGOs.", "border-[3px] border-dashed border-primary/60 bg-secondary"],
            ].map(([t, d, dot], i, all) => (
              <li key={t} className="relative flex flex-col gap-2 pt-12">
                {i < all.length - 1 && (
                  <span aria-hidden className="absolute left-7 right-[-24px] top-[11px] hidden h-0.5 bg-primary/25 sm:block" />
                )}
                <span aria-hidden className={`absolute left-0 top-0 h-6 w-6 rounded-full ${dot}`} />
                <h3 className="text-xl">{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Get involved</SectionTitle>
          <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr_1fr]">
            <Link
              href="/dashboard"
              className="relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-[28px] bg-primary p-7 text-white no-underline transition-[background-color,transform] duration-200 ease-out hover:bg-primary/90 active:scale-[0.99]"
            >
              {/* Map-like dot grid */}
              <span
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1.5px,transparent_1.5px)] [background-size:22px_22px]"
              />
              <h3 className="relative text-2xl">Explore the map</h3>
              <p className="relative text-secondary">See where pods are deployed and where they&apos;re needed.</p>
            </Link>
            <Link
              href="/report"
              className="relative flex min-h-[220px] flex-col overflow-hidden rounded-[28px] border border-border bg-white p-7 pb-20 no-underline transition-[border-color,transform] duration-200 ease-out hover:border-primary active:scale-[0.99]"
            >
              <h3 className="text-xl text-primary">Report standing water</h3>
              <p className="text-foreground">Spotted a breeding spot? Tell us where.</p>
              <WaterLine height={52} />
            </Link>
            <Link
              href="/request"
              className="flex min-h-[220px] flex-col justify-between gap-6 rounded-[28px] bg-secondary p-7 no-underline transition-[background-color,transform] duration-200 ease-out hover:bg-[#D2E6DF] active:scale-[0.99]"
            >
              <div>
                <h3 className="text-xl text-primary">Request a deployment</h3>
                <p className="text-foreground">Ask for a pod to be placed at your location.</p>
              </div>
              <ArrowRight aria-hidden className="h-6 w-6 text-primary" />
            </Link>
          </div>
        </section>

        <section id="faq" className="flex flex-col gap-4">
          <SectionTitle>Questions people ask</SectionTitle>
          {/* Ruled question and answer rows instead of stacked cards */}
          <dl className="border-b border-border">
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
              <div key={q} className="grid gap-2 border-t border-border py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-10">
                <dt className="font-heading text-xl">{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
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
