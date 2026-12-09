import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>

          <h1 className="text-4xl font-bold mb-2">MosquiPod Demonstration Videos</h1>
          <p className="text-lg text-muted-foreground">
            Watch how MosquiPods work to eliminate mosquitoes at the source
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="aspect-video">
              <iframe
                src="https://player.vimeo.com/video/1036690488?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=0&loop=1&muted=1&title=0&byline=0&portrait=0&outro=0&dnt=1"
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                title="MosquiPod Demonstration 1"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">How MosquiPods Work</h2>
              <p className="text-muted-foreground">
                See how our biodegradable pods release larvicide to prevent mosquito breeding in stagnant water.
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="aspect-video">
              <iframe
                src="https://player.vimeo.com/video/1139557619?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=0&loop=1&muted=1&title=0&byline=0&portrait=0&outro=0&dnt=1"
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                title="MosquiPod Demonstration 2"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">Field Testing & Results</h2>
              <p className="text-muted-foreground">
                Watch real-world testing of MosquiPods in various water sources and see the impact.
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="aspect-video">
              <iframe
                src="https://player.vimeo.com/video/1036690488?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=0&loop=1&muted=1&title=0&byline=0&portrait=0&dnt=1"
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                title="MosquiPod Demonstration 3"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">Community Impact</h2>
              <p className="text-muted-foreground">
                Learn about the impact MosquiPods are making in communities across India.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to make a difference?</h3>
          <p className="text-muted-foreground mb-6">
            Request MosquiPod deployment in your area or report stagnant water locations
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg">
              <Link href="/request">Request Deployment</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/report">Report Water</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
