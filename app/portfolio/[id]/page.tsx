import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CASE_STUDIES, getCaseStudyById } from "@/lib/case-studies"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { BrowserFrame, PhoneFrame } from "@/components/brand/DeviceFrame"
import { createBreadcrumbSchema } from "@/lib/schemas"
import { SITE_URL } from "@/lib/site"
import { SERVICES, serviceHref } from "@/lib/services"
import { WhatsAppLink } from "@/components/WhatsAppLink"

type PageProps = { params: Promise<{ id: string }> }

function Bullets({ items, divided = false }: { items: string[]; divided?: boolean }) {
    return (
        <ul className={divided ? "divide-y divide-[#E4E9F1] border-y border-[#E4E9F1]" : "space-y-3"}>
            {items.map((f) => (
                <li key={f} className={`${divided ? "py-4" : ""} text-[#1F2937] flex items-start`}>
                    <span className="mt-2.5 mr-4 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1220]" aria-hidden />
                    {f}
                </li>
            ))}
        </ul>
    )
}

export const dynamicParams = false

export function generateStaticParams() {
    return CASE_STUDIES.map((c) => ({ id: c.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params
    const study = getCaseStudyById(id)
    if (!study) return {}
    // Titles stay within 60 characters (spec W4-S1): drop detail until it fits.
    const title = [
        `${study.title} — ${study.service} | Revzion`,
        `${study.title} — ${study.service}`,
        `${study.title} | Revzion ${study.kind === "product" ? "product" : "case study"}`,
    ].find((t) => t.length <= 60)!
    const description = `${study.summary} Designed and built by Revzion.`
    return {
        title: { absolute: title },
        description,
        alternates: { canonical: `/portfolio/${study.id}` },
        openGraph: { title, description, type: "article", url: `/portfolio/${study.id}`, images: study.heroImage ? [{ url: study.heroImage, alt: `${study.title} website` }] : undefined },
        twitter: { card: "summary_large_image", title, description, images: study.heroImage ? [study.heroImage] : undefined },
    }
}

export default async function CaseStudyPage({ params }: PageProps) {
    const { id } = await params
    const study = getCaseStudyById(id)
    if (!study) notFound()

    const i = CASE_STUDIES.findIndex((c) => c.id === study.id)
    const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length]
    const prev = CASE_STUDIES[(i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
    const related = CASE_STUDIES.filter((c) => c.id !== study.id && c.serviceLines.some((l) => study.serviceLines.includes(l))).slice(0, 3)

    // Offers first (they have pages), then capabilities this project is proof for.
    const services = SERVICES.filter((s) => s.proof && study.serviceLines.includes(s.proof)).sort((a, b) => Number(!a.offer) - Number(!b.offer))
    const primaryOffer = services.find((s) => s.offer)
    const url = `${SITE_URL}/portfolio/${study.id}`
    const schemas = [
        createBreadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Portfolio", url: `${SITE_URL}/portfolio` },
            { name: study.title, url },
        ]),
        study.kind === "product"
            ? {
                  "@context": "https://schema.org",
                  "@type": "SoftwareApplication",
                  "@id": `${url}#product`,
                  name: study.title,
                  description: study.summary,
                  url: study.liveUrl ?? url,
                  applicationCategory: study.appCategory ?? "BusinessApplication",
                  operatingSystem: "Web",
                  featureList: study.features,
                  ...(study.heroImage && { screenshot: `${SITE_URL}${study.heroImage}` }),
                  author: { "@id": `${SITE_URL}/#organization` },
                  publisher: { "@id": `${SITE_URL}/#organization` },
              }
            : {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${url}#work`,
            name: `${study.title} — ${study.service}`,
            description: study.summary,
            url,
            ...(study.heroImage && { image: `${SITE_URL}${study.heroImage}` }),
            creator: { "@id": `${SITE_URL}/#organization` },
            genre: study.category,
            spatialCoverage: study.region,
            keywords: [study.category, study.service, ...study.features].join(", "),
            ...(study.liveUrl && { sameAs: study.liveUrl }),
            about: {
                "@type": "Organization",
                name: study.title,
                ...(study.liveUrl && { url: study.liveUrl }),
            },
        },
    ]

    const isProduct = study.kind === "product"
    const facts = [
        { k: "Industry", v: study.category },
        { k: "Region", v: study.region },
        { k: isProduct ? "What it is" : "What we built", v: study.service },
    ]

    return (
        <div className="min-h-screen bg-white">
            {schemas.map((s, n) => (
                <script key={n} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <Navigation />

            <article>
                <header className="bg-[#EEF1F6]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#1F2937]">
                            <ol className="flex items-center gap-3">
                                <li>
                                    <Link href="/portfolio" className="inline-flex items-center hover:text-[#0B1220]">
                                        <ArrowLeft className="mr-1 h-4 w-4" aria-hidden /> Portfolio
                                    </Link>
                                </li>
                                <li aria-hidden>/</li>
                                <li aria-current="page">{study.title}</li>
                            </ol>
                        </nav>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                            <div className="lg:col-span-6">
                                <p className="eyebrow">{isProduct ? "Revzion product" : "Case study"}</p>
                                <h1 className="mt-3 text-4xl sm:text-5xl text-[#0B1220] leading-tight">{study.title}</h1>
                                <p className="mt-5 text-lg text-[#1F2937] max-w-xl">{study.summary}</p>
                                <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#D5DCE8] pt-6">
                                    {facts.map((f) => (
                                        <div key={f.k}>
                                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F2937]">{f.k}</dt>
                                            <dd className="mt-1 text-[#0B1220]">{f.v}</dd>
                                        </div>
                                    ))}
                                </dl>
                                {study.liveUrl && (
                                    <a
                                        href={study.liveUrl}
                                        data-project={study.id}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-8 inline-flex items-center text-sm font-medium text-[#2563EB] underline underline-offset-4"
                                    >
                                        Visit {study.title} <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden />
                                        <span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                )}
                            </div>

                            {study.heroImage && (
                                <div className="lg:col-span-6">
                                    <BrowserFrame src={study.heroImage} alt={`${study.title} website home page`} priority sizes="(max-width: 1024px) 100vw, 600px" />
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {(study.context || study.challenge || study.objectives) && (
                    <section aria-labelledby="context-heading" className="py-16 border-b border-[#E4E9F1]">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                            <h2 id="context-heading" className="lg:col-span-4 text-3xl text-[#0B1220]">The brief</h2>
                            <div className="lg:col-span-8 space-y-8 max-w-prose">
                                {study.context && <p className="text-lg text-[#1F2937]">{study.context}</p>}
                                {study.challenge && (
                                    <div>
                                        <h3 className="text-xl text-[#0B1220] mb-2">The challenge</h3>
                                        <p className="text-lg text-[#1F2937]">{study.challenge}</p>
                                    </div>
                                )}
                                {study.objectives && (
                                    <div>
                                        <h3 className="text-xl text-[#0B1220] mb-3">Objectives</h3>
                                        <Bullets items={study.objectives} />
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                )}

                <section aria-labelledby="delivered-heading" className="py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-7 space-y-12">
                            <div>
                                <h2 id="delivered-heading" className="text-3xl text-[#0B1220] mb-6">{isProduct ? "What\u2019s in the platform" : "What Revzion delivered"}</h2>
                                <Bullets items={study.features} divided />
                            </div>
                            {study.scope && (
                                <div>
                                    <h3 className="text-xl text-[#0B1220] mb-4">Scope of work</h3>
                                    <Bullets items={study.scope} />
                                </div>
                            )}
                            {study.deliveryChallenges && (
                                <div>
                                    <h3 className="text-xl text-[#0B1220] mb-4">Challenges addressed</h3>
                                    <Bullets items={study.deliveryChallenges} />
                                </div>
                            )}
                        </div>
                        <div className="lg:col-span-5 space-y-12">
                            {study.stack && (
                                <div className="rounded-2xl border border-[#E4E9F1] p-7">
                                    <h2 className="text-xl text-[#0B1220] mb-4">Technology</h2>
                                    <Bullets items={study.stack} />
                                </div>
                            )}
                            {study.outcome && (
                                <div>
                                    <h2 className="text-3xl text-[#0B1220] mb-6">Outcome</h2>
                                    <p className="text-lg text-[#1F2937]">{study.outcome}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {study.gallery?.length ? (
                    <section aria-labelledby="screens-heading" className="pb-16 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h2 id="screens-heading" className="text-3xl text-[#0B1220] mb-8">Screens</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                {study.gallery.some((g) => g.device === "desktop") && (
                                    <div className="lg:col-span-7 space-y-8">
                                        {study.gallery.filter((g) => g.device === "desktop").map((g) => (
                                            <figure key={g.src}>
                                                <BrowserFrame src={g.src} alt={g.alt} />
                                                <figcaption className="mt-3 text-sm text-[#64748B]">{g.alt}</figcaption>
                                            </figure>
                                        ))}
                                    </div>
                                )}
                                <div className={`${study.gallery.some((g) => g.device === "desktop") ? "lg:col-span-5" : "lg:col-span-12"} grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4`}>
                                    {study.gallery.filter((g) => g.device === "mobile").map((g) => (
                                        <figure key={g.src} className="max-w-[240px]">
                                            <PhoneFrame src={g.src} alt={g.alt} sizes="(max-width: 640px) 45vw, 240px" />
                                            <figcaption className="mt-3 text-sm text-[#64748B]">{g.alt}</figcaption>
                                        </figure>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                ) : null}

                {study.testimonial && (
                    <section aria-label="Client testimonial" className="py-16 bg-[#EEF1F6]">
                        <figure className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                            <blockquote className="text-2xl sm:text-3xl leading-snug text-[#0B1220]">&ldquo;{study.testimonial.quote}&rdquo;</blockquote>
                            <figcaption className="mt-6 text-[#1F2937]">
                                {study.testimonial.name}, {study.testimonial.role}, {study.testimonial.company} ({study.testimonial.country})
                            </figcaption>
                        </figure>
                    </section>
                )}
            </article>

            {services.length > 0 && (
                <section aria-labelledby="services-heading" className="py-16 border-t border-[#E4E9F1]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 id="services-heading" className="text-3xl text-[#0B1220] mb-8">Related services</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {services.slice(0, 3).map((sv) => (
                                <li key={sv.id} className="relative rounded-xl border border-[#D5DCE8] p-6 hover:border-[#0B1220]">
                                    <h3 className="text-lg text-[#0B1220]">
                                        <Link href={serviceHref(sv)} className="after:absolute after:inset-0 hover:underline underline-offset-4">{sv.title}</Link>
                                    </h3>
                                    <p className="mt-2 text-sm text-[#1F2937]">{sv.summary}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {related.length > 0 && (
                <section aria-labelledby="related-heading" className="py-16 bg-[#F7F9FB]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 id="related-heading" className="text-3xl text-[#0B1220] mb-8">Related work</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {related.map((r) => (
                                <li key={r.id} className="rounded-xl border border-[#E4E9F1] bg-white p-6">
                                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">{r.category}</p>
                                    <h3 className="mt-2 text-lg text-[#0B1220]">
                                        <Link href={`/portfolio/${r.id}`} className="hover:underline underline-offset-4">{r.title}</Link>
                                    </h3>
                                    <p className="mt-1 text-sm text-[#1F2937]">{r.service} · {r.region}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            <section className="py-16 bg-[#0B1220]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="text-white">
                            <h2 className="text-3xl">Planning something similar?</h2>
                            <p className="mt-2 text-[#C2CBDC]">Tell us what you&apos;d like to improve. We reply within one business day.</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button asChild size="lg" className="bg-white text-[#0B1220] hover:bg-[#EEF1F6]">
                                <Link href={primaryOffer ? `/contact?offer=${primaryOffer.id}` : "/contact"}>Discuss a similar project</Link>
                            </Button>
                            <WhatsAppLink
                                location="cta"
                                className="inline-flex h-10 items-center justify-center rounded-md border border-[#364A75] px-6 text-sm font-medium text-white hover:bg-[#131C33]"
                            />
                        </div>
                    </div>

                    <nav aria-label="More case studies" className="mt-10 flex items-center justify-between gap-4 text-sm">
                        <Link href={`/portfolio/${prev.id}`} className="inline-flex items-center text-[#C2CBDC] hover:text-white">
                            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
                            {prev.title}
                        </Link>
                        <Link href={`/portfolio/${next.id}`} className="inline-flex items-center text-[#C2CBDC] hover:text-white">
                            {next.title}
                            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                        </Link>
                    </nav>
                </div>
            </section>

            <Footer />
        </div>
    )
}
