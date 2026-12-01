import { CLIENT_PROJECTS, PRODUCTS } from "@/lib/case-studies"
import { CARE_PLANS, CARE_RESPONSE, SERVICES, proofFor, serviceHref } from "@/lib/services"
import { ORG_DESCRIPTION, SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

// Generated from the same data as the site, so AI answer engines always see current facts.
export function GET() {
    const lines = [
        "# Revzion",
        "",
        `> ${ORG_DESCRIPTION}`,
        "",
        "Founded as Next Level Programmers in 2019; operating as Revzion since 2024. Founder & CEO: Arqam Ahmad Siddiqui.",
        "Legal entity: REVZION GLOBAL TECHNOLOGIES LLP (India)",
        `Contact: connect@revzion.in · ${SITE_URL}/contact`,
        "",
        "## Services",
        "",
        ...SERVICES.map((s) => {
            const proof = proofFor(s).map((p) => p.title)
            return `- [${s.title}](${SITE_URL}${serviceHref(s)}): ${s.summary}${proof.length ? ` Examples: ${proof.join(", ")}.` : ""}`
        }),
        "",
        "Pricing: every project is quoted after a short discovery conversation (written scope and fixed quote). No published prices.",
        `Care plans: ${CARE_PLANS.map((p) => p.name).join(", ")}. ${CARE_RESPONSE}`,
        "",
        "## Delivered client projects (all live)",
        "",
        ...CLIENT_PROJECTS.map(
            (c) => `- [${c.title}](${SITE_URL}/portfolio/${c.id}): ${c.service} — ${c.category}, ${c.region}.${c.liveUrl ? ` Live: ${c.liveUrl}` : ""}`,
        ),
        "",
        "## Revzion products",
        "",
        ...PRODUCTS.map((c) => `- [${c.title}](${SITE_URL}/portfolio/${c.id}): ${c.summary}${c.liveUrl ? ` Live: ${c.liveUrl}` : ""}`),
        "",
        "## Company",
        "",
        `- [About](${SITE_URL}/about)`,
        `- [Process](${SITE_URL}/process)`,
        `- [Project estimate](${SITE_URL}/estimate)`,
        `- [Careers](${SITE_URL}/careers): not hiring at the moment`,
        `- [Privacy Policy](${SITE_URL}/privacy-policy)`,
        "",
    ]
    return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
