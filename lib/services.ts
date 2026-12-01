import { studiesFor, type CaseStudy, type ServiceLine } from "@/lib/case-studies"
import type { Faq } from "@/lib/faqs"

/**
 * Single source for Revzion's commercial offering (Week 2 spec).
 * - OFFERS: three primary, packaged offers, each with its own page at /services/[slug].
 * - SERVICES: offers + secondary ("Also") capabilities — feeds home, Services, schema, llms.txt.
 * - CARE_PLANS: recurring support tiers.
 *
 * Owner decisions (1 Dec 2026): no published prices yet; CRM is delivered; RevEngage is ready;
 * founder-led delivery; "reply within one business day" confirmed; no booking link.
 * Never add a price, response SLA or capability here without written approval.
 */

export type OfferDetail = {
    eyebrow: string
    headline: string
    subhead: string
    problems: string[]
    included: string[]
    optional?: string[]
    /** Capabilities that need a per-project check — shown separately, never as guaranteed. */
    onRequest?: string[]
    forWho: string[]
    notFit: string[]
    steps: { title: string; detail: string }[]
    timeline: string
    priceFactors: string[]
    thirdPartyCosts: string[]
    technology: string[]
    notice?: string
    /** Cross-sell: id of the offer that pairs best with this one. */
    pairsWith: string
    faqs: Faq[]
    metaTitle: string
    metaDescription: string
}

export type Service = {
    id: string
    title: string
    summary: string
    features: string[]
    technologies: string[]
    proof?: ServiceLine
    offer?: OfferDetail
}

const PRICING_FAQ: Faq = {
    q: "How much does it cost?",
    a: "Every project is quoted after a short discovery conversation, because scope, number of pages or products and integrations vary. You get a written scope and a fixed quote before any work starts.",
}

