"use client"

import { FaqSection } from "@/components/FaqSection"
import { SERVICES_FAQ } from "@/lib/faqs"
import React from "react"
import Link from "next/link"
import { useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Smartphone, Cloud, Brain, Database, Globe, ShoppingCart, ArrowRight,
  CheckCircle, Zap, Shield, Users, Rocket, MessageCircle, Workflow,
} from "lucide-react"
import { EstimateCallout } from "@/components/EstimateCallout"
import { CAPABILITIES, OFFERS, proofFor, serviceHref } from "@/lib/services"
import { CarePlans } from "@/components/CarePlans"
import { WhatsAppLink } from "@/components/WhatsAppLink"

/* ======================= Mobile Process Carousel ======================== */
type ProcStep = {
  icon: React.ReactNode
  title: string
  description: string
  duration?: string
  deliverables?: string[]
}

function ProcessCarouselMobile({ steps, autoMs = 8000 }: { steps: ProcStep[]; autoMs?: number }) {
  const prefersReduced = useReducedMotion()
  const scrollerRef = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(0)
  const [paused, setPaused] = React.useState(false)

  const goTo = React.useCallback((idx: number) => {
    setActive(idx)
    const el = scrollerRef.current?.children[idx] as HTMLElement | undefined
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" })
  }, [])

  React.useEffect(() => {
    if (prefersReduced || paused || steps.length <= 1) return
    const id = setTimeout(() => goTo((active + 1) % steps.length), autoMs)
    return () => clearTimeout(id)
  }, [active, paused, prefersReduced, steps.length, autoMs, goTo])

  const onScrollSync = React.useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    let closest = 0
    let min = Infinity
    Array.from(scroller.children).forEach((child, idx) => {
      const rect = (child as HTMLElement).getBoundingClientRect()
      const dist = Math.abs(rect.left + rect.width / 2 - window.innerWidth / 2)
      if (dist < min) { min = dist; closest = idx }
    })
    setActive(closest)
  }, [])

  return (
    <div className="md:hidden">
      <div className="relative -mx-4 px-4" aria-label="Process steps">
        <div
          ref={scrollerRef}
          onScroll={onScrollSync}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="flex snap-x snap-mandatory overflow-x-auto gap-4 pb-3 no-scrollbar"
        >
          {steps.map((step, i) => (
            <article
              key={step.title}
              tabIndex={0}
              aria-label={`Step ${i + 1}: ${step.title}`}
              onClick={() => goTo(i)}
              className="snap-center shrink-0 w-[86%] rounded-xl border border-gray-200 bg-white shadow-sm p-5 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-gray-100 text-gray-700">
                  {step.icon}
                </div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="text-base font-heading font-semibold text-gray-900 mb-1.5">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              {step.duration && (
                <div className="mt-3 text-xs text-gray-400">
                  Duration: <span className="font-medium text-gray-600">{step.duration}</span>
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="relative mt-3 h-0.5 rounded-full bg-gray-200 overflow-hidden">
          <div
            key={active}
            className="absolute inset-y-0 left-0 w-0 rounded-full bg-primary animate-[loadbar_var(--dur)_linear_1_forwards]"
            style={{ ["--dur" as string]: `${autoMs}ms` }}
          />
        </div>
      </div>
      <style jsx>{`
        @keyframes loadbar { from { width: 0% } to { width: 100% } }
        .no-scrollbar::-webkit-scrollbar { display: none }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none }
      `}</style>
    </div>
  )
}

/* ================================= Page ================================= */
const COMPARE: { label: string; get: (o: (typeof OFFERS)[number]) => string }[] = [
  { label: "Best for", get: (o) => o.offer.forWho.slice(0, 3).join(", ") },
  { label: "You get", get: (o) => o.features.join(", ") },
  { label: "Typical timeline", get: (o) => o.offer.timeline.split(".")[0] },
  { label: "Price", get: () => "Quoted after discovery" },
  { label: "After launch", get: () => "Optional care plan" },
]

export default function ServicesView() {
  const ICONS: Record<string, React.ReactNode> = {
    "customer-acquisition-website": <Globe className="h-5 w-5" />,
    "whatsapp-crm-lead-system": <MessageCircle className="h-5 w-5" />,
    "ecommerce-growth-store": <ShoppingCart className="h-5 w-5" />,
    "crm-automation": <Workflow className="h-5 w-5" />,
    saas: <Database className="h-5 w-5" />,
    mobile: <Smartphone className="h-5 w-5" />,
    ai: <Brain className="h-5 w-5" />,
    cloud: <Cloud className="h-5 w-5" />,
  }

  const processSteps: ProcStep[] = [
    { icon: <Users className="h-5 w-5" />,  title: "Discover",        description: "A short conversation about your goals, then a written scope and fixed quote." },
    { icon: <Rocket className="h-5 w-5" />, title: "Design & Build",  description: "Built in short iterations, with previews you can review along the way." },
    { icon: <Shield className="h-5 w-5" />, title: "Test & Launch",   description: "Speed, accessibility, forms and tracking checked before go-live." },
    { icon: <Zap className="h-5 w-5" />,    title: "Support & Improve", description: "A handover guide, and an optional care plan for updates and improvements." },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section id="hero" className="bg-[#EEF1F6] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-4">Services</p>
          <h1 className="text-4xl sm:text-5xl text-[#0B1220] leading-tight mb-5 max-w-3xl">
            Three ways we help businesses win and keep more customers.
          </h1>
          <p className="text-lg text-[#1F2937] leading-relaxed mb-8 max-w-2xl">
            Start with the offer that fits your biggest gap. Each one comes with a written scope and a fixed quote,
            and you work directly with Revzion&apos;s founder.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="h-12 rounded-full bg-[#0B1220] px-7 text-base text-white hover:bg-[#1F2937]">
              <Link href="/contact">Discuss your growth goals</Link>
            </Button>
            <WhatsAppLink
              location="hero"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#D5DCE8] bg-white px-7 text-base font-medium text-[#0B1220] hover:bg-[#F7F9FB]"
            />
          </div>
        </div>
      </section>

      {/* Offers */}
      <section id="offers" className="py-16 bg-white" aria-labelledby="offers-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="offers-heading" className="text-3xl sm:text-4xl text-[#0B1220] mb-10">Our offers</h2>
          <ul className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {OFFERS.map((s) => {
              const proof = proofFor(s)
              return (
                <li key={s.id} id={s.id} className="scroll-mt-24 relative flex flex-col rounded-2xl border border-[#D5DCE8] bg-white p-7 hover:border-[#0B1220] transition-colors">
                  <div className="p-2.5 rounded-lg bg-[#EEF1F6] text-[#2563EB] w-fit mb-5" aria-hidden>{ICONS[s.id]}</div>
                  <h3 className="text-xl text-[#0B1220] mb-2">
                    <Link href={serviceHref(s)} className="after:absolute after:inset-0 hover:underline underline-offset-4">{s.title}</Link>
                  </h3>
                  <p className="text-[#1F2937] mb-5">{s.summary}</p>
                  <ul className="space-y-2 mb-5 flex-grow">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start text-sm text-[#1F2937]">
                        <CheckCircle className="h-4 w-4 text-[#2563EB] mr-2 mt-0.5 flex-shrink-0" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  {proof.length > 0 && (
                    <p className="mb-5 text-sm text-[#64748B]">Examples: {proof.slice(0, 3).map((p) => p.title).join(", ")}</p>
                  )}
                  <span className="inline-flex items-center text-sm font-medium text-[#2563EB]">
                    See what&apos;s included <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="py-16 bg-[#F7F9FB] border-y border-[#E4E9F1]" aria-labelledby="compare-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="compare-heading" className="text-3xl sm:text-4xl text-[#0B1220] mb-3">Compare the offers</h2>
          <p className="text-[#1F2937] mb-8 max-w-2xl">Not sure which fits? Ask us — many businesses start with a website and add WhatsApp & CRM later.</p>
          <div className="overflow-x-auto rounded-2xl border border-[#D5DCE8] bg-white" role="region" aria-labelledby="compare-heading" tabIndex={0}>
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#D5DCE8]">
                  <td className="p-4" />
                  {OFFERS.map((o) => (
                    <th key={o.id} scope="col" className="p-4 align-bottom text-base font-semibold text-[#0B1220]">
                      <Link href={serviceHref(o)} className="hover:underline underline-offset-4">{o.title}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.label} className="border-b border-[#E4E9F1] last:border-0">
                    <th scope="row" className="p-4 align-top font-semibold text-[#0B1220] whitespace-nowrap">{row.label}</th>
                    {OFFERS.map((o) => (
                      <td key={o.id} className="p-4 align-top text-[#1F2937]">{row.get(o)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Also */}
      <section id="capabilities" className="py-16 bg-white" aria-labelledby="capabilities-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-3">Also</p>
          <h2 id="capabilities-heading" className="text-3xl sm:text-4xl text-[#0B1220] mb-10">More we can build</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {CAPABILITIES.map((s) => {
              const proof = proofFor(s)
              return (
                <li key={s.id} id={s.id} className="scroll-mt-24 rounded-2xl border border-[#E4E9F1] p-6">
                  <div className="text-[#2563EB] mb-3" aria-hidden>{ICONS[s.id]}</div>
                  <h3 className="text-base font-semibold text-[#0B1220] mb-2">{s.title}</h3>
                  <p className="text-sm text-[#64748B]">{s.summary}</p>
                  {proof.length > 0 && (
                    <p className="mt-3 text-sm text-[#1F2937]">
                      Examples:{" "}
                      {proof.slice(0, 2).map((p, n) => (
                        <span key={p.id}>
                          {n > 0 && ", "}
                          <Link href={`/portfolio/${p.id}`} className="text-[#2563EB] underline underline-offset-2">{p.title}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <EstimateCallout />

      {/* Process */}
      <section className="py-16 sm:py-20 bg-gray-50 border-y border-gray-100" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">How we work</p>
            <h2 id="process-heading" className="text-3xl sm:text-4xl text-[#0B1220] mb-4">Our process</h2>
            <p className="text-lg text-[#1F2937]">A clear path from first conversation to launch, with no surprises at the end.</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-12">
            {["Written scope before work starts", "Fixed quote", "Founder-led", "NDA on request", "Reply within one business day"].map((b) => (
              <span key={b} className="px-3 py-1 rounded-full text-xs font-medium bg-white border border-gray-200 text-gray-600 shadow-sm">{b}</span>
            ))}
          </div>

          <ProcessCarouselMobile steps={processSteps} autoMs={8000} />

          <ol className="hidden md:grid grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-gray-100 text-gray-700" aria-hidden>{step.icon}</div>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Step {i + 1}</span>
                </div>
                <h3 className="text-lg text-[#0B1220] mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Link href="/process" className="text-primary hover:underline text-sm font-medium">See the detailed playbook</Link>
            <span className="hidden sm:inline text-gray-300" aria-hidden>·</span>
            <Link href="/portfolio" className="text-gray-600 hover:text-gray-900 text-sm font-medium">View recent case studies</Link>
          </div>
        </div>
      </section>

      <CarePlans />

      <FaqSection items={SERVICES_FAQ} />

      {/* CTA */}
      <section id="cta" className="py-20 bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl text-white mb-4">Tell us what you&apos;d like to improve.</h2>
          <p className="text-lg text-[#C2CBDC] mb-8 max-w-xl">
            We reply within one business day with honest advice on scope, timeline and next steps.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" asChild className="h-12 rounded-full bg-white px-7 text-base text-[#0B1220] hover:bg-[#EEF1F6]">
              <Link href="/contact">Discuss your growth goals</Link>
            </Button>
            <WhatsAppLink
              location="cta"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#364A75] px-7 text-base font-medium text-white hover:bg-[#131C33]"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
