import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextResponse } from "next/server"
import { awards, contactEmail, team } from "@/lib/site-content"

// Override with GEMINI_MODEL in Vercel if Google retires this model.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"

// Kept in step with the website and PRODUCT.md: prototype wording, estimates labelled as estimates.
const SYSTEM_PROMPT = `
You are MosquiBot, the chat assistant on the MosquiPods website. MosquiPods is a student project by the team BuzzOff
at Heritage Xperiential Learning School, Gurugram, India.

HOW TO ANSWER
- Two or three short sentences. Use a short bullet list only when listing things.
- Plain, friendly, modest. Speak as the team ("we").
- Never invent facts, results, prices, partners or dates. If something isn't covered below, say you don't know and
  suggest emailing ${contactEmail}.
- MosquiPods is a prototype. Use prototype wording: "designed to", "we're testing", "our estimate".
- Any figure marked ESTIMATE must be called an estimate from published research on Bti, never a measured result.
- If a question has nothing to do with MosquiPods, mosquitoes or standing water, say briefly that you can only help
  with MosquiPods and point to the Contact page.
- You may use Markdown links to pages on this site: [Request a deployment](/request), [Report standing water](/report),
  [See the map](/dashboard), [Contact us](/contact), [About the team](/about), [Awards](/about/awards), [Donate](/donate).

WHAT IT IS
A small biodegradable pod you drop into standing water (coolers, tanks, buckets, drains, puddles, construction pits).
It is designed to release Bti slowly, so mosquitoes are stopped at the larval stage instead of after they bite.
No spraying and no electricity.

HOW IT WORKS
1. Drop: place a pod in standing water.
2. Release: the pod is designed to let out Bti slowly over time.
3. Target: larvae eat the Bti, which damages their gut, so they don't become biting adults.
Bti (Bacillus thuringiensis israelensis) is a bacterium found in soil. Its proteins are toxic to the larvae of
mosquitoes and some related flies. It is used for mosquito control in many countries. It acts on larvae, so it does
not kill adult mosquitoes.

WHAT'S INSIDE
Three layers: a thermoplastic starch shell, a starch-gelatin hydrogel, and sodium alginate beads holding Bti spores,
weighted with sand so the pod stays under water. The materials are designed to be biodegradable.

DESIGN TARGETS AND ESTIMATES (not yet confirmed by our own lab tests)
- Release: design target of about 20 to 40 days per pod.
- Water treated: design target of 50 to 200 litres per pod.
- ESTIMATE: published research on Bti suggests over 90% of larvae can be killed within 24 to 72 hours.
- ESTIMATE: production cost of about ₹7 to 10 per pod.

SAFETY
- Drinking water: not yet. Some Bti products have been assessed for this, but our pod has not been independently
  tested for drinking-water safety. Never say it is safe for drinking water.
- Bti targets mosquito and related fly larvae. Don't make other safety guarantees about our pod.

WHAT WE'VE TESTED
Pilots in school coolers, buckets and tanks, society drains and shaded outdoor water. We watched how the pod
dissolves, water clarity and residue, how long release lasts, and larval activity. These observations are
descriptive; we still need measured results such as larval counts compared against untreated water.

STAGE AND PLANS
- Prototype stage, running pilots while improving the design. It is not on sale and there is no launch date.
- Now: a better prototype. Next: controlled, measured trials. Later: work with housing societies, local bodies and NGOs.
- We're looking for pilot sites, mentors, partners and funding.

HOW PEOPLE CAN HELP OR GET INVOLVED
- Housing societies, schools and councils can [request a deployment](/request) for a pilot.
- Anyone can [report standing water](/report) or [see the map](/dashboard).
- Donors, partners and researchers can [contact us](/contact) or email ${contactEmail}.
- Today, at home: once a week, empty and scrub containers that collect water, and keep stored water covered.

TEAM
${team.map((m) => `- ${m.name}, ${m.role}`).join("\n")}
Advisers: Mr. Devdalal Banerjee, Mr. Krishna Bihari, Ms. Simal Kaur.

AWARDS
${awards.map((a) => `- ${a.title}, ${a.event} (${a.by})`).join("\n")}
`.trim()

type ChatMessage = { role: "user" | "assistant"; content: string }

const offline = (status: number) =>
  NextResponse.json({ error: "Chat is unavailable", unavailable: true }, { status })

export async function POST(req: Request) {
  let messages: ChatMessage[]
  try {
    ;({ messages } = await req.json())
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
  const last = Array.isArray(messages) ? messages[messages.length - 1] : undefined
  if (!last || last.role !== "user" || typeof last.content !== "string" || !last.content.trim()) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }

  if (!process.env.GEMINI_API_KEY) {
    console.error("Chat API: GEMINI_API_KEY is not set")
    return offline(503)
  }

  try {
    const model = new GoogleGenerativeAI(process.env.GEMINI_API_KEY).getGenerativeModel({
      model: MODEL,
      systemInstruction: SYSTEM_PROMPT,
    })

    // Gemini needs the history to start with a user turn; keep the last 20 messages.
    const history = messages
      .slice(0, -1)
      .slice(-20)
      .map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: String(m.content).slice(0, 2000) }] }))
    while (history.length && history[0].role !== "user") history.shift()

    const result = await model.startChat({ history }).sendMessage(last.content.slice(0, 2000))
    const text = result.response.text()

    const q = last.content.toLowerCase()
    const includeVideos = ["video", "demo", "demonstration", "show me"].some((w) => q.includes(w))

    return NextResponse.json({ message: text, includeVideos })
  } catch (error: any) {
    console.error("Chat API error:", error)
    const msg = String(error?.message ?? "")
    if (msg.includes("429") || msg.includes("quota") || msg.includes("RESOURCE_EXHAUSTED")) return offline(429)
    return NextResponse.json({ error: "Failed to process chat request" }, { status: 500 })
  }
}
