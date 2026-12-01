# Portfolio — source of truth and open questions

**Source of truth:** "Delivered Client Projects Portfolio" Google Sheet
https://docs.google.com/spreadsheets/d/1opr1M87xDY-pXQaKyTilroFkeWSc5Svid8F1xDLPi6k

All portfolio content lives in `lib/case-studies.ts`. The home page client list, footer,
portfolio page, case-study pages, Services "Recent work", sitemap, structured data and
`/llms.txt` are all generated from it — edit that one file.

## Rules

- Copy name, category, region, live URL, services and features from the sheet.
- Do not add outcomes, metrics, durations, tech stacks, quotes or testimonials unless the
  client/owner has confirmed them. Put them in `challenge` / `outcome` only once confirmed;
  until then the case-study page omits those sections.
- **Rynox has stopped — never add it back.** Mawasim is also closed.
- If the sheet conflicts with the live site, set `published: false` (or note the conflict in
  `pending`) and resolve it with the owner — don't guess.

## Status (checked 30 Nov 2026)

| Project | Published | Live URL on site | Notes |
|---|---|---|---|
| Evolwe Ring | ✅ | evolwering.com | Sheet region "Global", live site prices in ₹ — confirm. Confirm companion app is Revzion's build. |
| EHP Academy | ✅ | ehpacademy.com/en | Built by Revzion; codebase handed over and runs on the client's server (owner, 1 Dec 2026). Features updated from the live site |
| Scottish Home Bargains | ✅ | scottishhomebargains.uk | Built by Revzion; codebase handed over and runs on the client's server (owner, 1 Dec 2026) |
| Primex | ✅ | primex.sa | — |
| Cognivia | ✅ (Revzion product) | cognivia-visit.vercel.app | Owner confirmed (30 Nov 2026): Cognivia is Revzion's own institution-management product. Sheet row still says AI study assistant at cognivia-ai.vercel.app — update the sheet, or confirm if cognivia-ai is a separate project. The product site's '200+ institutions', SOC 2 / ISO 27001 and 99.9% SLA badges are not repeated on revzion.in until verified. |
| Mazencito | ✅ | mazencito.vercel.app | Restaurant website + QR table-ordering system (owner-approved 1 Dec 2026). **Sheet:** update the service from "showcase" |
| Beit Al Laymoun | ✅ | beit-al-laymoun.vercel.app | — |
| Everyday Fitness | ✅ | everydayfitness.in | — |
| Rukn Al Tatriz | ✅ | ruknaltatriz.com | — |
| Jaisalmer Taxi | ✅ | jaisalmer-taxi.vercel.app | — |
| Blooms & Petals | ✅ | blooms-and-petals-three.vercel.app | ✅ Resolved: production deployment of Revzion's Vercel project. Region is **Saudi Arabia** (owner). **Sheet:** update region and URL |
| Beautane | ✅ | beautane.com | ✅ Resolved: production domain of Revzion's Vercel project. **Sheet:** replace beautane.app |
| Basateen Villa | ✅ | basateen-villa.com | ✅ Resolved: production domain of Revzion's Vercel project. Website + leasing management portal (owner-approved). **Sheet:** fix the URL, drop "360° tours" |
| Cashmere | ✅ published | cashmere-world.vercel.app | ✅ Resolved from the live site (owner, 1 Dec 2026): Kashmiri restaurant in Jeddah, not pashmina e-commerce. **Sheet:** update |

## Needed for every published project (to complete the case studies)

1. **Client challenge** — what problem the client came with (1–2 sentences).
2. **Verified outcome** — a result the client is happy to publish (metric, quote or launch fact).
3. Optional: permission to name the client and use their logo; a short client quote.
