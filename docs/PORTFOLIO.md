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
| EHP Academy | ✅ | ehpacademy.com | — |
| Scottish Home Bargains | ✅ | scottishhomebargains.uk | — |
| Primex | ✅ | primex.sa | — |
| Cognivia | ✅ (Revzion product) | cognivia-visit.vercel.app | Owner confirmed (30 Nov 2026): Cognivia is Revzion's own institution-management product. Sheet row still says AI study assistant at cognivia-ai.vercel.app — update the sheet, or confirm if cognivia-ai is a separate project. The product site's '200+ institutions', SOC 2 / ISO 27001 and 99.9% SLA badges are not repeated on revzion.in until verified. |
| Mazencito | ✅ | mazencito.vercel.app | — |
| Beit Al Laymoun | ✅ | beit-al-laymoun.vercel.app | — |
| Everyday Fitness | ✅ | everydayfitness.in | — |
| Rukn Al Tatriz | ✅ | ruknaltatriz.com | — |
| Jaisalmer Taxi | ✅ | jaisalmer-taxi.vercel.app | — |
| Blooms & Petals | ✅ | blooms-and-petals.vercel.app | A newer deployment exists at blooms-and-petals-three.vercel.app — confirm which is the client's live site. |
| Beautane | ✅ | beautane.com | **Conflict:** sheet lists beautane.app, which doesn't resolve. beautane.com is live and served by Revzion's Vercel project. Fix the sheet or confirm. |
| Basateen Villa | ✅ | basateen-villa.com | **Conflict:** sheet lists albasateenvillage.com, a different compound's WordPress site. basateen-villa.com is Revzion's deployment. Sheet's "360° virtual villa tours" not found on the live site, so it's omitted. |
| Cashmere World | ❌ held | — | **Conflict:** sheet says luxury pashmina e-commerce (Nepal/Global); cashmere-world.vercel.app is "a house of Kashmiri hospitality in Jeddah" (menu, table reservations). Confirm before publishing. |

## Needed for every published project (to complete the case studies)

1. **Client challenge** — what problem the client came with (1–2 sentences).
2. **Verified outcome** — a result the client is happy to publish (metric, quote or launch fact).
3. Optional: permission to name the client and use their logo; a short client quote.