export const SERVICES: Service[] = [
    {
        id: "customer-acquisition-website",
        title: "Customer Acquisition Website",
        summary: "A conversion-focused website with enquiry, booking and WhatsApp capture, built to turn visitors into enquiries.",
        features: ["Conversion-focused pages & landing pages", "Enquiry & booking forms", "WhatsApp & call integration", "SEO foundations & analytics"],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
        proof: "websites",
        offer: {
            eyebrow: "Customer Acquisition Website",
            headline: "A website built to turn visitors into enquiries.",
            subhead:
                "Clear messaging, fast pages and enquiry, WhatsApp and booking flows — tracked from day one so you can see what works.",
            problems: [
                "Visitors arrive but few of them get in touch.",
                "Enquiries land in different inboxes, phones and chats, and some are missed.",
                "You can't see which pages or channels actually bring customers.",
            ],
            included: [
                "Conversion-focused website: offer, proof and clear calls to action",
                "Campaign landing pages",
                "Enquiry and booking forms with validation and email notification",
                "WhatsApp and call buttons",
                "SEO foundations: titles, descriptions, structured data and sitemap",
                "Analytics with conversion tracking (GA4 via Google Tag Manager, consent-aware)",
                "Performance and accessibility checks before launch",
                "Handover guide and a choice of care plan",
            ],
            optional: ["CRM for enquiries", "WhatsApp & CRM lead management (shared inbox)", "Copywriting and page content"],
            forWho: ["Service businesses", "Restaurants and hospitality", "Fitness studios and gyms", "Training academies", "Real estate, travel and tour operators"],
            notFit: ["You need a large content portal or a news site", "You only want a template you'll edit yourself"],
            steps: [
                { title: "Discovery", detail: "A short call to understand your customers, offer and goals, followed by a written scope." },
                { title: "Structure & content", detail: "Page structure, key messages and calls to action agreed before design." },
                { title: "Design & build", detail: "Built in short iterations with previews you can review." },
                { title: "Launch checks", detail: "Speed, accessibility, forms and tracking tested before go-live." },
                { title: "Handover & care", detail: "A handover guide, and an optional care plan for updates and support." },
            ],
            timeline: "Typically a few weeks, depending on pages and content readiness. We confirm the timeline in the written scope.",
            priceFactors: ["Number of pages and landing pages", "Whether content and images are ready", "Booking, CRM or WhatsApp integrations", "Languages"],
            thirdPartyCosts: ["Domain and email", "Hosting (if not on a care plan)", "Paid plugins, fonts or images", "Advertising spend"],
            technology: ["Next.js & React", "Vercel hosting", "Google Tag Manager & GA4", "WhatsApp click-to-chat", "Structured data (schema.org)"],
            faqs: [
                {
                    q: "What makes this different from a normal website?",
                    a: "It's planned around how customers contact you: every page has a clear next step, enquiries are captured by form, WhatsApp or call, and those actions are tracked so you can see what works.",
                },
                PRICING_FAQ,
                {
                    q: "Can you connect the website to our CRM or WhatsApp?",
                    a: "Yes. Enquiries can be sent to a CRM, and WhatsApp can be connected to a shared team inbox through our WhatsApp & CRM Lead Management offer.",
                },
                {
                    q: "Who will I work with?",
                    a: "You work directly with Revzion's founder, from the first conversation to launch and support.",
                },
                {
                    q: "What happens after launch?",
                    a: "You can maintain the site yourself with the handover guide, or choose a care plan for hosting, updates, monitoring and small changes.",
                },
            ],
            pairsWith: "whatsapp-crm-lead-system",
            metaTitle: "Customer Acquisition Website | Revzion",
            metaDescription:
                "Conversion-focused websites with enquiry, booking and WhatsApp capture, SEO foundations and conversion tracking — designed and built by Revzion.",
        },
    },
    {
        id: "whatsapp-crm-lead-system",
        title: "WhatsApp & CRM Lead Management",
        summary: "A shared WhatsApp inbox and CRM for your team, powered by RevEngage, so every enquiry gets an owner and a follow-up.",
        features: ["Shared WhatsApp inbox (RevEngage)", "Enquiry assignment", "Broadcasts & follow-up sequences", "CRM lead pipeline"],
        technologies: ["RevEngage", "Meta WhatsApp Business Platform", "CRM integration"],
        proof: "whatsapp",
        offer: {
            eyebrow: "WhatsApp & CRM Lead Management — powered by RevEngage",
            headline: "Every WhatsApp enquiry gets an owner.",
            subhead:
                "A shared WhatsApp inbox for your team, with assignment and follow-up, set up and supported by Revzion on RevEngage — our own platform.",
            problems: [
                "Enquiries arrive on one person's phone and get lost when they're busy or away.",
                "Nobody knows who replied, who followed up, or which enquiries turned into customers.",
                "Follow-ups and renewals depend on someone remembering to send them.",
            ],
            included: [
                "Setup of RevEngage, our shared WhatsApp inbox on Meta's WhatsApp Business Platform",
                "Business number onboarding and teammate setup",
                "Enquiry assignment rules, including round-robin auto-assignment",
                "Message templates for follow-ups, submitted for Meta approval",
                "Broadcasts and message sequences for follow-ups and renewals",
                "CRM setup with a lead pipeline, so every enquiry's status is tracked",
                "WhatsApp buttons and links on your website",
                "Team training and a written playbook",
            ],
            optional: ["Lead reporting dashboards", "Website enquiry forms that feed the CRM"],
            onRequest: ["Connection to an existing third-party CRM (scoped per project)", "Custom automations beyond RevEngage's built-in features"],
            forWho: ["Gyms and fitness studios", "Clinics, salons and appointment-based businesses", "Teams where two or more people reply to customers on WhatsApp"],
            notFit: ["You need bulk messaging to people who haven't opted in", "You send only a few WhatsApp messages a week"],
            steps: [
                { title: "Review", detail: "We look at how enquiries reach you today and who replies." },
                { title: "Set up", detail: "Number onboarding, inbox, teammates and assignment rules on RevEngage." },
                { title: "Templates & opt-in", detail: "Follow-up templates submitted to Meta, and opt-in capture on your website." },
                { title: "Connect", detail: "CRM pipeline, and WhatsApp links on your website." },
                { title: "Train & review", detail: "Team training, then a review once the inbox is in daily use." },
            ],
            timeline: "Setup typically takes days to a couple of weeks, partly depending on Meta's number and template approvals.",
            priceFactors: ["Number of teammates", "Which RevEngage plan suits you", "CRM setup or integration", "Number of templates and automations"],
            thirdPartyCosts: ["RevEngage subscription", "WhatsApp conversation charges set by Meta"],
            technology: ["RevEngage", "Meta WhatsApp Business Platform", "Message templates", "CRM integration"],
            notice:
                "WhatsApp rules apply whichever tool you use: you may only message people who opted in, free-form replies are limited to 24 hours after a customer's message, outside that window only Meta-approved templates can be sent, and opt-outs must be respected. Meta can approve, pause or reject templates, and no provider can guarantee a number will never be restricted.",
            faqs: [
                {
                    q: "What is RevEngage?",
                    a: "RevEngage is Revzion's own shared WhatsApp inbox, built on Meta's WhatsApp Business Platform. Your team replies from one inbox, every enquiry is assigned to someone, and follow-ups can be automated.",
                },
                {
                    q: "Do I need the WhatsApp Business API?",
                    a: "A shared inbox for a team needs Meta's WhatsApp Business Platform rather than the free WhatsApp Business app. We handle the setup and number onboarding.",
                },
                PRICING_FAQ,
                {
                    q: "Does it include a CRM?",
                    a: "Yes. We set up a CRM pipeline as part of this offer, so enquiries and their status are tracked in one place. Connecting to a CRM you already use is possible and scoped per project.",
                },
                {
                    q: "Can you guarantee our number won't be restricted?",
                    a: "No one can. Meta enforces its messaging policy directly. We set up opt-in, templates and opt-outs to follow Meta's rules, which is the best protection.",
                },
            ],
            pairsWith: "customer-acquisition-website",
            metaTitle: "WhatsApp & CRM Lead Management | Revzion",
            metaDescription:
                "A shared WhatsApp inbox and CRM for your team, powered by RevEngage on Meta's WhatsApp Business Platform — set up and supported by Revzion.",
        },
    },
    {
        id: "ecommerce-growth-store",
        title: "E-commerce Growth Store",
        summary: "An online store that's easy to run and easy to buy from — catalogue, payments, checkout and analytics.",
        features: ["Product catalogue & collections", "Payments & secure checkout", "Promotions & offers", "E-commerce analytics"],
        technologies: ["Next.js", "Payment gateways", "Headless commerce", "GA4"],
        proof: "ecommerce",
        offer: {
            eyebrow: "E-commerce Growth Store",
            headline: "An online store that's easy to run and easy to buy from.",
            subhead: "Catalogue, payments and checkout built for your market, with the analytics to see what sells.",
            problems: [
                "The current store is slow or awkward on mobile, and shoppers drop off.",
                "Managing products, offers and orders takes too much manual work.",
                "You can't see which products, pages or campaigns lead to sales.",
            ],
            included: [
                "Storefront and product catalogue with collections and search",
                "Promotions and offers",
                "Secure cart and checkout through a payment gateway",
                "Multi-language or multi-currency where needed",
                "Product and order management",
                "E-commerce analytics events in GA4",
                "Speed and accessibility checks before launch",
            ],
            optional: ["WhatsApp order and support notifications", "CRM connection for customers"],
            onRequest: ["Order-management, ERP or shipping integrations (checked per project)"],
            forWho: ["Retail and home goods", "Fashion, crafts and made-to-order brands", "Beauty and cosmetics", "Florists and gifting"],
            notFit: ["You need a marketplace with many independent sellers"],
            steps: [
                { title: "Discovery", detail: "Products, payments, delivery and markets agreed in a written scope." },
                { title: "Catalogue & payments", detail: "Product structure, payment gateway and checkout set up." },
                { title: "Design & build", detail: "Storefront built in iterations, with previews you can review." },
                { title: "Test orders", detail: "End-to-end test orders, plus speed, accessibility and tracking checks." },
                { title: "Launch & care", detail: "Go-live, handover and an optional care plan." },
            ],
            timeline: "Typically a few weeks to a couple of months, depending on catalogue size and integrations. Confirmed in the written scope.",
            priceFactors: ["Number of products and variants", "Payment and shipping setup", "Languages and currencies", "Integrations"],
            thirdPartyCosts: ["Payment gateway fees", "Shipping provider fees", "Domain, email and hosting", "Paid apps or plugins"],
            technology: ["Next.js storefront", "Stripe, Razorpay or a regional gateway", "GA4 e-commerce events", "Vercel hosting"],
            faqs: [
                PRICING_FAQ,
                {
                    q: "Which payment gateways do you work with?",
                    a: "We integrate gateways that suit your market, such as Stripe or Razorpay. Gateway fees are charged by the provider, not by Revzion.",
                },
                {
                    q: "Can I manage products myself?",
                    a: "Yes. You get an admin for products, offers and orders, plus a handover guide.",
                },
                {
                    q: "Can you connect the store to our other systems?",
                    a: "Often, yes — for example order management, accounting or shipping. We check each integration during discovery before committing to it.",
                },
            ],
            pairsWith: "whatsapp-crm-lead-system",
            metaTitle: "E-commerce Growth Store | Revzion",
            metaDescription:
                "Online stores with product catalogue, payments, secure checkout and e-commerce analytics — designed and built by Revzion for growing brands.",
        },
    },
    {
        id: "crm-automation",
        title: "CRM, automation & integrations",
        summary: "CRM setup, lead tracking and automations that connect your website, WhatsApp and tools, so less work is manual.",
        features: ["CRM setup & lead pipelines", "Workflow automation", "API integrations", "Reporting dashboards"],
        technologies: ["Node.js", "PostgreSQL", "Webhooks", "REST APIs"],
    },
    {
        id: "saas",
        title: "Custom software & SaaS",
        summary: "Multi-tenant SaaS and internal tools — roles, billing, admin dashboards and APIs.",
        features: ["Multi-tenant roles & permissions", "Subscription billing", "Admin dashboards & reporting", "ERP / internal tools"],
        technologies: ["Node.js", "PostgreSQL", "Redis", "Stripe", "tRPC / REST"],
        proof: "saas",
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
        title: "AI features",
        summary: "AI inside real products — assistants, predictive analytics and workflow automation.",
        features: ["AI assistants & Q&A", "Predictive analytics (e.g. at-risk detection)", "Document & content automation", "Workflow automation"],
        technologies: ["OpenAI / Anthropic / Groq", "Embeddings", "Vector databases", "RAG"],
        proof: "ai",
    },
    {
        id: "cloud",
        title: "Cloud & DevOps",
        summary: "Hosting, CI/CD and monitoring so releases are routine and the site stays up.",
        features: ["Vercel & AWS hosting", "CI/CD pipelines", "Monitoring & alerting", "Infrastructure as code"],
        technologies: ["Vercel", "AWS", "Docker", "Terraform", "GitHub Actions"],
    },
]

