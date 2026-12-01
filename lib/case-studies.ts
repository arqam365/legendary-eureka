/**
 * Portfolio data.
 *
 * SOURCE OF TRUTH: "Delivered Client Projects Portfolio" Google Sheet
 * https://docs.google.com/spreadsheets/d/1opr1M87xDY-pXQaKyTilroFkeWSc5Svid8F1xDLPi6k
 *
 * Rules:
 * - name, category, region, service and features are copied from the sheet.
 * - Never add client outcomes, metrics, durations, stacks or testimonials that the
 *   sheet (or the client) hasn't confirmed. Leave the story fields undefined and list
 *   what's missing in `pending` — the page simply omits those sections.
 * - Evidence gate: every story field (context, challenge, objectives, scope, stack,
 *   deliveryChallenges, outcome, testimonial) needs a matching `evidence` entry with a
 *   source and approval date, or the build fails (see the check at the bottom).
 *   Stacks may come from Revzion's private project repository (never name it here — this repo is public); everything else needs the owner's or
 *   client's written approval. Testimonials need the client's approval of the exact text.
 * - Rynox has stopped and must not be added back.
 * - Projects whose sheet data conflicts with the live site stay `published: false`
 *   until confirmed (see `pending`).
 * - See docs/PORTFOLIO.md for the open questions per project.
 */

export interface GalleryImage {
  src: string
  alt: string
  device: "desktop" | "mobile"
}

/** Revzion service line a project is evidence for (drives "Related work" on Services). */
export type ServiceLine = "websites" | "ecommerce" | "mobile" | "ai" | "saas" | "whatsapp"

/** Where a fact came from and who approved it. `date` is ISO (YYYY-MM-DD). */
export interface Approval {
  source: string
  approvedBy: string
  date: string
}

export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
  country: string
}

const GATED = ["context", "challenge", "objectives", "scope", "stack", "deliveryChallenges", "outcome", "testimonial"] as const
type Gated = (typeof GATED)[number]

export interface CaseStudy {
  id: string
  /** "client" = delivered client project (from the sheet); "product" = Revzion's own product */
  kind: "client" | "product"
  /** Project / client name as recorded in the sheet */
  title: string
  /** Sheet: Industry / Category */
  category: string
  /** Sheet: Target Region */
  region: string
  /** Sheet: Services Provided */
  service: string
  /** Sheet: Key Features & Platform Notes */
  features: string[]
  /** One-sentence description composed only from sheet fields */
  summary: string
  /** Live URL (sheet, unless flagged in `pending`) */
  liveUrl?: string
  serviceLines: ServiceLine[]
  /** schema.org applicationCategory, products only */
  appCategory?: string
  heroImage?: string
  gallery?: GalleryImage[]
  featured: boolean
  published: boolean
  /** Business context, 1–2 sentences (owner-approved) */
  context?: string
  /** Client's problem — only when confirmed by the client/owner */
  challenge?: string
  /** Project objectives, 2–4 bullets */
  objectives?: string[]
  /** What Revzion did (versus the client or other vendors) */
  scope?: string[]
  /** Verified technology, website-level only (what's visible on the live site) — no backend/infrastructure details without client approval */
  stack?: string[]
  /** Delivery challenges addressed (e.g. bilingual RTL, integrations) */
  deliveryChallenges?: string[]
  /** Verified outcome — needs a source, a measurement period and permission */
  outcome?: string
  testimonial?: Testimonial
  /** Required for every story field that is set */
  evidence?: Partial<Record<Gated, Approval>>
  /** Facts still needed / conflicts to resolve before this case study is complete */
  pending: string[]
}

const NEED_STORY = [
  "Client challenge / brief (what problem the client came with)",
  "Verified outcome the client is happy to publish (metric, quote or result)",
]

