"use client"

import { useEffect } from "react"
import { track } from "@/lib/analytics"

/**
 * One delegated listener for conversion clicks site-wide, so server components need no client JS.
 * Events carry no personal data (no phone/email values, no form input). GA4 tags in GTM stay
 * gated by Consent Mode — this only pushes to dataLayer.
 */
function locationOf(el: Element) {
    const marked = el.closest<HTMLElement>("[data-cta-location]")?.dataset.ctaLocation
    if (marked) return marked
    if (el.closest("header")) return "header"
    if (el.closest("footer")) return "footer"
    return el.closest("section[id]")?.id || el.closest("section")?.getAttribute("aria-labelledby") || "body"
}

function destinationOf(href: string) {
    if (href.includes("wa.me")) return "whatsapp"
    if (href.startsWith("mailto:")) return "email"
    if (href.startsWith("tel:")) return "phone"
    if (href.startsWith("/contact")) return "contact"
    if (href.startsWith("/services")) return "service"
    if (href.startsWith("/portfolio")) return "case_study"
    if (href.startsWith("/estimate")) return "estimate"
    return href.startsWith("http") ? "external" : "internal"
}

export default function TrackClicks() {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
            if (!a) return
            const href = a.getAttribute("href") || ""
            const base = { page_path: location.pathname, cta_location: locationOf(a) }
            if (href.includes("wa.me")) track("whatsapp_click", base)
            else if (href.startsWith("mailto:")) track("email_click", base)
            else if (href.startsWith("tel:")) track("phone_click", base)
            if (a.dataset.project) track("outbound_live_site", { project_slug: a.dataset.project })
            if (a.matches('[data-slot="button"], [data-cta]') || href.includes("wa.me")) {
                const text = [...a.childNodes]
                    .filter((n) => !(n instanceof Element && n.classList.contains("sr-only")))
                    .map((n) => n.textContent)
                    .join("")
                    .trim()
                    .slice(0, 60)
                track("cta_click", { ...base, cta_text: text, destination_type: destinationOf(href) })
            }
        }
        document.addEventListener("click", onClick, { capture: true })
        return () => document.removeEventListener("click", onClick, { capture: true })
    }, [])
    return null
}
