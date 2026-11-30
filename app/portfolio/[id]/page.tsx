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

type PageProps = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
    return CASE_STUDIES.map((c) => ({ id: c.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params
    const study = getCaseStudyById(id)
    if (!study) return {}
    const title = `${study.title} — ${study.service} | Revzion`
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
                  applicationCategory: "EducationalApplication",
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

                <section aria-labelledby="delivered-heading" className="py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {study.challenge && (
                            <div className="lg:col-span-12">
                                <h2 className="text-3xl text-[#0B1220] mb-4">The challenge</h2>
                                <p className="text-lg text-[#1F2937] max-w-prose">{study.challenge}</p>
                            </div>
                        )}
                        <div className="lg:col-span-7">
                            <h2 id="delivered-heading" className="text-3xl text-[#0B1220] mb-6">{isProduct ? "What\u2019s in the platform" : "What Revzion delivered"}</h2>
                            <ul className="divide-y divide-[#E4E9F1] border-y border-[#E4E9F1]">
                                {study.features.map((f) => (
                                    <li key={f} className="py-4 text-[#1F2937] flex items-start">
                                        <span className="mt-2.5 mr-4 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1220]" aria-hidden />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {study.outcome && (
                            <div className="lg:col-span-5">
                                <h2 className="text-3xl text-[#0B1220] mb-6">Outcome</h2>
                                <p className="text-lg text-[#1F2937]">{study.outcome}</p>
                            </div>
                        )}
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
            </article>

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
                            <p className="mt-2 text-[#C2CBDC]">Tell us what you're building. We reply within one business day.</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button asChild size="lg" className="bg-white text-[#0B1220] hover:bg-[#EEF1F6]">
                                <Link href="/contact">Start a conversation</Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="border-[#364A75] bg-transparent text-white hover:bg-[#131C33] hover:text-white">
                                <Link href="/estimate">Get an estimate</Link>
                            </Button>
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
