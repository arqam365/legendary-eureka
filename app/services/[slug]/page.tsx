import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowRight, Check, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FaqSection } from "@/components/FaqSection"
import { CarePlans } from "@/components/CarePlans"
import { WhatsAppLink } from "@/components/WhatsAppLink"
import { TrackInView } from "@/components/TrackInView"
import { OFFERS, getOffer, proofFor } from "@/lib/services"
import { faqJsonLd } from "@/lib/faqs"
import { createBreadcrumbSchema } from "@/lib/schemas"
import { SITE_URL } from "@/lib/site"

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
    return OFFERS.map((o) => ({ slug: o.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const o = getOffer((await params).slug)
    if (!o) return {}
    const { metaTitle: title, metaDescription: description } = o.offer
    const url = `/services/${o.id}`
    return {
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { type: "website", url, title, description, images: [{ url: `/api/og?page=${o.id}`, width: 1200, height: 630, alt: o.title }] },
        twitter: { card: "summary_large_image", title, description, images: [`/api/og?page=${o.id}`] },
    }
}

const H2 = "text-3xl sm:text-4xl text-[#0B1220]"
const WRAP = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"

function Ticks({ items }: { items: string[] }) {
    return (
        <ul className="space-y-3">
            {items.map((i) => (
                <li key={i} className="flex gap-3 text-[#1F2937]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden />
                    {i}
                </li>
            ))}
        </ul>
    )
}

export default async function OfferPage({ params }: PageProps) {
    const service = getOffer((await params).slug)
    if (!service) notFound()
    const o = service.offer
    const proof = proofFor(service).slice(0, 3)
    const pair = getOffer(o.pairsWith)
    const contactHref = `/contact?offer=${service.id}`
    const url = `${SITE_URL}/services/${service.id}`

    const schemas = [
        createBreadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Services", url: `${SITE_URL}/services` },
            { name: service.title, url },
        ]),
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: service.title,
            serviceType: service.title,
            description: o.metaDescription,
            url,
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: ["IN", "SA", "AE", "GB"],
        },
        faqJsonLd(o.faqs),
    ]

    return (
        <div className="min-h-screen bg-white">
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <Navigation />

            {/* Hero */}
            <section id="hero" className="bg-[#EEF1F6]">
                <div className={`${WRAP} py-20`}>
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#1F2937]">
                        <Link href="/services" className="underline underline-offset-2 hover:text-[#0B1220]">Services</Link>
                        <span aria-hidden> / </span>
                        <span aria-current="page">{service.title}</span>
                    </nav>
                    <p className="eyebrow mb-4">{o.eyebrow}</p>
                    <h1 className="text-4xl sm:text-5xl leading-tight text-[#0B1220] max-w-3xl">{o.headline}</h1>
                    <p className="mt-5 text-lg sm:text-xl leading-relaxed text-[#1F2937] max-w-2xl">{o.subhead}</p>
                    <div className="mt-10 flex flex-col sm:flex-row gap-3">
                        <Button asChild size="lg" className="h-12 rounded-full bg-[#0B1220] px-7 text-base text-white hover:bg-[#1F2937]">
                            <Link href={contactHref}>Discuss this project</Link>
                        </Button>
                        <WhatsAppLink
                            location="hero"
                            className="inline-flex h-12 items-center justify-center rounded-full border border-[#D5DCE8] bg-white px-7 text-base font-medium text-[#0B1220] hover:bg-[#F7F9FB]"
                        />
                    </div>
                </div>
            </section>

            {/* Problem */}
            <section id="problem" aria-labelledby="problem-heading">
                <div className={`${WRAP} py-20 grid gap-10 lg:grid-cols-12`}>
                    <h2 id="problem-heading" className={`${H2} lg:col-span-5`}>Sound familiar?</h2>
                    <ul className="lg:col-span-7 space-y-5">
                        {o.problems.map((p) => (
                            <li key={p} className="border-l-2 border-[#C9A227] pl-5 text-lg text-[#1F2937]">{p}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Deliverables */}
            <section id="deliverables" aria-labelledby="deliverables-heading" className="bg-[#F7F9FB] border-y border-[#E4E9F1]">
                <div className={`${WRAP} py-20`}>
                    <h2 id="deliverables-heading" className={H2}>What we deliver</h2>
                    <div className="mt-10 grid gap-10 lg:grid-cols-2">
                        <div>
                            <h3 className="text-xl text-[#0B1220] mb-5">Included</h3>
                            <Ticks items={o.included} />
                        </div>
                        <div className="space-y-10">
                            {o.optional && (
                                <div>
                                    <h3 className="text-xl text-[#0B1220] mb-5">Optional add-ons</h3>
                                    <Ticks items={o.optional} />
                                </div>
                            )}
                            {o.onRequest && (
                                <div>
                                    <h3 className="text-xl text-[#0B1220] mb-2">On request</h3>
                                    <p className="text-sm text-[#64748B] mb-4">Checked during discovery before we commit to them.</p>
                                    <Ticks items={o.onRequest} />
                                </div>
                            )}
                            {pair && (
                                <p className="rounded-2xl border border-[#D5DCE8] bg-white p-6 text-[#1F2937]">
                                    <span className="font-semibold text-[#0B1220]">Pairs well with: </span>
                                    <Link href={`/services/${pair.id}`} className="text-[#2563EB] underline underline-offset-2">{pair.title}</Link>
                                    {" — "}{pair.summary}
                                </p>
                            )}
                        </div>
                    </div>
                    {o.notice && (
                        <div className="mt-12 flex gap-3 rounded-2xl border border-[#D5DCE8] bg-white p-6">
                            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden />
                            <p className="text-[#1F2937]"><span className="font-semibold text-[#0B1220]">WhatsApp policy: </span>{o.notice}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Fit */}
            <section id="fit" aria-labelledby="fit-heading">
                <div className={`${WRAP} py-20`}>
                    <h2 id="fit-heading" className={H2}>Who it&apos;s for</h2>
                    <div className="mt-10 grid gap-10 lg:grid-cols-2">
                        <div>
                            <h3 className="text-xl text-[#0B1220] mb-5">A good fit for</h3>
                            <Ticks items={o.forWho} />
                        </div>
                        <div>
                            <h3 className="text-xl text-[#0B1220] mb-5">Probably not a fit if</h3>
                            <ul className="space-y-3">
                                {o.notFit.map((n) => (
                                    <li key={n} className="flex gap-3 text-[#1F2937]">
                                        <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-[#64748B]" />
                                        {n}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Proof */}
            {proof.length > 0 && (
                <section id="proof" aria-labelledby="proof-heading" className="bg-[#EEF1F6]">
                    <div className={`${WRAP} py-20`}>
                        <p className="eyebrow mb-4">Proof</p>
                        <h2 id="proof-heading" className={H2}>Related work</h2>
                        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {proof.map((s) => (
                                <li key={s.id} className="relative flex flex-col rounded-2xl border border-[#E4E9F1] bg-white overflow-hidden">
                                    {s.heroImage && (
                                        <Image
                                            src={s.heroImage}
                                            alt={`${s.title} home page`}
                                            width={800}
                                            height={500}
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                            className="aspect-[16/10] w-full object-cover object-top border-b border-[#E4E9F1]"
                                        />
                                    )}
                                    <div className="flex flex-1 flex-col p-6">
                                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">{s.category} · {s.region}</p>
                                        <h3 className="mt-2 text-xl text-[#0B1220]">
                                            <Link href={`/portfolio/${s.id}`} className="after:absolute after:inset-0 hover:underline underline-offset-4">{s.title}</Link>
                                        </h3>
                                        <p className="mt-1 text-[#1F2937] flex-1">{s.service}</p>
                                        <span className="mt-5 inline-flex items-center text-sm font-medium text-[#2563EB]">
                                            View project <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <Link href={contactHref} data-cta className="mt-10 inline-flex items-center font-medium text-[#2563EB] underline underline-offset-4">
                            Discuss a project like these <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                        </Link>
                    </div>
                </section>
            )}

            {/* Process */}
            <section id="how-it-works" aria-labelledby="steps-heading">
                <div className={`${WRAP} py-20`}>
                    <h2 id="steps-heading" className={H2}>How it works</h2>
                    <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                        {o.steps.map((st, i) => (
                            <li key={st.title} className="border-t-2 border-[#0B1220] pt-5">
                                <span className="text-xs font-mono text-[#64748B]">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="mt-2 text-lg text-[#0B1220]">{st.title}</h3>
                                <p className="mt-2 text-[#64748B]">{st.detail}</p>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-10 text-[#1F2937] max-w-3xl"><span className="font-semibold text-[#0B1220]">Typical timeline: </span>{o.timeline}</p>
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" aria-labelledby="pricing-heading" className="bg-[#F7F9FB] border-y border-[#E4E9F1]">
                <div className={`${WRAP} py-20 grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-5">
                        <h2 id="pricing-heading" className={H2}>Pricing</h2>
                        <p className="mt-4 text-2xl text-[#0B1220]">Quoted after discovery</p>
                        <p className="mt-4 text-[#1F2937]">
                            After a short conversation you get a written scope and a fixed quote, before any work starts.
                            Ongoing support is available through a <a href="#care-plans" className="text-[#2563EB] underline underline-offset-2">care plan</a>.
                        </p>
                        <Link href={contactHref} data-cta className="mt-6 inline-flex items-center font-medium text-[#2563EB] underline underline-offset-4">
                            Get your fixed quote <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                        </Link>
                    </div>
                    <div className="lg:col-span-7 grid gap-10 sm:grid-cols-2">
                        <div>
                            <h3 className="text-lg text-[#0B1220] mb-4">What affects the quote</h3>
                            <Ticks items={o.priceFactors} />
                        </div>
                        <div>
                            <h3 className="text-lg text-[#0B1220] mb-4">Paid directly to third parties</h3>
                            <Ticks items={o.thirdPartyCosts} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Technology */}
            <section id="technology" aria-labelledby="tech-heading">
                <div className={`${WRAP} py-20`}>
                    <h2 id="tech-heading" className={H2}>Technology &amp; integrations</h2>
                    <ul className="mt-8 flex flex-wrap gap-2">
                        {o.technology.map((t) => (
                            <li key={t} className="rounded-full border border-[#D5DCE8] px-4 py-2 text-sm font-medium text-[#1F2937]">{t}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <TrackInView selector="#pricing" event="offer_scroll_pricing" params={{ offer: service.id }} />
            <CarePlans className="bg-[#EEF1F6]" />

            <FaqSection items={o.faqs} />

            {/* CTA */}
            <section id="cta" className="py-20 bg-[#0B1220]">
                <div className={WRAP}>
                    <h2 className="text-3xl sm:text-4xl text-white mb-4">Tell us what you&apos;d like to improve.</h2>
                    <p className="text-lg text-[#C2CBDC] mb-8 max-w-xl">
                        You&apos;ll speak with Revzion&apos;s founder. We reply within one business day with honest advice on scope and next steps.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button size="lg" asChild className="h-12 rounded-full bg-white px-7 text-base text-[#0B1220] hover:bg-[#EEF1F6]">
                            <Link href={contactHref}>Discuss this project</Link>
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
