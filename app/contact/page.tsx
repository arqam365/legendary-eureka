"use client"

import { FaqSection } from "@/components/FaqSection"
import { CONTACT_FAQ } from "@/lib/faqs"
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { track } from "@/lib/analytics"
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site"
import { WhatsAppLink } from "@/components/WhatsAppLink"
import { CAPABILITIES, OFFERS, SERVICES, getOffer } from "@/lib/services"
import { CASE_STUDIES, CLIENT_COUNTRIES, CLIENT_PROJECTS } from "@/lib/case-studies"
import Link from "next/link"

const FEATURED = CASE_STUDIES.filter((c) => c.featured && c.kind === "client")
import axios from "axios"
import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle, Globe, Loader2, ArrowRight, MessageCircle,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"

const revealOnce: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
}
const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
}

/** Offer pages link here as /contact?offer=<id>. Suspense keeps the rest of the page static. */
function OfferPrefill({ onOffer }: { onOffer: (title: string) => void }) {
  const offer = getOffer(useSearchParams().get("offer") ?? "")
  useEffect(() => { if (offer) onOffer(offer.title) }, [offer, onOffer])
  return null
}

export default function ContactPage() {
  const { toast } = useToast()
  const started = useRef(false)
  const successRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
    website: "", // honeypot
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const prefill = React.useCallback((title: string) => setFormData((p) => (p.service ? p : { ...p, service: title })), [])
  /** Offer id for analytics: a fixed slug, never free text. */
  const offerParam = () => SERVICES.find((s) => s.title === formData.service)?.id ?? (formData.service ? "other" : "none")

  const budgetRanges = useMemo(
    () => [
      "Under $10K",
      "$10K – $25K",
      "$25K – $50K",
      "$50K – $100K",
      "$100K – $250K",
      "$250K+",
      "Not sure yet",
    ],
    []
  )

  const validate = () => {
    const next: Record<string, string> = {}
    if (!formData.name.trim()) next.name = "Please enter your full name."
    if (!formData.email.trim()) next.email = "Email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      next.email = "Enter a valid email."
    if (formData.phone && !/^[+()\-\d\s]{7,}$/.test(formData.phone))
      next.phone = "Enter a valid phone number."
    if (!formData.message.trim() || formData.message.trim().length < 20)
      next.message = "Please provide at least 20 characters."
    if (!formData.service) next.service = "Choose what you need help with."
    return next
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    if (!started.current) {
      started.current = true
      track("consultation_enquiry_start", { page_path: "/contact", form_id: "contact", offer: offerParam() })
    }
    setFormData((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.website) return // honeypot

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      track("consultation_enquiry_error", { page_path: "/contact", form_id: "contact", error_category: "validation" })
      toast({ title: "Please fix the highlighted fields.", variant: "destructive" })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await axios.post("/api/contact", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        company: formData.company.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        budget: formData.budget,
        message: formData.message.trim(),
      })

      if (res.data?.success) {
        track("consultation_enquiry_submit", { page_path: "/contact", form_id: "contact", offer: offerParam() })
        setIsSubmitted(true)
        setFormData({ name: "", email: "", company: "", phone: "", service: "", budget: "", message: "", website: "" })
      } else {
        throw new Error(res.data?.error || "Failed to submit.")
      }
    } catch (error: any) {
      const status = error?.response?.status
      track("consultation_enquiry_error", {
        page_path: "/contact",
        form_id: "contact",
        error_category: status === 429 ? "rate_limit" : status === 400 ? "validation" : "server",
      })
      toast({
        title: "Submission failed",
        description: error?.response?.data?.error ?? error?.message ?? "Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const messageLen = formData.message.trim().length

  useEffect(() => {
    if (isSubmitted) successRef.current?.focus()
  }, [isSubmitted])

  return (
    <div className="min-h-screen bg-white">
      <Suspense fallback={null}><OfferPrefill onOffer={prefill} /></Suspense>
      <Navigation />

      {/* Hero */}
      <section className="bg-gray-50 border-b border-gray-100 py-16 sm:py-20">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          variants={revealOnce}
          initial={false}
          animate="show"
        >
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Contact</p>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-gray-900 leading-tight mb-5">
              Let's talk about{" "}
              <span className="text-gradient-revzion">your project.</span>
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Tell us what you want to improve — more enquiries, faster follow-up, less manual work, or a new
              product. Use the form below or message us on WhatsApp. We reply within one business day.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#contact-form"
                data-cta
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#0B1220] px-7 text-base font-medium text-white hover:bg-[#1F2937]"
              >
                Request a consultation
              </a>
              <WhatsAppLink
                location="contact_hero"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#D5DCE8] bg-white px-7 text-base font-medium text-[#0B1220] hover:bg-[#EEF1F6]"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Form + Info */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* ── Form ── */}
            <motion.div variants={revealOnce} className="lg:col-span-7">
              <div className="mb-7">
                <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">
                  Send us a message
                </h2>
                <p className="text-sm text-gray-500">
                  Fields marked * are required. We read every submission ourselves.
                </p>
              </div>

              {isSubmitted ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  className="rounded-xl border border-[#D5DCE8] bg-[#EEF1F6] p-8 sm:p-10 focus:outline-none"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle className="h-10 w-10 text-[#0B1220] mb-4" aria-hidden />
                  <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">
                    Thanks — your enquiry has been sent
                  </h3>
                  <p className="text-sm text-gray-700">
                    We'll review it and reply within one business day with a suggested next step. A confirmation has been sent to your email.
                  </p>
                  <p className="mt-6 text-sm font-semibold text-gray-900">While you wait</p>
                  <ul className="mt-2 space-y-2 text-sm">
                    {FEATURED.slice(0, 2).map((c) => (
                      <li key={c.id}>
                        <Link href={`/portfolio/${c.id}`} className="text-primary underline underline-offset-2">Case study: {c.title}</Link>
                      </li>
                    ))}
                    <li>
                      <a href="/portfolio" className="text-primary underline underline-offset-2">See all projects we've delivered</a>
                    </li>
                    <li>
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-cta-location="contact_success" className="text-primary underline underline-offset-2">
                        Chat on WhatsApp<span className="sr-only"> with Revzion at {WHATSAPP_DISPLAY} (opens in a new tab)</span>
                      </a>
                    </li>
                  </ul>
                </div>
              ) : (
                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5 scroll-mt-28"
                  noValidate
                >
                  {/* Honeypot */}
                  <Input
                    aria-hidden="true"
                    tabIndex={-1}
                    autoComplete="off"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-sm font-medium text-gray-700">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        placeholder="Jane Smith"
                        className={errors.name ? "border-red-300 focus-visible:ring-red-200" : ""}
                        required
                      />
                      {errors.name && (
                        <p id="name-error" className="text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Work Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        placeholder="jane@company.com"
                        className={errors.email ? "border-red-300 focus-visible:ring-red-200" : ""}
                        required
                      />
                      {errors.email && (
                        <p id="email-error" className="text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-sm font-medium text-gray-700">
                        Company
                      </label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Your company"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        placeholder="+91 98765 43210"
                        className={errors.phone ? "border-red-300 focus-visible:ring-red-200" : ""}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="service" className="text-sm font-medium text-gray-700">What do you need help with? *</label>
                      <Select
                        value={formData.service}
                        onValueChange={(v) => {
                          if (!v) return // Radix's hidden native select can emit "" when the value is set programmatically
                          setFormData((p) => ({ ...p, service: v }))
                          if (errors.service) setErrors((p) => ({ ...p, service: "" }))
                        }}
                      >
                        <SelectTrigger
                          id="service"
                          aria-invalid={!!errors.service}
                          aria-describedby={errors.service ? "service-error" : undefined}
                          className={errors.service ? "border-red-300 focus:ring-red-200" : ""}
                        >
                          <SelectValue placeholder="Choose an option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Offers</SelectLabel>
                            {OFFERS.map((s) => (
                              <SelectItem key={s.id} value={s.title}>{s.title}</SelectItem>
                            ))}
                          </SelectGroup>
                          <SelectGroup>
                            <SelectLabel>Also</SelectLabel>
                            {CAPABILITIES.map((s) => (
                              <SelectItem key={s.id} value={s.title}>{s.title}</SelectItem>
                            ))}
                            <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {errors.service && (
                        <p id="service-error" className="text-xs text-red-600">{errors.service}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="budget" className="text-sm font-medium text-gray-700">Budget (optional)</label>
                      <Select
                        value={formData.budget}
                        onValueChange={(v) => {
                          setFormData((p) => ({ ...p, budget: v }))
                          if (errors.budget) setErrors((p) => ({ ...p, budget: "" }))
                        }}
                      >
                        <SelectTrigger id="budget">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Budget</SelectLabel>
                            {budgetRanges.map((b) => (
                              <SelectItem key={b} value={b}>{b}</SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label htmlFor="message" className="text-sm font-medium text-gray-700">
                        What would you like to improve? *
                      </label>
                      <span id="message-count" className="text-xs tabular-nums text-gray-500">
                        {messageLen < 20 ? `${messageLen} of 20 characters minimum` : `${messageLen} characters`}
                      </span>
                    </div>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      required
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error message-count" : "message-count"}
                      placeholder="For example: getting more enquiries, following up faster, automating a process, or connecting your systems."
                      className={errors.message ? "border-red-300 focus-visible:ring-red-200" : ""}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-gradient-revzion hover:opacity-90 transition-opacity"
                    aria-disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center">
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Sending…
                      </span>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500">
                    By submitting you agree to our{" "}
                    <a href="/privacy-policy" className="underline hover:text-gray-600">
                      Privacy Policy
                    </a>
                    .
                  </p>
                </form>
              )}
            </motion.div>

            {/* ── Info + What happens next ── */}
            <motion.div variants={revealOnce} className="lg:col-span-5 space-y-8">
              {/* Contact details */}
              <div>
                <h2 className="font-sans text-lg font-bold text-gray-900 mb-5">
                  Contact details
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      icon: <Mail className="h-4 w-4" />,
                      label: "Email",
                      value: "connect@revzion.in",
                      href: "mailto:connect@revzion.in",
                      note: "Best for proposals and formal queries",
                    },
                    {
                      icon: <MessageCircle className="h-4 w-4" />,
                      label: "WhatsApp",
                      value: WHATSAPP_DISPLAY,
                      href: WHATSAPP_URL,
                      note: "Quickest way to start a conversation",
                    },
                    {
                      icon: <Phone className="h-4 w-4" />,
                      label: "Phone",
                      value: "+91 63871 61020",
                      href: "tel:+916387161020",
                      note: "Mon–Fri, 09:00–19:00 IST",
                    },
                    {
                      icon: <MapPin className="h-4 w-4" />,
                      label: "Location",
                      value: "India — remote-first",
                      href: undefined,
                      note: "Serving India, Middle East & APAC",
                    },
                    {
                      icon: <Clock className="h-4 w-4" />,
                      label: "Hours",
                      value: "Mon–Fri 09:00–19:00 IST",
                      href: undefined,
                      note: "Sat 10:00–14:00 · We adapt for overlaps",
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="mt-0.5 p-2 rounded-lg bg-gray-50 text-gray-500 flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-0.5">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            {...(item.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                            data-cta-location="contact_details"
                            className="inline-flex min-h-[24px] items-center text-sm font-medium text-gray-900 hover:text-primary transition-colors"
                          >
                            {item.value}
                            {item.href.startsWith("http") && <span className="sr-only"> (opens WhatsApp in a new tab)</span>}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">{item.value}</p>
                        )}
                        <p className="text-xs text-gray-400 mt-0.5">{item.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100" />

              {/* What happens next */}
              <div>
                <h2 className="font-sans text-lg font-bold text-gray-900 mb-5">
                  What happens next
                </h2>
                <div className="space-y-5">
                  {[
                    {
                      step: "1",
                      title: "We review your submission",
                      desc: "Revzion's founder reads every message and replies within one business day.",
                    },
                    {
                      step: "2",
                      title: "Short discovery call",
                      desc: "We talk through your goals, scope, constraints and timeline.",
                    },
                    {
                      step: "3",
                      title: "Written scope and fixed quote",
                      desc: "You receive a clear scope, milestones, timeline and a fixed quote before any work starts.",
                    },
                    {
                      step: "4",
                      title: "Kick off",
                      desc: "Once you approve, work starts with previews you can review along the way.",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                        {item.step}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100" />

              {/* Proof near the decision */}
              <div className="flex items-start gap-3">
                <div className="mt-0.5 p-2 rounded-lg bg-gray-50 text-gray-500 flex-shrink-0">
                  <Globe className="h-4 w-4" aria-hidden />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Recent clients</p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {CLIENT_PROJECTS.length} client projects live in {CLIENT_COUNTRIES.join(", ").replace(/, ([^,]*)$/, " and $1")}, including{" "}
                    {FEATURED.map((c, n) => (
                      <span key={c.id}>
                        {n > 0 && (n === FEATURED.length - 1 ? " and " : ", ")}
                        <Link href={`/portfolio/${c.id}`} className="text-primary underline underline-offset-2">{c.title}</Link>
                      </span>
                    ))}
                    .
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <FaqSection items={CONTACT_FAQ} />

      <Footer />
    </div>
  )
}
