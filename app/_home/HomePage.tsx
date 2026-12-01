import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import BuildarcSection from "@/components/BuildarcSection"
import { BrowserFrame, PhoneFrame } from "@/components/brand/DeviceFrame"
import { CASE_STUDIES, CLIENT_PROJECTS } from "@/lib/case-studies"
import { CAPABILITIES, OFFERS, proofFor, serviceHref } from "@/lib/services"
import { HOME_FAQ, faqJsonLd } from "@/lib/faqs"
import { FaqSection } from "@/components/FaqSection"
import { WhatsAppLink } from "@/components/WhatsAppLink"
import { FOUNDER } from "@/lib/site"



const APPROACH = [
    { title: "Engineering-led from day one", desc: "Every engagement runs under senior engineering oversight, so architecture is decided up front, not reviewed after the fact." },
    { title: "Built for years, not quarters", desc: "Security, scalability and extensibility are designed in from the start rather than bolted on later." },
    { title: "AI where it earns its place", desc: "We add intelligence at the system level when it measurably improves a workflow — not as a feature checkbox." },
    { title: "Security in the delivery process", desc: "Access control, audit logging and dependency hygiene are part of every sprint, not a final-week audit." },
]

const STACKS = [
    { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { title: "Mobile", items: ["React Native", "Expo", "Kotlin Multiplatform", "SwiftUI", "Jetpack Compose"] },
    { title: "Backend & APIs", items: ["Node.js", "tRPC / REST", "GraphQL", "Zod", "OAuth / JWT"] },
    { title: "Data & cloud", items: ["PostgreSQL", "Redis", "AWS", "Vercel", "Docker", "Terraform"] },
    { title: "AI", items: ["OpenAI / Anthropic / Groq", "Embeddings", "Vector databases", "RAG"] },
    { title: "Design systems", items: ["shadcn/ui", "Radix", "Storybook", "Figma"] },
]


const faqSchema = faqJsonLd(HOME_FAQ)

export default function HomePage() {
    const featured = CASE_STUDIES.filter((c) => c.featured)

    return (
        <div className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Navigation />

            {/* Hero */}
            <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-24 sm:pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
                    <div className="lg:col-span-6">
                        <p className="eyebrow mb-6">Digital systems for business growth</p>
                        <h1 className="text-[2.6rem] sm:text-6xl leading-[1.06] text-[#0B1220]">Turn more opportunities into customers with better digital systems.</h1>
                        <div aria-hidden className="mt-7 h-[2px] w-12 bg-[#C9A227]" />
                        <p className="mt-7 max-w-xl text-lg sm:text-xl leading-relaxed text-[#1F2937]">
                            Revzion helps growing businesses attract and manage enquiries, improve customer journeys and
                            automate repetitive work — with websites, CRM, WhatsApp workflows, integrations, analytics and
                            custom software.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row gap-3">
                            <Button asChild size="lg" className="h-12 rounded-full bg-[#0B1220] px-7 text-base text-white hover:bg-[#1F2937]">
                                <Link href="/contact">Discuss your growth goals</Link>
                            </Button>
                            <WhatsAppLink
                                location="hero"
                                className="inline-flex h-12 items-center justify-center rounded-full border border-[#D5DCE8] px-7 text-base font-medium text-[#0B1220] hover:bg-[#EEF1F6]"
                            />
                        </div>
                        <p className="mt-6 text-sm text-[#64748B]">
                            {CLIENT_PROJECTS.length} client projects live today.{" "}
                            <Link href="/portfolio" className="text-[#2563EB] underline underline-offset-2">See our work</Link>
                        </p>
                    </div>

                    <figure className="lg:col-span-6">
                        <div className="relative pb-10 pr-10 sm:pr-16">
                            <BrowserFrame src="/screenshots/evolwe-ring.jpg" alt="Evolwe smart ring product website built by Revzion" priority sizes="(max-width: 1024px) 90vw, 560px" />
                            <PhoneFrame
                                src="/screenshots/gallery/evolwe-ring-app.jpg"
                                alt="Evolwe smart ring companion app built by Revzion"
                                sizes="160px"
                                className="absolute bottom-0 right-0 w-[110px] sm:w-[150px]"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm text-[#64748B]">
                            Shipped work: Evolwe product site and companion app.{" "}
                            <Link href="/portfolio/evolwe-ring" className="text-[#2563EB] underline underline-offset-2">Read the case study</Link>
                        </figcaption>
                    </figure>
                </div>

                <div className="mt-16 border-t border-[#E4E9F1] pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">Clients</p>
                    <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-[15px] font-medium text-[#1F2937]">
                        {CLIENT_PROJECTS.map((c) => (
                            <li key={c.id}>
                                <Link href={`/portfolio/${c.id}`} className="hover:text-[#0B1220] hover:underline underline-offset-4">{c.title}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Problem framing */}
            <section id="intro" aria-labelledby="intro-heading" className="border-t border-[#E4E9F1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid gap-6 lg:grid-cols-12">
                    <h2 id="intro-heading" className="lg:col-span-6 text-3xl sm:text-4xl text-[#0B1220]">
                        Make the path from enquiry to customer work better.
                    </h2>
                    <p className="lg:col-span-6 text-lg leading-relaxed text-[#1F2937] max-w-prose">
                        Connect the steps between discovery, first conversation, follow-up and delivery, so fewer
                        opportunities get lost in disconnected tools or manual handoffs.
                    </p>
                </div>
            </section>

            {/* Capabilities */}
            <section id="services" className="bg-[#EEF1F6]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
                        <div>
                            <p className="eyebrow mb-4">Capabilities</p>
                            <h2 className="text-3xl sm:text-4xl text-[#0B1220]">Systems built around how your business works.</h2>
                        </div>
                        <Link href="/services" className="inline-flex items-center text-[#2563EB] font-medium underline underline-offset-4">
                            All services <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                        </Link>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {OFFERS.map((c, i) => {
                            const dark = i === 0
                            const proof = proofFor(c)
                            return (
                                <li
                                    key={c.id}
                                    className={`relative rounded-2xl p-8 min-h-[200px] flex flex-col justify-between ${
                                        dark ? "bg-[#0B1220] text-white" : "bg-white border border-[#D5DCE8]"
                                    }`}
                                >
                                    <span className={`text-xs font-mono ${dark ? "text-[#A5B1C9]" : "text-[#64748B]"}`}>{String(i + 1).padStart(2, "0")}</span>
                                    <div>
                                        <h3 className={`text-xl mb-2 ${dark ? "text-white" : "text-[#0B1220]"}`}>
                                            <Link href={serviceHref(c)} className="hover:underline underline-offset-4">{c.title}</Link>
                                        </h3>
                                        <p className={`max-w-lg ${dark ? "text-[#C2CBDC]" : "text-[#64748B]"}`}>{c.summary}</p>
                                        {proof.length > 0 && (
                                            <p className={`mt-4 text-sm ${dark ? "text-[#C2CBDC]" : "text-[#1F2937]"}`}>
                                                Recent work:{" "}
                                                {proof.slice(0, 3).map((p, n) => (
                                                    <span key={p.id}>
                                                        {n > 0 && ", "}
                                                        <Link href={`/portfolio/${p.id}`} className={`underline underline-offset-2 ${dark ? "text-white" : "text-[#2563EB]"}`}>{p.title}</Link>
                                                    </span>
                                                ))}
                                            </p>
                                        )}
                                        <Link href={serviceHref(c)} className={`mt-5 inline-flex items-center text-sm font-medium ${dark ? "text-white" : "text-[#2563EB]"}`}>
                                            See what&apos;s included<span className="sr-only">: {c.title}</span> <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                                        </Link>
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                    <p className="mt-6 text-[#1F2937]">
                        <span className="font-semibold text-[#0B1220]">Also: </span>
                        {CAPABILITIES.map((c, n) => (
                            <span key={c.id}>
                                {n > 0 && " · "}
                                <Link href={serviceHref(c)} className="underline underline-offset-2 hover:text-[#0B1220]">{c.title}</Link>
                            </span>
                        ))}
                    </p>
                </div>
            </section>

            <BuildarcSection />

            {/* Approach */}
            <section id="why" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <p className="eyebrow mb-4">Our approach</p>
                <h2 className="text-3xl sm:text-4xl text-[#0B1220] max-w-lg mb-14">Why teams choose Revzion</h2>
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
                    {APPROACH.map((a) => (
                        <li key={a.title} className="border-l-2 border-[#0B1220] pl-6">
                            <h3 className="text-lg text-[#0B1220] mb-2">{a.title}</h3>
                            <p className="text-[#64748B] max-w-prose">{a.desc}</p>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Featured work */}
            <section id="case-studies" className="bg-[#F7F9FB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
                        <div>
                            <p className="eyebrow mb-4">Work</p>
                            <h2 className="text-3xl sm:text-4xl text-[#0B1220]">Real projects. Practical digital work.</h2>
                            <p className="mt-4 text-lg text-[#1F2937] max-w-2xl">
                                Selected projects Revzion has delivered, each live today. Every project page shows what we
                                built and links to the live site.
                            </p>
                        </div>
                        <Link href="/portfolio" className="inline-flex items-center text-[#2563EB] font-medium underline underline-offset-4">
                            All work <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                        </Link>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {featured.map((s) => (
                            <li key={s.id} className="rounded-2xl border border-[#E4E9F1] bg-white overflow-hidden flex flex-col">
                                {s.heroImage && (
                                    <Image
                                        src={s.heroImage}
                                        alt={`${s.title} — screenshot`}
                                        width={800}
                                        height={500}
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="aspect-[16/10] w-full object-cover object-top border-b border-[#E4E9F1]"
                                    />
                                )}
                                <div className="p-6 flex flex-col flex-1">
                                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">{s.category}</p>
                                    <h3 className="mt-2 text-xl text-[#0B1220]">{s.title}</h3>
                                    <p className="mt-2 text-[#64748B] flex-1">{s.summary}</p>
                                    <Link
                                        href={`/portfolio/${s.id}`}
                                        className="mt-5 inline-flex items-center text-[#2563EB] font-medium underline underline-offset-4"
                                    >
                                        Read case study <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                                    </Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Stack */}
            <section id="stacks" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <p className="eyebrow mb-4">Engineering stack</p>
                <h2 className="text-3xl sm:text-4xl text-[#0B1220] mb-4">How we build</h2>
                <p className="text-lg text-[#64748B] max-w-2xl mb-12">
                    Proven tools, chosen per project — combined with the patterns that keep them reliable in production.
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
                    {STACKS.map((s) => (
                        <div key={s.title} className="border-t border-[#D5DCE8] pt-5">
                            <dt className="font-semibold text-[#0B1220]">{s.title}</dt>
                            <dd className="mt-2 text-[#64748B]">{s.items.join(" · ")}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* Founder */}
            <section id="founder" aria-labelledby="founder-heading" className="bg-[#F7F9FB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid gap-10 md:grid-cols-12 items-center">
                    <Image
                        src={FOUNDER.photo}
                        alt={`${FOUNDER.name}, ${FOUNDER.role} of Revzion`}
                        width={372}
                        height={372}
                        sizes="(max-width: 768px) 160px, 200px"
                        className="md:col-span-3 h-40 w-40 md:h-48 md:w-48 rounded-2xl object-cover"
                    />
                    <div className="md:col-span-9">
                        <p className="eyebrow mb-4">Founder-led</p>
                        <h2 id="founder-heading" className="text-3xl sm:text-4xl text-[#0B1220] max-w-2xl">
                            A founder-led partner for your next digital system.
                        </h2>
                        <p className="mt-4 text-lg text-[#1F2937] max-w-2xl">
                            Work directly with Revzion's founder to understand the challenge, shape a practical approach and
                            plan the right next step.
                        </p>
                        <p className="mt-4 text-sm text-[#64748B]">
                            {FOUNDER.name}, {FOUNDER.role} ·{" "}
                            <Link href="/about" className="text-[#2563EB] underline underline-offset-2">Meet the founder</Link>
                        </p>
                    </div>
                </div>
            </section>

            <FaqSection items={HOME_FAQ} />

            {/* CTA */}
            <section id="cta" className="bg-[#0B1220]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <h2 className="text-3xl sm:text-4xl text-white max-w-2xl">Have a growth or operations challenge to solve?</h2>
                    <p className="mt-5 text-lg text-[#C2CBDC] max-w-2xl">
                        Tell us what is slowing customer acquisition, follow-up or day-to-day work. We'll review your
                        enquiry and suggest a useful next step.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <Button asChild size="lg" className="h-12 rounded-full bg-white px-7 text-base text-[#0B1220] hover:bg-[#EEF1F6]">
                            <Link href="/contact">Start a conversation</Link>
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
