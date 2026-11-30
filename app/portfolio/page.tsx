import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { FaqSection } from "@/components/FaqSection"
import { CASE_STUDIES, CLIENT_PROJECTS, PRODUCTS, SERVICE_LINE_LABELS, type ServiceLine } from "@/lib/case-studies"
import { PORTFOLIO_FAQ, faqJsonLd } from "@/lib/faqs"
import { portfolioBreadcrumb } from "@/lib/schemas/pages"
import { SITE_URL } from "@/lib/site"

const GROUP_ORDER: ServiceLine[] = ["websites", "ecommerce", "mobile", "ai"]

const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/portfolio#page`,
    name: "Revzion portfolio — delivered client projects",
    url: `${SITE_URL}/portfolio`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntity: {
        "@type": "ItemList",
        numberOfItems: CASE_STUDIES.length,
        itemListElement: CASE_STUDIES.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/portfolio/${c.id}`,
            name: `${c.title} — ${c.service}`,
        })),
    },
}

export default function PortfolioPage() {
    // Each project appears once, under its first service line.
    const groups: { line: string; label: string; items: typeof CASE_STUDIES }[] = [
        ...GROUP_ORDER.map((line) => ({
            line,
            label: SERVICE_LINE_LABELS[line],
            items: CLIENT_PROJECTS.filter((c) => c.serviceLines[0] === line),
        })),
        { line: "products", label: "Our products", items: PRODUCTS },
    ].filter((g) => g.items.length)

    return (
        <div className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioBreadcrumb) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(PORTFOLIO_FAQ)) }} />
            <Navigation />

            <section className="bg-[#EEF1F6]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <p className="eyebrow mb-4">Portfolio</p>
                    <h1 className="text-4xl sm:text-5xl text-[#0B1220] leading-tight max-w-3xl">
                        {CLIENT_PROJECTS.length} live client projects in India, Saudi Arabia, the UAE and the UK
                    </h1>
                    <p className="mt-5 text-lg text-[#1F2937] leading-relaxed max-w-2xl">
                        Websites, e-commerce stores and a smart-wearable platform — each one live today — plus Cognivia,
                        our own institution management platform. Open a project to see what we built and visit the site.
                    </p>
                    <nav aria-label="Project groups" className="mt-8 flex flex-wrap gap-2">
                        {groups.map((g) => (
                            <a key={g.line} href={`#${g.line}`} className="rounded-full border border-[#D5DCE8] bg-white px-4 py-2 text-sm font-medium text-[#0B1220] hover:border-[#0B1220]">
                                {g.label} ({g.items.length})
                            </a>
                        ))}
                    </nav>
                </div>
            </section>

            {groups.map((g) => (
                <section key={g.line} id={g.line} aria-labelledby={`${g.line}-heading`} className="py-16 scroll-mt-24 border-b border-[#E4E9F1] last:border-0">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 id={`${g.line}-heading`} className="text-3xl text-[#0B1220] mb-2">{g.label}</h2>
                        {g.line === "products" && (
                            <p className="text-[#1F2937] mb-6 max-w-2xl">Software Revzion builds and runs itself — the same team, process and standards we bring to client work.</p>
                        )}
                        <div className={g.line === "products" ? "" : "mb-6"} />
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {g.items.map((s) => (
                                <li key={s.id} className="group relative flex flex-col rounded-2xl border border-[#E4E9F1] bg-white overflow-hidden">
                                    {s.heroImage && (
                                        <Image
                                            src={s.heroImage}
                                            alt={`${s.title} website home page`}
                                            width={800}
                                            height={500}
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                            className="aspect-[16/10] w-full object-cover object-top border-b border-[#E4E9F1]"
                                        />
                                    )}
                                    <div className="flex flex-1 flex-col p-6">
                                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                                            {s.category} · {s.region}
                                        </p>
                                        <h3 className="mt-2 text-xl text-[#0B1220]">
                                            <Link href={`/portfolio/${s.id}`} className="after:absolute after:inset-0 hover:underline underline-offset-4 focus:outline-none focus-visible:underline">
                                                {s.title}
                                            </Link>
                                        </h3>
                                        <p className="mt-1 text-[#1F2937]">{s.service}</p>
                                        <p className="mt-3 text-sm text-[#64748B] flex-1">{s.features.join(" · ")}</p>
                                        <span className="mt-5 inline-flex items-center text-sm font-medium text-[#2563EB]">
                                            View project <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            ))}

            <FaqSection items={PORTFOLIO_FAQ} />

            <section className="py-20 bg-[#0B1220]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl text-white mb-4">Have a project in mind?</h2>
                    <p className="text-lg text-[#C2CBDC] mb-8 max-w-xl">
                        Tell us what you're building and we'll be straight with you about whether we're a good fit.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button size="lg" asChild className="bg-white text-[#0B1220] hover:bg-[#EEF1F6]">
                            <Link href="/contact">Start a conversation</Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild className="border-[#364A75] bg-transparent text-white hover:bg-[#131C33] hover:text-white">
                            <Link href="/services">Explore services</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
