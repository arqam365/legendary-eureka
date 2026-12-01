import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FaqSection } from "@/components/FaqSection"
import { ABOUT_FAQ } from "@/lib/faqs"
import { FOUNDER } from "@/lib/site"
import { WhatsAppLink } from "@/components/WhatsAppLink"
import { CAPABILITIES, OFFERS, serviceHref } from "@/lib/services"
import { PRODUCTS } from "@/lib/case-studies"

type Member = { name: string; role: string; bio: string; links?: { label: string; href: string }[] }

const TEAM: Member[] = [
    {
        name: "Arqam Ahmad Siddiqui",
        role: "Founder & CEO",
        bio: "Leads product and engineering — Kotlin Multiplatform, cloud architecture and delivery.",
        links: [
            { label: "Website", href: "https://arqam365.com/" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/arqam365/" },
            { label: "GitHub", href: "https://github.com/arqam365" },
        ],
    },
]

const TIMELINE = [
    { year: "2019", event: "Founded as Next Level Programmers" },
    { year: "2020", event: "First AI pilot shipped" },
    { year: "2021", event: "Kotlin Multiplatform and cross-platform work" },
    { year: "2024", event: "Operating as Revzion" },
]

// Same steps as the offer pages and /process — keep them in sync.
const DELIVERY = [
    { title: "Founder-led discovery", desc: "A conversation with the founder about your customers, goals and constraints." },
    { title: "Written scope and fixed quote", desc: "You know what will be built, by when and for how much before work starts." },
    { title: "Build with previews", desc: "Work is shared in short iterations, so you can review and adjust early." },
    { title: "Launch checks and care", desc: "Speed, accessibility, forms and tracking are checked before go-live, with an optional care plan after." },
]

const VALUES = [
    { title: "Clear before clever", desc: "Plain decisions, written down, visible to the client." },
    { title: "Quality by default", desc: "Reliability, performance and security are not optional extras." },
    { title: "Client partnership", desc: "Weekly demos, honest status and no surprises at invoice time." },
    { title: "Accessible by rule", desc: "Accessibility is part of the definition of done." },
]


export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            <section className="bg-[#EEF1F6]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
                    <p className="eyebrow">About us</p>
                    <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0B1220] max-w-3xl">
                        Meet the founder behind Revzion
                    </h1>
                    <p className="mt-6 text-lg text-[#1F2937] leading-relaxed max-w-2xl">
                        Revzion is a founder-led digital systems studio. You work directly with the founder to understand
                        your goals, plan the right solution and deliver the agreed work.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <Button asChild size="lg" className="h-12 rounded-full bg-[#0B1220] px-7 text-white hover:bg-[#1F2937]">
                            <Link href="/contact">Discuss your growth goals</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-[#D5DCE8] px-7">
                            <Link href="/portfolio">See our work</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7">
                        <p className="eyebrow mb-3">Our story</p>
                        <h2 className="text-3xl sm:text-4xl text-[#0B1220] mb-6">From a small studio to a delivery partner</h2>
                        <div className="space-y-5 text-[#1F2937] leading-relaxed max-w-prose">
                            <p>
                                Revzion — previously <em>Next Level Programmers</em> — began in 2019 with a simple idea:
                                combine modern engineering with business clarity.
                            </p>
                            <p>
                                What started as hands-on consulting has grown into end-to-end delivery of websites,
                                WhatsApp and CRM systems, e-commerce stores, and custom software — for clients in India,
                                Saudi Arabia, the UAE and the United Kingdom — alongside our own products. See them all in our <Link href="/portfolio" className="text-[#2563EB] underline underline-offset-2">portfolio</Link>.
                            </p>
                        </div>
                        <blockquote className="mt-8 border-l-2 border-[#C9A227] pl-5">
                            <p className="font-display-brand text-2xl leading-snug text-[#0B1220]">
                                “Trust before innovation. Intelligence before complexity. Precision before decoration.”
                            </p>
                            <footer className="mt-2 text-sm text-[#64748B]">— How we work</footer>
                        </blockquote>
                    </div>
                    <div className="lg:col-span-5">
                        <ol className="border-l border-[#D5DCE8] pl-6 space-y-6">
                            {TIMELINE.map((m) => (
                                <li key={m.year}>
                                    <p className="text-sm font-semibold text-[#0B1220]">{m.year}</p>
                                    <p className="text-[#64748B]">{m.event}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            <section aria-labelledby="delivery-heading" className="py-20 border-t border-[#E4E9F1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="eyebrow mb-3">Delivery approach</p>
                    <h2 id="delivery-heading" className="text-3xl sm:text-4xl text-[#0B1220] mb-12">How a project runs</h2>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {DELIVERY.map((d, i) => (
                            <li key={d.title} className="border-t-2 border-[#0B1220] pt-5">
                                <span className="text-xs font-mono text-[#64748B]">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="mt-2 text-lg text-[#0B1220]">{d.title}</h3>
                                <p className="mt-2 text-[#64748B]">{d.desc}</p>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-10 text-[#1F2937]">
                        More detail in <Link href="/process" className="text-[#2563EB] underline underline-offset-2">our process</Link>.
                    </p>
                </div>
            </section>

            <section aria-labelledby="capabilities-heading" className="py-20 bg-[#F7F9FB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7">
                        <p className="eyebrow mb-3">What we do</p>
                        <h2 id="capabilities-heading" className="text-3xl sm:text-4xl text-[#0B1220] mb-8">Core capabilities</h2>
                        <ul className="space-y-4">
                            {OFFERS.map((o) => (
                                <li key={o.id} className="rounded-xl border border-[#E4E9F1] bg-white p-6">
                                    <h3 className="text-lg text-[#0B1220]">
                                        <Link href={serviceHref(o)} className="hover:underline underline-offset-4">{o.title}</Link>
                                    </h3>
                                    <p className="mt-1 text-[#1F2937]">{o.summary}</p>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-[#1F2937]">
                            <span className="font-semibold text-[#0B1220]">Also: </span>
                            {CAPABILITIES.map((c) => c.title).join(" · ")}.{" "}
                            <Link href="/services" className="text-[#2563EB] underline underline-offset-2">All services</Link>
                        </p>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="eyebrow mb-3">Our products</p>
                        <h2 className="text-3xl sm:text-4xl text-[#0B1220] mb-8">Software we run ourselves</h2>
                        <ul className="space-y-4">
                            {PRODUCTS.map((p) => (
                                <li key={p.id} className="rounded-xl border border-[#E4E9F1] bg-white p-6">
                                    <h3 className="text-lg text-[#0B1220]">
                                        <Link href={`/portfolio/${p.id}`} className="hover:underline underline-offset-4">{p.title}</Link>
                                    </h3>
                                    <p className="mt-1 text-[#1F2937]">{p.summary}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="eyebrow mb-3">Partnerships</p>
                        <h2 className="text-3xl sm:text-4xl text-[#0B1220] mb-6">Regional reach</h2>
                        <div className="space-y-5 text-[#1F2937] leading-relaxed max-w-prose">
                            <p>
                                For clients in the Middle East we collaborate with{" "}
                                <a href="https://www.techxellent.net/" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] underline underline-offset-2">
                                    TechXellent
                                </a>
                                , a Saudi Arabia–based technology company. Revzion keeps ownership of engineering
                                standards, architecture and accountability.
                            </p>
                            <p>
                                Revzion is listed on{" "}
                                <a href="https://www.goodfirms.co/company/revzion" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] underline underline-offset-2">
                                    GoodFirms
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-10">
                        <Image src="/logos/techxellent.svg" alt="TechXellent" width={180} height={60} className="h-12 w-auto" />
                    </div>
                </div>
            </section>

            <section className="py-20 border-t border-[#E4E9F1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="eyebrow mb-3">Values</p>
                    <h2 className="text-3xl sm:text-4xl text-[#0B1220] mb-12">How we think and work</h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {VALUES.map((v) => (
                            <li key={v.title} className="border-t border-[#D5DCE8] pt-6">
                                <h3 className="text-base text-[#0B1220] mb-2">{v.title}</h3>
                                <p className="text-[#64748B]">{v.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="py-20 bg-[#F7F9FB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="eyebrow mb-3">Leadership</p>
                    <h2 className="text-3xl sm:text-4xl text-[#0B1220] mb-12">Founder</h2>
                    <ul className="grid grid-cols-1 max-w-md gap-5">
                        {TEAM.map((m) => (
                            <li key={m.name} className="rounded-xl border border-[#E4E9F1] bg-white p-6">
                                <Image
                                    src={FOUNDER.photo}
                                    alt={`${m.name}, ${m.role} of Revzion`}
                                    width={372}
                                    height={372}
                                    sizes="96px"
                                    className="mb-4 h-24 w-24 rounded-2xl object-cover"
                                />
                                <h3 className="text-base text-[#0B1220]">{m.name}</h3>
                                <p className="text-sm font-medium text-[#64748B]">{m.role}</p>
                                <p className="mt-3 text-sm text-[#1F2937] leading-relaxed">{m.bio}</p>
                                {m.links && (
                                    <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                                        {m.links.map((l) => (
                                            <a
                                                key={l.href}
                                                href={l.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[#2563EB] underline underline-offset-2"
                                            >
                                                {l.label}
                                                <span className="sr-only"> — {m.name}</span>
                                            </a>
                                        ))}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <FaqSection items={ABOUT_FAQ} />

            <section className="py-20 bg-[#0B1220]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl text-white mb-4">Ready to work together?</h2>
                    <p className="text-lg text-[#C2CBDC] mb-8 max-w-xl">
                        Tell us what you're building and we'll be straight about whether we're the right fit.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button asChild size="lg" className="h-12 rounded-full bg-white px-7 text-[#0B1220] hover:bg-[#EEF1F6]">
                            <Link href="/contact">Start a conversation</Link>
                        </Button>
                        <WhatsAppLink
                            location="about_cta"
                            className="inline-flex h-12 items-center justify-center rounded-full border border-[#364A75] px-7 text-base font-medium text-white hover:bg-[#131C33]"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
