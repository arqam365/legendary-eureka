// Single source for every page FAQ: the visible accordion and the FAQPage JSON-LD both read from here,
// so structured data always matches on-page content (Google requirement).
import { createFAQSchema } from "@/lib/schemas"

export type Faq = { q: string; a: string }

export const faqJsonLd = (items: Faq[]) => createFAQSchema(items.map(({ q, a }) => ({ question: q, answer: a })))

export const HOME_FAQ: Faq[] = [
    {
        q: "What services does Revzion offer?",
        a: "Three main offers: Customer Acquisition Websites, WhatsApp & CRM Lead Management (powered by RevEngage, our own platform) and E-commerce Growth Stores. We also build custom software and SaaS, mobile and wearable apps, AI features, automation and integrations, and handle cloud & DevOps. Delivered examples are linked on the Services and Portfolio pages.",
    },
    {
        q: "How long does it take to build a software product?",
        a: "A typical MVP takes 8–14 weeks from signed scope to production; a full platform 4–6 months. We ship in weekly slices with working demos each sprint.",
    },
    {
        q: "Do you work with startups or enterprises?",
        a: "Both. We adapt the process to your stage — tight scope and speed for startups, structured delivery and integration depth for established businesses.",
    },
    {
        q: "What does a typical engagement look like?",
        a: "A 1–2 week discovery to lock scope, risks and success metrics, then weekly sprints with demos and changelogs. After launch we can stay on to operate and extend the platform.",
    },
    {
        q: "How does pricing work?",
        a: "Fixed-scope projects with a locked estimate after discovery, or monthly retainers for a dedicated team. The Estimate page gives a rough range; contact us for a detailed quote.",
    },
    {
        q: "Where is Revzion based?",
        a: "Jhansi, Uttar Pradesh, India. We work remotely with clients in India, Saudi Arabia, the UAE and the United Kingdom, with overlap windows for live calls.",
    },
]

export const SERVICES_FAQ: Faq[] = [
    {
        q: "What software development services does Revzion offer?",
        a: "Three main offers: Customer Acquisition Websites, WhatsApp & CRM Lead Management (powered by RevEngage, our own platform) and E-commerce Growth Stores. We also build custom software and SaaS, mobile and wearable apps, AI features, automation and integrations, and handle cloud & DevOps. Delivered examples are linked on the Services and Portfolio pages.",
    },
    {
        q: "Does Revzion build iOS and Android apps?",
        a: "Yes — with Kotlin Multiplatform, React Native and Expo, or natively with SwiftUI and Jetpack Compose, depending on what the product needs.",
    },
    {
        q: "How do you estimate timeline and cost?",
        a: "Every project is quoted after a short discovery conversation. You get a written scope, timeline and fixed quote before any work starts. For a quick range first, use the Estimate page.",
    },
    {
        q: "Can you work with our in-house team?",
        a: "Yes. We pair with your PM or tech lead, follow your existing rituals and repositories, and leave documentation and handoff sessions behind.",
    },
    {
        q: "Do you offer post-launch support?",
        a: "Yes, through three care plans: Essential Care, Growth Care and a Dedicated Technical Partnership. They cover hosting, monitoring, security updates and ongoing changes. We reply to support requests within one business day (IST).",
    },
    {
        q: "Do you work with small businesses?",
        a: "Yes. Revzion is founder-led and built for small and growing businesses. If your need is very small or outside what we do well, we'll say so and point you to a better option.",
    },
]

export const PROCESS_FAQ: Faq[] = [
    {
        q: "How does Revzion manage software projects?",
        a: "In six phases: Discovery & Alignment, Solution Design, Build in Iterations, Test & Harden, Launch, and Operate & Scale. Each phase has defined outputs and a clear handoff.",
    },
    {
        q: "How long is discovery?",
        a: "Usually 1–2 weeks — enough to map risks, define v1 and plan the first build.",
    },
    {
        q: "How often will we see progress?",
        a: "Weekly. Every sprint ends with a working demo and a changelog, so you always know what shipped and what's next.",
    },
    {
        q: "How are changes handled mid-project?",
        a: "We keep a cutline. New work enters the backlog, is sized, and is traded against lower-value scope.",
    },
    {
        q: "Do you handle security & compliance?",
        a: "Yes — we apply OWASP hardening, secret management and SSO, and can design controls that support your SOC 2 or GDPR obligations.",
    },
    {
        q: "What happens after launch?",
        a: "We move into Operate & Scale: monitoring, maintenance and improvements through one of our care plans (Essential, Growth or Dedicated Technical Partnership).",
    },
]

export const CONTACT_FAQ: Faq[] = [
    {
        q: "How quickly does Revzion respond?",
        a: "We reply to every project inquiry within one business day.",
    },
    {
        q: "What should I include in my message?",
        a: "A short description of what you want to build, your rough timeline and, if you know it, a budget range. The Estimate page can help with a first range.",
    },
    {
        q: "Will you sign an NDA?",
        a: "Yes. We're happy to sign a mutual NDA before discussing sensitive product or business details — just mention it in your message.",
    },
    {
        q: "How long does a typical project take?",
        a: "An MVP usually takes 8–14 weeks; larger platforms run several months. You get a milestone plan during discovery.",
    },
    {
        q: "Do you work with early-stage startups?",
        a: "Yes. Our engagements scale from first products to established businesses, and we aim to prove value in the first sprint.",
    },
]

export const ABOUT_FAQ: Faq[] = [
    {
        q: "Who founded Revzion?",
        a: "Arqam Ahmad Siddiqui. Revzion began as Next Level Programmers in 2019 and has operated as Revzion since 2024.",
    },
    {
        q: "Where is Revzion based?",
        a: "Jhansi, Uttar Pradesh, India. We work remotely with clients in India, Saudi Arabia, the UAE and the United Kingdom.",
    },
    {
        q: "Who will I work with?",
        a: "You work directly with Revzion's founder, from the first conversation to delivery and support. Revzion is built for small and growing businesses that want one accountable point of contact.",
    },
]

export const PORTFOLIO_FAQ: Faq[] = [
    {
        q: "What kind of projects has Revzion built?",
        a: "Websites and web platforms for restaurants, fitness studios, a training academy, a taxi and tour operator and a villa-leasing business; e-commerce stores for retail, embroidery, flowers and cosmetics brands; and a smart health ring platform (Evolwe Ring). We also build our own products, such as Cognivia, an institution management platform. Every project is listed with its live site on the portfolio page.",
    },
    {
        q: "Do you share source code from client projects?",
        a: "No — source code stays confidential. Case studies cover the problem, our approach, the stack and the outcome, and we go deeper on technical decisions in a call.",
    },
    {
        q: "Do you work with startups or established businesses?",
        a: "Both — from first products to established businesses modernising existing systems.",
    },
]
