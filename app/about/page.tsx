import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollVideo from "@/components/scroll-video"
import TeamGrid from "@/components/team-grid"
import { PageShell, PhotoSlot } from "@/components/ui-bits"

export const metadata: Metadata = { title: "About MosquiPods" }

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />
      <PageShell>
        <header className="flex flex-col gap-4 rounded-[36px] bg-muted p-7 sm:p-16">
          <h1 className="text-[clamp(40px,5.5vw,64px)] leading-[1.05]">About MosquiPods</h1>
          <p className="text-xl text-muted-foreground">
            We&apos;re a team of students building a small slow-release pod that targets mosquito larvae in standing
            water.
          </p>
        </header>

        <section className="flex flex-wrap gap-4">
          <div className="flex flex-[1_1_420px] flex-col gap-3 rounded-[28px] border border-border bg-white p-8">
            <h2 className="text-[30px]">Our story</h2>
            {/* DRAFT copy: edit freely */}
            <p>
              Mosquito season keeps coming back to the same places: desert coolers, uncovered tanks, slow society
              drains and shaded corners where water sits. We noticed that most of what gets done is aimed at adult
              mosquitoes, after they are already biting.
            </p>
            <p>
              So we asked a simpler question: what if we stopped them at the larval stage, in the water itself? That
              question turned into MosquiPods, a pod you drop into standing water that is designed to release Bti, a
              biological larvicide, slowly over time.
            </p>
          </div>
          {/* TODO: replace with a real team or testing photo */}
          <PhotoSlot label="Team or testing photo" className="aspect-[4/3] w-full flex-[1_1_340px]" />
        </section>

        <section className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
          <ScrollVideo id="1139557619" />
          <ScrollVideo id="1139560402" />
        </section>

        <section className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
          <div className="flex flex-col gap-3 rounded-[28px] bg-primary p-8 text-white">
            <h2 className="text-[30px]">Our mission</h2>
            <p className="text-secondary">
              To make it easy for anyone, from a school to a housing society, to stop mosquitoes where they breed, in a
              way that is simple to use and built on a biological larvicide. We&apos;re still at the prototype stage,
              and we want to earn trust with measured results before making bigger claims.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-[28px] bg-secondary p-8">
            <h2 className="text-[30px]">What we&apos;ve learned</h2>
            <p>
              Prototyping was harder than we expected. Getting a pod to dissolve slowly and predictably in different
              kinds of water took many rounds of changes, and we&apos;re still improving it. Our tests so far have been
              observations, so our next step is controlled trials with numbers we can compare and share.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-4xl">The team</h2>
          <TeamGrid />
        </section>
      </PageShell>
      <Footer />
    </main>
  )
}
