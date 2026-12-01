import { Check } from "lucide-react"
import { CARE_PLANS, CARE_RESPONSE } from "@/lib/services"

/** Care plan tiers — scope only; hours and prices are agreed per client (no published prices yet). */
export function CarePlans({ className = "" }: { className?: string }) {
    return (
        <section id="care-plans" aria-labelledby="care-plans-heading" className={`scroll-mt-24 ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <p className="eyebrow mb-4">After launch</p>
                <h2 id="care-plans-heading" className="text-3xl sm:text-4xl text-[#0B1220] max-w-2xl">Care plans</h2>
                <p className="mt-4 text-lg text-[#1F2937] max-w-2xl">
                    Keep your website, store or system secure, working and improving. Every plan is agreed in writing,
                    including how much time is included each month. {CARE_RESPONSE}
                </p>
                <ul className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {CARE_PLANS.map((p) => (
                        <li key={p.name} className="rounded-2xl border border-[#D5DCE8] bg-white p-7">
                            <h3 className="text-xl text-[#0B1220]">{p.name}</h3>
                            <p className="mt-2 text-[#64748B]">{p.forWho}</p>
                            <ul className="mt-5 space-y-2">
                                {p.includes.map((i) => (
                                    <li key={i} className="flex gap-2 text-[#1F2937]">
                                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden />
                                        {i}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
                <p className="mt-6 text-sm text-[#1F2937] max-w-3xl">
                    Support is during business hours (Mon–Fri, IST); there is no 24/7 cover. Not included in any plan: new
                    features beyond the agreed time, third-party outages, bulk content creation and paid advertising.
                </p>
            </div>
        </section>
    )
}
