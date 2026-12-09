"use client"
import { Button } from "@/components/ui/button"
import type React from "react"
import type { JSX } from "react/jsx-runtime" // Import JSX to fix the undeclared variable error

import { Input } from "@/components/ui/input"
import { MessageCircle, Send, Bot, User, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  includeVideos?: boolean
}

function parseMarkdown(text: string) {
  // Match markdown links: [text](url)
  const linkRegex = /\[([^\]]+)\]$$([^)]+)$$/g
  const parts: (string | JSX.Element)[] = []
  let lastIndex = 0
  let match

  while ((match = linkRegex.exec(text)) !== null) {
    const beforeLink = text.substring(lastIndex, match.index)
    if (beforeLink) {
      parts.push(...parseBold(beforeLink))
    }

    parts.push(
      <a
        key={match.index}
        href={match[2]}
        className="text-primary underline hover:text-primary/80"
        target="_blank"
        rel="noopener noreferrer"
      >
        {match[1]}
      </a>,
    )

    lastIndex = match.index + match[0].length
  }

  const remaining = text.substring(lastIndex)
  if (remaining) {
    parts.push(...parseBold(remaining))
  }

  return parts.length > 0 ? parts : parseBold(text)
}

function parseBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`bold-${index}`} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <span key={`text-${index}`}>{part}</span>
  })
}

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showTooltip, setShowTooltip] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false)
    }, 10000)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = async (e: React.FormEvent, quickQuestion?: string) => {
    e.preventDefault()
    const messageContent = quickQuestion || input
    if (!messageContent.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageContent,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 429 || data.isQuotaError) {
          const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content:
              "⚠️ The chatbot has reached its usage limit for now. For immediate assistance, please:\n\n• Visit our Contact page\n• Email us directly\n• Check our FAQ section\n\nThe bot will be back online soon. Thank you for your patience!",
          }
          setMessages((prev) => [...prev, errorMessage])
          return
        }
        throw new Error(data.error || "Failed to get response")
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        includeVideos: data.includeVideos,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again or contact us directly for assistance.",
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickQuestion = (question: string) => {
    const syntheticEvent = { preventDefault: () => {} } as React.FormEvent
    handleSubmit(syntheticEvent, question)
  }

  return (
    <>
      {!isOpen && showTooltip && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 bg-white border border-border shadow-lg rounded-lg p-3 max-w-xs z-50 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-start gap-2">
            <Bot className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-foreground flex-1">Need help? Ask me anything about MosquiPods!</p>
            <button
              onClick={() => setShowTooltip(false)}
              className="hover:bg-muted rounded p-0.5 transition flex-shrink-0"
              aria-label="Dismiss tooltip"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 z-50"
          aria-label="Open chat"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-96 h-full sm:h-[600px] sm:max-h-[calc(100vh-3rem)] bg-white border-t sm:border border-border sm:rounded-xl shadow-2xl flex flex-col z-50">
          <div className="bg-primary text-white p-4 sm:rounded-t-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <h3 className="font-semibold">MosquiBot</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded p-1 transition"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 px-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">How can I help?</h4>
                  <p className="text-sm text-muted-foreground">Ask me about MosquiPods</p>
                </div>
                <div className="grid gap-2 w-full mt-4">
                  <button
                    onClick={() => handleQuickQuestion("What are MosquiPods? How do they work?")}
                    className="text-left text-xs p-2 rounded-lg border border-border hover:bg-muted/50 transition"
                  >
                    What are MosquiPods? How do they work?
                  </button>
                  <button
                    onClick={() => handleQuickQuestion("Are MosquiPods biodegradable?")}
                    className="text-left text-xs p-2 rounded-lg border border-border hover:bg-muted/50 transition"
                  >
                    Are MosquiPods biodegradable?
                  </button>
                  <button
                    onClick={() => handleQuickQuestion("How can I get MosquiPods deployed?")}
                    className="text-left text-xs p-2 rounded-lg border border-border hover:bg-muted/50 transition"
                  >
                    How can I get MosquiPods deployed?
                  </button>
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                    message.role === "user" ? "bg-primary text-white" : "bg-muted text-foreground border border-border"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{parseMarkdown(message.content)}</div>

                  {message.includeVideos && (
                    <div className="mt-3 space-y-3">
                      <p className="font-semibold">Here's our MosquiPod demonstration video:</p>
                      <div className="w-full aspect-video rounded border border-border bg-black overflow-hidden">
                        <iframe
                          src="https://player.vimeo.com/video/1130655612?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=0&loop=1&muted=0&title=0&byline=0&portrait=0&dnt=1"
                          className="w-full h-full"
                          frameBorder="0"
                          allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                          allowFullScreen
                          title="MosquiPod Demonstration"
                        />
                      </div>
                    </div>
                  )}
                </div>
                {message.role === "user" && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-muted rounded-lg px-3 py-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={(e) => handleSubmit(e)} className="border-t border-border p-3">
            <div className="flex gap-2">
              <Input
                name="message"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about MosquiPods..."
                className="flex-1 text-sm"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading} className="flex-shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
