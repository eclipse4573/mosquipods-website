"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { CheckCircle, X, MapPin } from "lucide-react"
import { supabase, supabaseConfigured } from "@/lib/supabaseClient"
import ImageUpload from "@/components/image-upload"

const countryCodes = [
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "US/Canada", flag: "🇺🇸" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+971", country: "UAE", flag: "🇦🇪" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+65", country: "Singapore", flag: "🇸🇬" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+33", country: "France", flag: "🇫🇷" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
  { code: "+39", country: "Italy", flag: "🇮🇹" },
  { code: "+34", country: "Spain", flag: "🇪🇸" },
  { code: "+7", country: "Russia", flag: "🇷🇺" },
  { code: "+55", country: "Brazil", flag: "🇧🇷" },
  { code: "+27", country: "South Africa", flag: "🇿🇦" },
  { code: "+52", country: "Mexico", flag: "🇲🇽" },
  { code: "+62", country: "Indonesia", flag: "🇮🇩" },
  { code: "+60", country: "Malaysia", flag: "🇲🇾" },
  { code: "+66", country: "Thailand", flag: "🇹🇭" },
  { code: "+92", country: "Pakistan", flag: "🇵🇰" },
  { code: "+880", country: "Bangladesh", flag: "🇧🇩" },
  { code: "+94", country: "Sri Lanka", flag: "🇱🇰" },
  { code: "+977", country: "Nepal", flag: "🇳🇵" },
  { code: "+234", country: "Nigeria", flag: "🇳🇬" },
  { code: "+254", country: "Kenya", flag: "🇰🇪" },
]