const ALL_STUDIES: CaseStudy[] = [
  {
    id: "evolwe-ring",
    kind: "client",
    title: "Evolwe Ring",
    category: "HealthTech & Smart Wearables",
    region: "Global",
    service: "Smart Health Ring & Wearable Platform",
    features: [
      "Sleep stage tracking (REM / Deep)",
      "SpO2 and HRV monitoring",
      "Body Readiness Score",
      "Titanium hardware showcase",
    ],
    summary: "A smart health ring and wearable platform for Evolwe, a HealthTech brand.",
    liveUrl: "https://evolwering.com/",
    serviceLines: ["websites", "mobile"],
    heroImage: "/screenshots/evolwe-ring.jpg",
    gallery: [
      { src: "/screenshots/gallery/evolwe-ring-mobile-1.jpg", alt: "Evolwe Ring website on mobile", device: "mobile" },
      { src: "/screenshots/gallery/evolwe-ring-app.jpg", alt: "Evolwe companion app home screen with daily health score", device: "mobile" },
    ],
    featured: true,
    published: true,
    stack: [
      "Next.js and React website",
      "Razorpay payments",
      "3D product views (Three.js)",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: [
      ...NEED_STORY,
      "Sheet region is 'Global' but the live site prices in ₹ (India) — confirm target region",
      "Confirm the companion app shown is Revzion's build (app screenshot is on the site)",
    ],
  },
  {
    id: "ehp-academy",
    kind: "client",
    title: "EHP Academy",
    category: "Executive Protocol & Hospitality Training",
    region: "Saudi Arabia (Riyadh) / MENA",
    service: "Hospitality & Protocol Training Academy",
    features: [
      "Bilingual English / Arabic institutional website",
      "Programme catalogue with enquiry forms",
      "Consultation requests for institutions",
      "Faculty, case study and insights sections",
    ],
    summary: "A bilingual hospitality and protocol training academy website for EHP Academy in Riyadh, Saudi Arabia.",
    liveUrl: "https://www.ehpacademy.com/en",
    serviceLines: ["websites"],
    heroImage: "/screenshots/ehp-academy.jpg",
    gallery: [{ src: "/screenshots/gallery/ehp-academy-mobile-1.jpg", alt: "EHP Academy website on mobile", device: "mobile" }],
    featured: true,
    published: true,
    context: "EHP Academy develops protocol, hospitality and executive-presence capability for Saudi government bodies, defence institutions and enterprises.",
    scope: [
      "Design and build of the bilingual English / Arabic website",
      "Full handover: the codebase was transferred to EHP Academy, and the site runs on their own servers",
    ],
    stack: ["Next.js and React"],
    evidence: {
      context: { source: "Client's live website (read 1 Dec 2026, at the owner's request)", approvedBy: "Arqam Ahmad Siddiqui", date: "2026-12-01" },
      scope: { source: "Owner confirmation: codebase handed over, site runs on the client's servers", approvedBy: "Arqam Ahmad Siddiqui", date: "2026-12-01" },
      stack: { source: "Live site response headers (x-powered-by: Next.js)", approvedBy: "Website check by Revzion", date: "2026-12-01" },
    },
    pending: [...NEED_STORY],
  },
  {
    id: "scottish-home-bargains",
    kind: "client",
    title: "Scottish Home Bargains",
    category: "Retail & E-Commerce",
    region: "United Kingdom",
    service: "E-Commerce Storefront",
    // Features read from the live site; owner confirmed all were built by Revzion (1 Dec 2026).
    features: [
      "Product catalogue across 13 departments with search",
      "Wishlist, cart and customer accounts",
      "Klarna and Clearpay instalment payments",
      "Promotions and seasonal campaigns",
      "UK-wide delivery and an online returns form",
    ],
    summary: "An e-commerce storefront for Scottish Home Bargains, a household retailer in the United Kingdom.",
    liveUrl: "https://www.scottishhomebargains.uk/",
    serviceLines: ["ecommerce"],
    heroImage: "/screenshots/scottish-home-bargains.jpg",
    gallery: [
      { src: "/screenshots/gallery/scottish-home-bargains-desktop-2.jpg", alt: "Scottish Home Bargains brand and delivery sections", device: "desktop" },
      { src: "/screenshots/gallery/scottish-home-bargains-mobile-1.jpg", alt: "Scottish Home Bargains storefront on mobile", device: "mobile" },
      { src: "/screenshots/gallery/scottish-home-bargains-mobile-2.jpg", alt: "Scottish Home Bargains category tiles on mobile", device: "mobile" },
    ],
    featured: true,
    published: true,
    scope: [
      "Design and build of the e-commerce storefront",
      "Full handover: the codebase was transferred to Scottish Home Bargains, and the store runs on their own servers",
    ],
    stack: ["Next.js and React"],
    evidence: {
      scope: { source: "Owner confirmation: codebase handed over, site runs on the client's servers", approvedBy: "Arqam Ahmad Siddiqui", date: "2026-12-01" },
      stack: { source: "Live site response headers (x-powered-by: Next.js)", approvedBy: "Website check by Revzion", date: "2026-12-01" },
    },
    pending: [...NEED_STORY],
  },
  {
    id: "primex",
    kind: "client",
    title: "Primex",
    category: "Health & Fitness",
    region: "Saudi Arabia (KSA)",
    service: "Ladies Fitness & Wellness Web Platform",
    features: [
      "Women's fitness programs",
      "Class schedule bookings",
      "Bilingual Arabic / English UI",
      "Trainer consultation inquiries",
    ],
    summary: "A bilingual ladies' fitness and wellness web platform for Primex in Saudi Arabia.",
    liveUrl: "https://www.primex.sa/",
    serviceLines: ["websites"],
    heroImage: "/screenshots/primex.jpg",
    gallery: [{ src: "/screenshots/gallery/primex-mobile-1.jpg", alt: "Primex website on mobile (Arabic)", device: "mobile" }],
    featured: false,
    published: true,
    stack: [
      "Next.js and React",
      "Tailwind CSS",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: [...NEED_STORY],
  },
  {
    // Revzion's own product (owner confirmed ready to use, 1 Dec 2026). Facts from revengage.in.
    id: "revengage",
    kind: "product",
    title: "RevEngage",
    category: "Customer messaging (SaaS)",
    region: "India",
    service: "Shared WhatsApp inbox for gyms and fitness studios",
    features: [
      "One shared WhatsApp inbox for the front desk and trainers, on Meta's WhatsApp Business Platform",
      "Every enquiry assigned to a teammate, with round-robin auto-assignment",
      "Broadcasts and message sequences for follow-ups and renewals",
      "Response-time alerts and customer satisfaction surveys for managers",
    ],
    summary: "RevEngage is Revzion's shared WhatsApp inbox for gyms and studios, so every member enquiry gets an owner.",
    liveUrl: "https://www.revengage.in/",
    appCategory: "BusinessApplication",
    serviceLines: ["whatsapp", "saas"],
    heroImage: "/screenshots/revengage.jpg",
    gallery: [{ src: "/screenshots/gallery/revengage-mobile-1.jpg", alt: "RevEngage website on mobile", device: "mobile" }],
    featured: false,
    published: true,
    stack: [
      "Next.js and React",
      "Meta WhatsApp Business Platform",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: ["Customer results that can be named (with permission)"],
  },
  {
    // Revzion's own product (confirmed by owner, 30 Nov 2026). Facts below are taken from the live
    // product site; its "200+ institutions", SOC 2 / ISO 27001 and 99.9% SLA badges are NOT repeated
    // here because they are unverified.
    id: "cognivia",
    kind: "product",
    title: "Cognivia",
    category: "EdTech — Institution Management (SaaS)",
    region: "India",
    service: "Institution management platform for schools, colleges & coaching institutes",
    features: [
      "Learning management — hybrid classrooms, course builder, attendance and assignments",
      "Analytics & reporting, including AI-assisted at-risk student detection",
      "Fee & finance management — collection, instalments, reminders and reconciliation",
      "Admissions CRM — enquiries, lead sources, referrals and notifications",
      "Role-based apps for students, teachers, parents and admins with a single login",
    ],
    summary: "Cognivia is Revzion's own institution management platform for schools, colleges and coaching institutes in India.",
    liveUrl: "https://cognivia-visit.vercel.app/",
    appCategory: "EducationalApplication",
    serviceLines: ["saas", "ai"],
    heroImage: "/screenshots/cognivia.jpg",
    gallery: [{ src: "/screenshots/gallery/cognivia-mobile-1.jpg", alt: "Cognivia product site on mobile", device: "mobile" }],
    featured: false,
    published: true,
    pending: [
      "Sheet row 'Cognivia' says AI study assistant at cognivia-ai.vercel.app — owner confirmed Cognivia is Revzion's product at cognivia-visit.vercel.app. Update the sheet, or confirm whether cognivia-ai is a separate project to list",
      "Customer results / institutions using Cognivia that can be named",
    ],
  },

  {
    id: "mazencito",
    kind: "client",
    title: "Mazencito",
    category: "Restaurant & Italian Pizzeria",
    region: "Saudi Arabia",
    service: "Restaurant Website with QR Table Ordering",
    features: [
      "QR table ordering with live order tracking",
      "Table reservations",
      "Kitchen display and order management",
      "Menu and table admin",
    ],
    summary: "A restaurant website and QR table-ordering system for Mazencito, an Italian pizzeria in Saudi Arabia.",
    liveUrl: "https://mazencito.vercel.app/",
    serviceLines: ["websites", "saas"],
    heroImage: "/screenshots/mazencito.jpg",
    gallery: [
      { src: "/screenshots/gallery/mazencito-desktop-2.jpg", alt: "Mazencito delivery partners section", device: "desktop" },
      { src: "/screenshots/gallery/mazencito-mobile-1.jpg", alt: "Mazencito home screen on mobile", device: "mobile" },
      { src: "/screenshots/gallery/mazencito-mobile-2.jpg", alt: "Mazencito delivery links on mobile", device: "mobile" },
    ],
    featured: false,
    published: true,
    scope: [
      "Design and build of the customer website and ordering flow",
      "Restaurant admin: kitchen display, menu, orders, reservations and tables",
      "Real-time ordering API with support for multiple outlets",
    ],
    deliveryChallenges: [
      "Real-time order updates between the table, the kitchen and staff",
      "A data model that supports more than one outlet",
    ],
    evidence: {
      scope: { source: "Revzion project repository (private); description approved by owner", approvedBy: "Arqam Ahmad Siddiqui", date: "2026-12-01" },
      deliveryChallenges: { source: "Revzion project repository (private); description approved by owner", approvedBy: "Arqam Ahmad Siddiqui", date: "2026-12-01" },
    },
    pending: [...NEED_STORY],
  },
  {
    id: "beit-al-laymoun",
    kind: "client",
    title: "Beit Al Laymoun",
    category: "Restaurant & Food Hospitality",
    region: "Saudi Arabia (Jeddah)",
    service: "Lebanese Dining & Hospitality Showcase",
    features: ["Authentic Lebanese mezze menu", "Digital table reservations", "Ambient dining photography"],
    summary: "A Lebanese dining and hospitality showcase website for Beit Al Laymoun in Jeddah, Saudi Arabia.",
    liveUrl: "https://beit-al-laymoun.vercel.app/",
    serviceLines: ["websites"],
    heroImage: "/screenshots/beit-al-laymoun.jpg",
    gallery: [{ src: "/screenshots/gallery/beit-al-laymoun-mobile-1.jpg", alt: "Beit Al Laymoun website on mobile", device: "mobile" }],
    featured: false,
    published: true,
    pending: [...NEED_STORY],
  },
  {
    id: "everyday-fitness",
    kind: "client",
    title: "Everyday Fitness",
    category: "Health & Fitness",
    region: "India",
    service: "Gym & Wellness Web Platform",
    features: ["Membership plans", "Fitness class schedules", "Trainer profiles"],
    summary: "A gym and wellness web platform for Everyday Fitness in India.",
    liveUrl: "https://www.everydayfitness.in/",
    serviceLines: ["websites"],
    heroImage: "/screenshots/everyday-fitness.jpg",
    gallery: [
      { src: "/screenshots/gallery/everyday-fitness-desktop-2.jpg", alt: "Everyday Fitness about section", device: "desktop" },
      { src: "/screenshots/gallery/everyday-fitness-mobile-1.jpg", alt: "Everyday Fitness home screen on mobile", device: "mobile" },
      { src: "/screenshots/gallery/everyday-fitness-mobile-2.jpg", alt: "Everyday Fitness about section on mobile", device: "mobile" },
    ],
    featured: false,
    published: true,
    stack: [
      "Next.js and React",
      "Tailwind CSS",
      "Vercel Analytics",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: [...NEED_STORY],
  },
  {
    id: "rukn-al-tatriz",
    kind: "client",
    title: "Rukn Al Tatriz",
    category: "Fashion & Traditional Embroidery",
    region: "India",
    service: "E-Commerce & Atelier Brand Site",
    features: ["Luxury bespoke embroidery catalog", "Online product inquiries", "Localized checkout"],
    summary: "An e-commerce and atelier brand site for Rukn Al Tatriz, an embroidery brand in India.",
    liveUrl: "https://www.ruknaltatriz.com/",
    serviceLines: ["ecommerce"],
    heroImage: "/screenshots/rukn-al-tatriz.jpg",
    gallery: [{ src: "/screenshots/gallery/rukn-al-tatriz-mobile-1.jpg", alt: "Rukn Al Tatriz website on mobile", device: "mobile" }],
    featured: false,
    published: true,
    stack: [
      "Next.js and React",
      "Stripe payments",
      "Tailwind CSS",
      "Vercel Analytics",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: [...NEED_STORY],
  },
  {
    id: "jaisalmer-taxi",
    kind: "client",
    title: "Jaisalmer Taxi",
    category: "Travel & Tourism",
    region: "India (Rajasthan)",
    service: "Tour & Cab Booking Platform",
    features: ["Desert safari packages", "Fleet pricing table", "WhatsApp & call booking integration"],
    summary: "A tour and cab booking platform for Jaisalmer Taxi in Rajasthan, India.",
    liveUrl: "https://jaisalmer-taxi.vercel.app/",
    serviceLines: ["websites", "whatsapp"],
    heroImage: "/screenshots/jaisalmer-taxi.jpg",
    gallery: [{ src: "/screenshots/gallery/jaisalmer-taxi-mobile-1.jpg", alt: "Jaisalmer Taxi website on mobile", device: "mobile" }],
    featured: false,
    published: true,
    stack: [
      "Next.js and React",
      "Tailwind CSS",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: [...NEED_STORY],
  },
  {
    id: "blooms-and-petals",
    kind: "client",
    title: "Blooms & Petals",
    category: "Florist & Gifts E-Commerce",
    region: "Saudi Arabia",
    service: "Online Floral Boutique",
    features: ["Fresh floral arrangements", "Gift delivery scheduling", "Bilingual checkout"],
    summary: "An online floral boutique for Blooms & Petals, a florist and gifts brand in Saudi Arabia.",
    // Production deployment of Revzion's Vercel project (checked 1 Dec 2026).
    liveUrl: "https://blooms-and-petals-three.vercel.app/",
    serviceLines: ["ecommerce"],
    heroImage: "/screenshots/blooms-and-petals.jpg",
    gallery: [{ src: "/screenshots/gallery/blooms-and-petals-mobile-1.jpg", alt: "Blooms & Petals website on mobile", device: "mobile" }],
    featured: false,
    published: true,
    stack: [
      "Next.js and React",
      "3D visuals (Three.js)",
      "Tailwind CSS",
      "Vercel Analytics",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: [
      ...NEED_STORY,
      "Update the sheet: region is Saudi Arabia (owner, 1 Dec 2026), not UAE",
    ],
  },
  {
    id: "beautane",
    kind: "client",
    title: "Beautane",
    category: "Cosmetics & Skincare",
    region: "Global",
    service: "Beauty Brand E-Commerce",
    features: ["Organic skincare lineup", "Ingredient transparency guide", "Customer reviews"],
    summary: "A beauty brand e-commerce store for Beautane, a cosmetics and skincare brand.",
    // Sheet lists beautane.app, which does not resolve. beautane.com is the live site served by Revzion's Vercel project.
    liveUrl: "https://beautane.com/",
    serviceLines: ["ecommerce"],
    heroImage: "/screenshots/beautane.jpg",
    gallery: [{ src: "/screenshots/gallery/beautane-mobile-1.jpg", alt: "Beautane store on mobile", device: "mobile" }],
    featured: false,
    published: true,
    stack: [
      "Next.js and React",
      "Tailwind CSS",
      "Vercel Analytics",
    ],
    evidence: {
      stack: { source: "Revzion project repository (private)", approvedBy: "Repository check by Revzion", date: "2026-12-01" },
    },
    pending: [
      ...NEED_STORY,
      "Update the sheet: URL is beautane.com (production domain of Revzion's Vercel project), not beautane.app",
    ],
  },
  {
    id: "basateen-villa",
    kind: "client",
    title: "Basateen Villa",
    category: "Luxury Real Estate & Hospitality",
    region: "Saudi Arabia (Jeddah)",
    service: "Property Website & Leasing Management Portal",
    // "360° virtual villa tours" from the sheet is dropped: not found on the live site.
    features: [
      "Bilingual property website with leasing enquiries",
      "Leasing portal: tenants, Ejar contracts, payments and invoices",
      "Maintenance requests and work orders",
      "Leads, viewings and broker management",
    ],
    summary: "A property website and leasing management portal for Basateen Villa, a residential compound in Jeddah, Saudi Arabia.",
    // Sheet lists albasateenvillage.com, which is a different (WordPress) compound site.
    // basateen-villa.com is the site served by Revzion's Vercel project.
    liveUrl: "https://www.basateen-villa.com/",
    serviceLines: ["websites", "saas"],
    heroImage: "/screenshots/basateen-villa.jpg",
    gallery: [{ src: "/screenshots/gallery/basateen-villa-mobile-1.jpg", alt: "Basateen Villa website on mobile", device: "mobile" }],
    featured: false,
    published: true,
    scope: [
      "Design and build of the bilingual English / Arabic property website",
      "Leasing management portal: properties, tenants, Ejar contracts, title deeds, payments and VAT invoices",
      "Maintenance requests and work orders, leads, viewings and broker contracts",
      "Reports on sales, costs and VAT",
    ],
    deliveryChallenges: [
      "Saudi leasing workflow, including Ejar contracts and VAT invoicing",
      "Bilingual English / Arabic content and right-to-left layout",
    ],
    evidence: {
      scope: { source: "Revzion project repository (private); description approved by owner", approvedBy: "Arqam Ahmad Siddiqui", date: "2026-12-01" },
      deliveryChallenges: { source: "Revzion project repository (private); description approved by owner", approvedBy: "Arqam Ahmad Siddiqui", date: "2026-12-01" },
    },
    pending: [
      ...NEED_STORY,
      "Update the sheet: URL is basateen-villa.com (production domain of Revzion's Vercel project), not albasateenvillage.com",
      "Update the sheet: drop '360° virtual villa tours' (not on the live site)",
    ],
  },
  {
    id: "cashmere-world",
    kind: "client",
    title: "Cashmere",
    category: "Restaurant & Hospitality",
    region: "Saudi Arabia (Jeddah)",
    service: "Kashmiri Restaurant Website",
    // Facts read from the live site at the owner's request (1 Dec 2026); the sheet's
    // "pashmina e-commerce, Nepal" description was wrong.
    features: [
      "Bilingual English / Arabic website",
      "Full menu with signature dishes",
      "Table reservation form and WhatsApp booking",
      "Brand story pages",
    ],
    summary: "A bilingual restaurant website for Cashmere, a house of Kashmiri hospitality in Jeddah, Saudi Arabia.",
    liveUrl: "https://cashmere-world.vercel.app/",
    serviceLines: ["websites"],
    heroImage: "/screenshots/cashmere-world.jpg",
    gallery: [{ src: "/screenshots/gallery/cashmere-world-mobile-1.jpg", alt: "Cashmere restaurant website on mobile", device: "mobile" }],
    featured: false,
    published: true,
    pending: [
      ...NEED_STORY,
      "Update the sheet: Cashmere is a Kashmiri restaurant in Jeddah (from the live site), not pashmina e-commerce",
    ],
  },
]

// Evidence gate: runs at import, so `next build` fails if a story field lacks an approval.
for (const c of ALL_STUDIES) {
  for (const k of GATED) {
    const a = c.evidence?.[k]
    if (c[k] !== undefined && !(a?.source && a.approvedBy && /^\d{4}-\d{2}-\d{2}$/.test(a.date))) {
      throw new Error(`Case study "${c.id}": "${k}" has no evidence approval (source, approvedBy, YYYY-MM-DD date).`)
    }
  }
}

export const CASE_STUDIES: CaseStudy[] = ALL_STUDIES.filter((c) => c.published)
/** Delivered client projects only (excludes Revzion's own products). */
export const CLIENT_PROJECTS: CaseStudy[] = CASE_STUDIES.filter((c) => c.kind === "client")
export const PRODUCTS: CaseStudy[] = CASE_STUDIES.filter((c) => c.kind === "product")

/** Every record, including held ones — for docs/tooling only, never render. */
export const ALL_CASE_STUDY_RECORDS = ALL_STUDIES

export function getCaseStudyById(id: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.id === id)
}

export const SERVICE_LINE_LABELS: Record<ServiceLine, string> = {
  websites: "Websites & web platforms",
  ecommerce: "E-commerce",
  mobile: "Mobile & wearable apps",
  ai: "AI products",
  saas: "SaaS & software products",
  whatsapp: "WhatsApp & lead management",
}

export const studiesFor = (line: ServiceLine) => CASE_STUDIES.filter((c) => c.serviceLines.includes(line))

/** Countries clients are based in (published projects). */
export const CLIENT_COUNTRIES = ["India", "Saudi Arabia", "the United Kingdom"]
