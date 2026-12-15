import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { awards } from "@/lib/site-content"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollVideo from "@/components/scroll-video"
import TeamGrid from "@/components/team-grid"
import AboutTabs from "@/components/about-tabs"
import SocialLinks from "@/components/social-links"
import Image from "next/image"
import { PageShell } from "@/components/ui-bits"

export const metadata: Metadata = { title: "About MosquiPods" }

const leadAward = awards.find((a) => a.lead)

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />
      <PageShell>
        <header className="flex flex-col gap-4 rounded-[36px] bg-muted p-7 sm:p-16">
          <AboutTabs current="/about" />
          <h1 className="text-[clamp(40px,5.5vw,64px)] leading-[1.05]">About MosquiPods</h1>
          <p className="text-xl text-muted-foreground">
            We&apos;re a team of students building a small slow-release pod that targets mosquito larvae in standing
            water.
          </p>
          {leadAward && (
            <Link
              href="/about/awards"
              className="group mt-2 inline-flex w-fit min-h-11 items-center font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-[text-decoration-color] duration-200 ease-out hover:decoration-primary"
            >
              <span>
                1st place, {leadAward.event}
                <ArrowRight className="ml-1.5 inline h-4 w-4 align-[-0.15em] transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </span>
            </Link>
          )}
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
          {/* From the team's deck (slide 9): shaping prototype pod shells */}
          <div className="relative aspect-[4/3] w-full flex-[1_1_340px] overflow-hidden rounded-[28px]">
            <Image
              src="/images/prototype-pod-shells.jpg"
              alt="Hands pressing soft starch pod shells into a black silicone mould"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
          <ScrollVideo id="1139557619" poster="/images/lab-mixing-shell.jpg" posterAlt="Gloved hands stirring the starch shell mixture in a beaker" />
          <ScrollVideo id="1139560402" poster="/images/pod-ingredients.jpg" posterAlt="The pod's ingredients on a lab bench: glycerol, calcium chloride, Bt larvicide powder and sodium alginate" />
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

        <section className="flex flex-col gap-8">
          <h2 className="text-4xl">The team</h2>
          <TeamGrid />
        </section>

        <section className="flex flex-col gap-5 border-t border-border pt-12 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[30px] leading-tight">Follow the prototype as it changes</h2>
          <SocialLinks />
        </section>
      </PageShell>
      <Footer />
    </main>
  )
}
