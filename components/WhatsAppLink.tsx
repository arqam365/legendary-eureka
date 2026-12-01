import { MessageCircle } from "lucide-react"
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site"

type Props = { className?: string; label?: string; location: string; icon?: boolean }

/** Shared WhatsApp CTA. Click tracking is handled globally by <TrackClicks />. */
export function WhatsAppLink({ className = "", label = "Chat on WhatsApp", location, icon = true }: Props) {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location={location}
            className={className}
        >
            {icon && <MessageCircle className="mr-2 h-4 w-4" aria-hidden />}
            {label}
            {/* Visible label stays the start of the accessible name (WCAG 2.5.3). */}
            <span className="sr-only"> with Revzion at {WHATSAPP_DISPLAY} (opens in a new tab)</span>
        </a>
    )
}