export default function ReportForm() {
  const [submitted, setSubmitted] = useState(false)
  const [caseNumber, setCaseNumber] = useState<string>("")
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [locationMethod, setLocationMethod] = useState<"pin" | "manual">("manual")
  const [showMapThumbnail, setShowMapThumbnail] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    address: "",
    exactAddress: "",
    description: "",
    severity: "moderate",
    latitude: "",
    longitude: "",
  })
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const lat = params.get("lat")
      const lng = params.get("lng")
      const addr = params.get("address")

      if (lat && lng) {
        setFormData((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
          address: addr || `Location: ${Number.parseFloat(lat).toFixed(4)}, ${Number.parseFloat(lng).toFixed(4)}`,
        }))
        setLocationMethod("pin")
        setShowMapThumbnail(true)
      }
    }
  }, [])

  const generateCaseNumber = async () => {
    const { data, error } = await supabase
      .from("reports")
      .select("case_number")
      .order("id", { ascending: false })
      .limit(1)

    let nextNumber = 40
    if (data && data.length > 0 && data[0].case_number) {
      const lastNumber = Number.parseInt(data[0].case_number.replace("R-", ""))
      nextNumber = lastNumber + 1
    }

    return `R-${nextNumber}`
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    if (name === "phone") {
      const numericValue = value.replace(/[^0-9]/g, "")
      setFormData((prev) => ({
        ...prev,
        phone: numericValue,
      }))
      return
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!supabaseConfigured) {
      e.preventDefault()
      alert("Submissions aren't switched on yet. Please check back soon, or email mosquipods@gmail.com.")
      return
    }
    e.preventDefault()

    const newCaseNumber = await generateCaseNumber()

    const submitData: any = {
      name: formData.name,
      email: formData.email,
      phone: `${formData.countryCode} ${formData.phone}`,
      description: formData.description,
      severity: formData.severity,
      case_number: newCaseNumber,
    }

    if (formData.address) {
      submitData.address = formData.address
    }

    if (formData.exactAddress) {
      submitData.exact_address = formData.exactAddress
    }

    if (formData.latitude && formData.longitude) {
      submitData.latitude = formData.latitude
      submitData.longitude = formData.longitude
    }

    if (imageFile) {
      try {
        const formData = new FormData()
        formData.append("file", imageFile)

        const uploadResponse = await fetch("/api/upload-image", {
          method: "POST",
          body: formData,
        })

        if (uploadResponse.ok) {
          const { url } = await uploadResponse.json()
          submitData.image_url = url
        } else {
          console.error("Image upload failed")
        }
      } catch (error) {
        console.error("Image upload error:", error)
      }
    }

    const { error } = await supabase.from("reports").insert([submitData])

    if (error) {
      console.error("Supabase insert error:", error)
      alert("Error submitting report. Check console.")
      return
    }

    setCaseNumber(newCaseNumber)
    setSubmitted(true)
    setShowSuccessMessage(true)
  }

  const handleCloseCaseNumber = () => {
    setSubmitted(false)
    setCaseNumber("")
    setFormData({
      name: "",
      email: "",
      countryCode: "+91",
      phone: "",
      address: "",
      exactAddress: "",
      description: "",
      severity: "moderate",
      latitude: "",
      longitude: "",
    })
    setImageFile(null)
    setShowMapThumbnail(false)
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Report Stagnant Water</h1>
          <p className="text-lg text-muted-foreground">
            Help us identify areas where mosquitoes breed. Your reports help prioritize deployment.
          </p>
        </div>

        {showSuccessMessage && !submitted && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-start justify-between animate-in fade-in slide-in-from-top-2">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-green-900">Thank you for requesting deployment!</p>
                <p className="text-sm text-green-700 mt-1">We will reach out to you soon.</p>
              </div>
            </div>
            <button
              onClick={() => setShowSuccessMessage(false)}
              className="text-green-600 hover:text-green-800 transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {submitted ? (
          <Card className="border-green-200 bg-green-50 relative">
            <button
              onClick={handleCloseCaseNumber}
              className="absolute top-4 right-4 text-green-700 hover:text-green-900 transition-colors z-10"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            <CardContent className="pt-12 pb-12 text-center space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="w-16 h-16 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-green-900 mb-2">Report Submitted!</h2>
                <div className="bg-white border-2 border-green-600 rounded-lg px-6 py-3 inline-block mb-3">
                  <p className="text-sm text-green-800 font-medium">Your Case Number</p>
                  <p className="text-3xl font-bold text-green-900">{caseNumber}</p>
                </div>
                <p className="text-green-800">
                  Thank you for helping protect your community. We'll review your report and take action.
                </p>
              </div>
              <Button asChild className="bg-primary hover:bg-primary/90 text-white mt-4">
                <Link href="/dashboard">View Map</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-3">Location Method</label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setLocationMethod("manual")}
                      className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                        locationMethod === "manual"
                          ? "border-primary bg-primary/5"
                          : "border-input hover:border-primary/50"
                      }`}
                    >
                      <div className="font-medium">Manual Entry</div>
                      <div className="text-xs text-muted-foreground">Type address</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLocationMethod("pin")
                        window.location.href = "/dashboard?mode=drop-pin&returnTo=report"
                      }}
                      className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                        locationMethod === "pin"
                          ? "border-primary bg-primary/5"
                          : "border-input hover:border-primary/50"
                      }`}
                    >
                      <div className="font-medium">Drop Pin on Map</div>
                      <div className="text-xs text-muted-foreground">Select location</div>
                    </button>
                  </div>
                </div>

                {showMapThumbnail && formData.latitude && formData.longitude && (
                  <div className="relative">
                    <div className="bg-muted border-2 border-primary rounded-lg p-3">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                          <iframe
                            src={`https://www.openstreetmap.org/export/embed.html?bbox=${Number.parseFloat(formData.longitude) - 0.01},${Number.parseFloat(formData.latitude) - 0.01},${Number.parseFloat(formData.longitude) + 0.01},${Number.parseFloat(formData.latitude) + 0.01}&layer=mapnik&marker=${formData.latitude},${formData.longitude}`}
                            className="w-32 h-32 rounded border border-border"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium">Selected Location</span>
                          </div>
                          <p className="text-xs text-muted-foreground break-words">{formData.address}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {Number.parseFloat(formData.latitude).toFixed(4)},{" "}
                            {Number.parseFloat(formData.longitude).toFixed(4)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setShowMapThumbnail(false)
                            setFormData((prev) => ({ ...prev, latitude: "", longitude: "", address: "" }))
                            setLocationMethod("manual")
                          }}
                          className="flex-shrink-0 text-muted-foreground hover:text-foreground"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number (WhatsApp/SMS)</label>
                  <div className="flex gap-2">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="w-32 px-2 py-2 border border-input rounded-md bg-background text-sm"
                    >
                      {countryCodes.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.flag} {country.code}
                        </option>
                      ))}
                    </select>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      required
                      className="flex-1"
                      pattern="[0-9]*"
                      inputMode="numeric"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">We'll contact you via WhatsApp or SMS</p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Location Address</label>
                  <Input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street address, city, zip code"
                    className="w-full"
                    readOnly={locationMethod === "pin"}
                  />
                  {!showMapThumbnail && formData.latitude && formData.longitude && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Coordinates: {Number.parseFloat(formData.latitude).toFixed(4)},{" "}
                      {Number.parseFloat(formData.longitude).toFixed(4)}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Exact Address</label>
                  <Input
                    name="exactAddress"
                    value={formData.exactAddress}
                    onChange={handleChange}
                    placeholder="Building name, floor, apartment number, etc."
                    className="w-full"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Add specific details like building name, floor, or unit number
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Severity</label>
                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="low">Low - Small puddles</option>
                    <option value="moderate">Moderate - Standing water in multiple places</option>
                    <option value="high">High - Large standing water bodies</option>
                    <option value="critical">Critical - Severe mosquito breeding ground</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the stagnant water area, what caused it, and any visible signs of mosquitoes..."
                    required
                    rows={6}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Photo <span className="text-red-500">*</span>
                  </label>
                  <ImageUpload onImageSelect={setImageFile} currentImage={imageFile} />
                  <p className="text-xs text-muted-foreground mt-1">
                    Required. Photos will be verified by AI to ensure legitimacy.
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <strong>Tip:</strong> Include details like type of standing water (puddle, pond, clogged drain),
                    size estimates, and photos if possible.
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg font-medium"
                  disabled={!imageFile}
                >
                  Submit Report
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <Card className="mt-8 bg-muted/40">
          <CardHeader>
            <CardTitle className="text-lg">Why Report?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-3">
              <div className="text-xl">🎯</div>
              <div>
                <p className="font-medium">Targeted Deployment</p>
                <p className="text-sm text-muted-foreground">
                  Your reports help us deploy MosquiPods where they're needed most
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-xl">🌍</div>
              <div>
                <p className="font-medium">Community Impact</p>
                <p className="text-sm text-muted-foreground">Together, we create healthier neighborhoods</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-xl">💪</div>
              <div>
                <p className="font-medium">Empower Action</p>
                <p className="text-sm text-muted-foreground">Be part of the solution to mosquito-borne diseases</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
