import type { Metadata } from "next"


export const metadata: Metadata = {
    title: "Portfolio — delivered client projects",
    description: "Live websites, e-commerce stores and a smart-wearable platform built by Revzion for clients in India, Saudi Arabia, the UAE and the UK — plus our own SaaS.",
    alternates: { canonical: "/portfolio" },
    openGraph: {
        type: "website",
        url: "https://www.revzion.in/portfolio",
        title: "Portfolio — delivered client projects | Revzion",
        description: "Live client projects built by Revzion — websites, e-commerce and wearables — plus Cognivia, our own SaaS.",
        images: [{ url: "/api/og?page=portfolio", width: 1200, height: 630, alt: "Revzion Portfolio" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Portfolio — delivered client projects | Revzion",
        description: "Live client projects built by Revzion — websites, e-commerce and wearables — plus Cognivia, our own SaaS.",
        images: ["/api/og?page=portfolio"],
    },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
    return children
}
