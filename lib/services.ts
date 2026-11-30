import { studiesFor, type CaseStudy, type ServiceLine } from "@/lib/case-studies"

/**
 * Single source for Revzion's service offering. Used by the home page, the Services page,
 * FAQs and structured data so positioning stays consistent everywhere.
 * `proof` links a service to delivered projects (lib/case-studies.ts) — leave it undefined
 * rather than implying delivery experience the portfolio doesn't show.
 */
export type Service = {
    id: string
    title: string
    summary: string
    features: string[]
    technologies: string[]
    proof?: ServiceLine
}

export const SERVICES: Service[] = [
    {
        id: "websites",
        title: "Websites & web platforms",
        summary: "Fast, bilingual (English / Arabic) websites and web platforms with bookings, reservations and inquiry flows.",
        features: ["Bilingual EN / AR layouts", "Reservations, bookings & inquiry forms", "WhatsApp & call integration", "SEO-ready, mobile-first builds"],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
        proof: "websites",
    },
    {
        id: "ecommerce",
        title: "E-commerce stores",
        summary: "Online stores with product catalogs, promotions, secure carts and localized checkout.",
        features: ["Product catalogs & collections", "Promotions & offers", "Secure cart & checkout", "Multi-language / multi-currency"],
        technologies: ["Next.js", "Stripe", "Headless commerce", "Analytics"],
        proof: "ecommerce",
    },
    {
        id: "mobile",
        title: "Mobile & wearable apps",
        summary: "iOS and Android apps, including companion apps for connected devices.",
        features: ["React Native, Expo & Kotlin Multiplatform", "Bluetooth LE device integration", "Health & activity dashboards", "App Store / Play Store launch"],
        technologies: ["React Native", "Expo", "Kotlin Multiplatform", "Bluetooth LE"],
        proof: "mobile",
    },
    {
        id: "ai",
        title: "AI products & automation",
        summary: "AI features inside real products — assistants, predictive analytics and workflow automation.",
        features: ["AI assistants & Q&A", "Predictive analytics (e.g. at-risk detection)", "Document & content automation", "Workflow automation"],
        technologies: ["OpenAI / Anthropic / Groq", "Embeddings", "Vector databases", "RAG"],
        proof: "ai",
    },
    {
        id: "saas",
        title: "SaaS & custom software",
        summary: "Multi-tenant SaaS and internal tools — roles, billing, admin dashboards and APIs.",
        features: ["Multi-tenant roles & permissions", "Subscription billing", "Admin dashboards & reporting", "ERP / CRM / internal tools"],
        technologies: ["Node.js", "PostgreSQL", "Redis", "Stripe", "tRPC / REST"],
        proof: "saas",
    },
    {
        id: "cloud",
        title: "Cloud & DevOps",
        summary: "Hosting, CI/CD and monitoring so releases are routine and the site stays up.",
        features: ["Vercel & AWS hosting", "CI/CD pipelines", "Monitoring & alerting", "Infrastructure as code"],
        technologies: ["Vercel", "AWS", "Docker", "Terraform", "GitHub Actions"],
    },
]

export const proofFor = (s: Service): CaseStudy[] => (s.proof ? studiesFor(s.proof) : [])

/** Plain-language list used in FAQs and llms.txt-style summaries. */
export const SERVICES_SENTENCE =
    "websites and web platforms, e-commerce stores, mobile and wearable apps, AI products and automation, SaaS and custom software, and cloud & DevOps"
