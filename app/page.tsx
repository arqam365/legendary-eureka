import type { Metadata } from "next"
import HomePage from "@/app/_home/HomePage"

const title = "Revzion | Customer Acquisition and Business Automation Systems"
const description =
    "Revzion builds digital systems to help businesses attract customers, manage enquiries, automate operations, and connect the tools they rely on."

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: { title, description, url: "/" },
    twitter: { title, description },
}

export default function Page() {
    return <HomePage />
}
