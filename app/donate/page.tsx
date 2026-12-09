import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { PageShell } from "@/components/ui-bits"

export const metadata: Metadata = { title: "Donate | MosquiPods" }

export default function DonatePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageShell>
        <header className="flex flex-col gap-4 rounded-[36px] bg-muted p-7 sm:p-16">
          <h1 className="text-[clamp(40px,5.5vw,64px)] leading-[1.05]">Donate</h1>
          <p className="text-xl text-muted-foreground">Coming soon.</p>
        </header>
      </PageShell>
      <Footer />
    </main>
  )
}
