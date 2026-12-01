"use client"

import { useEffect } from "react"
import { track } from "@/lib/analytics"

/** Fires `event` once when `selector` is at least half visible. No personal data. */
export function TrackInView({ selector, event, params }: { selector: string; event: string; params: Record<string, string> }) {
    useEffect(() => {
        const el = document.querySelector(selector)
        if (!el) return
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    track(event, params)
                    io.disconnect()
                }
            },
            { threshold: 0.5 },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [selector, event])
    return null
}
