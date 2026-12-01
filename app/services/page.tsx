import type { Metadata } from "next"
import { SERVICES_FAQ, faqJsonLd } from "@/lib/faqs"
import { servicesBreadcrumb, servicesPageSchema } from "@/lib/schemas/pages"
import ServicesView from "./ServicesView"


export const metadata: Metadata = {
    title: "Services — websites, WhatsApp & CRM, e-commerce",
    description: "Customer acquisition websites, WhatsApp & CRM lead management and e-commerce stores, plus custom software, apps and AI — with live client examples.",
    keywords: [
        "SaaS development company", "AI software development", "Kotlin Multiplatform development",
        "cross-platform mobile app development", "cloud infrastructure services", "enterprise software engineering",
        "Next.js development company", "React development", "DevOps services India",
        "software development company", "custom software development", "mobile app development India",
        "startup software development", "enterprise platform development", "Revzion services"
    ],
    alternates: { canonical: "/services" },
    openGraph: {
        type: "website",
        url: "https://www.revzion.in/services",
        title: "Services | Revzion",
        description: "Customer acquisition websites, WhatsApp & CRM lead management and e-commerce stores — with live client examples.",
        images: [{ url: "/api/og?page=services", width: 1200, height: 630, alt: "Revzion Services" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Services | Revzion",
        description: "Customer acquisition websites, WhatsApp & CRM lead management and e-commerce stores — with live client examples.",
        images: ["/api/og?page=services"],
    },
}

const servicesFAQ = faqJsonLd(SERVICES_FAQ)

// JSON-LD lives on the page, not a layout, so it doesn't leak into /services/[slug].
export default function ServicesPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesBreadcrumb) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesPageSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFAQ) }} />
            <ServicesView />
        </>
    )
}
