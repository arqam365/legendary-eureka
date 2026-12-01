"use client"

import { useEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"

declare global { interface Window { dataLayer: any[] } }

export default function GtmPageview() {
    const pathname = usePathname()
    const searchParams = useSearchParams()

    useEffect(() => {
        if (!pathname) return
        const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "")
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({
            event: "page_view",
            page_location: url,
        })
        const project = pathname.match(/^\/portfolio\/([^/]+)$/)?.[1]
        if (project) window.dataLayer.push({ event: "project_view", project_slug: project })
        const offer = pathname.match(/^\/services\/([^/]+)$/)?.[1]
        if (offer) window.dataLayer.push({ event: "offer_view", offer })
    }, [pathname, searchParams])

    return null
}