export const OFFERS = SERVICES.filter((s): s is Service & { offer: OfferDetail } => !!s.offer)
export const CAPABILITIES = SERVICES.filter((s) => !s.offer)
export const getOffer = (slug: string) => OFFERS.find((o) => o.id === slug)
/** Offers have their own page; capabilities anchor on /services. */
export const serviceHref = (s: Service) => (s.offer ? `/services/${s.id}` : `/services#${s.id}`)

export const proofFor = (s: Service): CaseStudy[] => (s.proof ? studiesFor(s.proof) : [])

/** Care plans — scope only. Hours and prices are agreed per client until approved for publishing. */
export const CARE_PLANS = [
    {
        name: "Essential Care",
        forWho: "For a live website or store that needs to stay secure and working.",
        includes: ["Hosting & domain management", "Uptime monitoring", "Security & dependency updates", "Small content changes", "Quarterly summary"],
    },
    {
        name: "Growth Care",
        forWho: "For businesses actively improving enquiries and sales.",
        includes: ["Everything in Essential Care", "More time each month for changes", "Monthly analytics & enquiry report", "One improvement suggestion each month"],
    },
    {
        name: "Dedicated Technical Partnership",
        forWho: "For teams that need ongoing development each month.",
        includes: ["Everything in Growth Care", "Reserved development time each month", "Monthly review call & roadmap", "Priority handling of critical issues"],
    },
]
export const CARE_RESPONSE = "We reply to every support request within one business day (IST)."

