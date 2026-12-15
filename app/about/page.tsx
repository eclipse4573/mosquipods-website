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
          {/* Editorial column, no box: the photo beside it carries the weight */}
          <div className="flex flex-[1_1_420px] flex-col gap-4 border-l-4 border-primary py-2 pl-6 sm:pl-8">
            <h2 className="text-[30px]">Our story</h2>
            {/* DRAFT copy: edit freely */}
            <p className="text-[21px] leading-snug">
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
          {/* Mission over a green-toned photo of the pod's ingredients */}
          <div className="relative flex min-h-[480px] flex-col justify-end gap-4 overflow-hidden rounded-[28px] bg-primary p-8 text-white sm:p-10">
            <Image
              src="/images/pod-ingredients.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover opacity-60 mix-blend-luminosity"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary from-45% via-primary/80 to-primary/10" />
            <h2 className="relative text-[30px]">Our mission</h2>
            <p className="relative font-heading text-[clamp(22px,2.4vw,28px)] leading-snug">
              To make it easy for anyone, from a school to a housing society, to stop mosquitoes where they breed, in a
              way that is simple to use and built on a biological larvicide.
            </p>
            <p className="relative text-secondary">
              We&apos;re still at the prototype stage, and we want to earn trust with measured results before making
              bigger claims.
            </p>
          </div>
          {/* A page from a lab notebook: ruled lines and a margin */}
          <div className="relative flex flex-col gap-3 overflow-hidden rounded-[28px] border border-border bg-[#FBFCF8] p-8 pl-12 sm:pl-14">
            <span
              aria-hidden
              className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,rgba(0,97,73,0.10)_31px,rgba(0,97,73,0.10)_32px)] [background-position:0_20px]"
            />
            <span aria-hidden className="absolute bottom-0 left-8 top-0 w-px bg-[#C9563B]/40 sm:left-10" />
            <h2 className="relative text-[30px] leading-8">What we&apos;ve learned</h2>
            <p className="relative leading-8">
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
