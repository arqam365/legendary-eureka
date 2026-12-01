# Website implementation tracker

**Specs:**
- Week 1 Website Implementation Specification (1 Dec 2026)
- `.context/audit/Revzion_Weeks_2-4_Implementation_Specification.md` (and `.docx`)

**Main site:** www.revzion.in (international). **Saudi site:** revzionarabia.com (separate; no Arabic or Saudi duplication here).
**Rule:** nothing deploys to production without Arqam's explicit approval.

---

## 1. Baseline before this work (1 Dec 2026, production `b55715d`)

| Week 1 requirement | Status before |
|---|---|
| Outcome-led homepage hero | ❌ Pending. Live H1 was "Platforms engineered to last." |
| WhatsApp contact (`wa.me/916387161020`) | ❌ Pending. 0 WhatsApp links on 26 pages |
| Accurate founder and team information | ❌ About H1 read "The team behind Revzion" and the FAQ said "small senior team", but only the founder is shown |
| Consultation CTA fallback (no booking link) | ⚠️ Partial. "Start a conversation" existed |
| Home, About and Contact metadata per spec | ❌ Pending |
| Conversion analytics events | ❌ Only `page_view` and two Buildarc events |
| Responsive, accessible, fast | ✅ Lighthouse (live, mobile): Home 100/100/100/100, Contact 93/100/100/100 |

**Other findings:**
- **RevEngage** (revengage.in, shared WhatsApp inbox) is **not mentioned anywhere on revzion.in today**, so nothing on the site misrepresents it. It's proposed as the base for Offer B in Week 2, pending confirmation (D5).
- **Calendly** `https://calendly.com/arqam365/30min` **resolves (200)** and is already used in the enquiry auto-reply email. It's **not** used as a "Book a call" CTA, because the Week 1 spec requires verified availability first (decision D13).
- **`npm run lint` is broken.** Next 16 removed `next lint`. Decide whether to add ESLint 9 flat config or drop the script (D14).
- **Package manager.** The repo uses npm with `package-lock.json` and Vercel builds with npm. Switching to Bun isn't worth the risk now (D15).
- **Analytics.** GTM `GTM-M8ZCMGDZ` and Consent Mode v2 (analytics denied by default) are present. **Whether GA4 is configured inside GTM is not verified.**

---

## 2. Week 1: implemented (branch `arqam365/week-1-website-spec`, not deployed)

| Requirement | Done | Notes |
|---|---|---|
| Hero: eyebrow, H1, supporting copy, primary "Discuss your growth goals" → `/contact`, secondary "Chat on WhatsApp" | ✅ | The full spec copy is used, including CRM (confirmed deliverable). The project count is a factual line under the CTAs |
| Intro after hero: "Make the path from enquiry to customer work better." | ✅ | New section |
| Capability summary heading: "Systems built around how your business works." | ✅ | Existing service cards reused |
| Project proof intro: "Real projects. Practical digital work." | ✅ | No metrics added |
| Founder teaser with photo | ✅ | Photo supplied by Arqam; the dark corner artefacts are cropped out |
| Closing CTA: "Have a growth or operations challenge to solve?" + WhatsApp | ✅ | |
| WhatsApp on all pages through shared components | ✅ | Footer (all pages), mobile menu, Home hero and CTA, About CTA, Contact hero, contact details and success panel. **No prefilled message** (not approved). No floating widget |
| About: H1 "Meet the founder behind Revzion", founder-led intro, photo, WhatsApp CTA | ✅ | |
| About FAQ: "Who will I work with?" replaces team size | ✅ | Founder-only wording: there's no specialist team (D16 answered) |
| Remove "small senior team" claims | ✅ | Removed from the About hero, FAQ, About metadata and the Careers "Small, senior team" item |
| Contact: consultation CTA + WhatsApp, "What would you like to improve?" prompt, persistent success panel | ✅ | The success panel is focused and announced (`role="status"`) and links to Portfolio and WhatsApp. It no longer auto-resets after 2.5 seconds |
| Metadata for Home, About and Contact (title, description, OG, Twitter) | ✅ | Exact spec drafts; titles use `absolute` so the brand isn't duplicated |
| `Person` schema has the founder photo | ✅ | |
| Analytics events | ✅ in code | `cta_click`, `whatsapp_click`, `email_click`, `phone_click`, `consultation_enquiry_start/submit/error`, `project_view`. They're pushed to `dataLayer` only. **GA4 tags in GTM still need configuring and verifying (D10)** |
| Tap targets ≥ 24 px | ✅ | Desktop nav links and the contact WhatsApp/phone links enlarged |
| Contact hero renders immediately (no hidden-until-animated LCP) | ✅ | |

**Deliberately not done in Week 1** (per the spec):
- No Saudi number or Saudi hours.
- No booking link.
- No new testimonials, logos or metrics.
- No pricing.
- No change to Estimate/Buildarc.
- No Arabic.

**Left as-is but flagged:** "We reply within one business day" and the "Mon–Fri 09:00–19:00 IST" hours were already live. The Week 1 spec says to keep response promises only if you confirm them (D17).

### Files changed
- `lib/site.ts`: `WHATSAPP_URL`, `WHATSAPP_DISPLAY` and `FOUNDER` constants.
- `components/WhatsAppLink.tsx` (new): the shared accessible WhatsApp link.
- `components/TrackClicks.tsx` (new): one delegated click listener for conversion events, with no personal data.
- `app/_components/GtmPageview.tsx`: adds `project_view`.
- `app/layout.tsx`: mounts `TrackClicks`.
- `app/page.tsx`: Home metadata.
- `app/_home/HomePage.tsx`: Week 1 homepage copy and sections.
- `app/about/page.tsx` and `app/about/layout.tsx`: founder-led copy, photo, metadata, `Person` image.
- `app/contact/page.tsx` and `app/contact/layout.tsx`: CTAs, WhatsApp, prompt, success panel, form events, metadata.
- `components/navigation.tsx` and `components/footer.tsx`: WhatsApp links, larger nav tap targets.
- `lib/faqs.ts`: About FAQ.
- `app/careers/page.tsx`: removed the "Small, senior team" wording.
- `public/brand/arqam-ahmad-siddiqui.jpg` (new).

### Test results (local production build, 1 Dec 2026)
| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ pass |
| `next build` | ✅ pass (38 routes) |
| `npm run lint` | ⚠️ script broken under Next 16 (D14) |
| Crawl of 26 pages: 200 status, one H1, description 50–165 characters, valid JSON-LD, FAQ parity, alt text, internal links, console | ✅ 0 issues |
| Responsive at 320 / 375 / 768 / 1280 px on Home, About and Contact: no horizontal scroll, no clipped text or CTAs | ✅ |
| Tap targets ≥ 24 px (header and main CTAs) | ✅ after the fix |
| Keyboard: logical tab order, visible focus on every element | ✅ |
| Events (form API stubbed, so no email sent): each fires once, correct parameters, **no PII in dataLayer** | ✅ |
| Success panel: shown, focused, `role="status"` | ✅ |
| Lighthouse mobile (local `next start`): Home 92/100/100/100, About 92/100/100/100, Contact 88/100/100/100 | ✅ accessibility, best practices and SEO all 100. Local performance runs lower than production (Home is 100 live), so **recheck on the Vercel preview** |

Screenshots are in `.context/audit/` (`w1_*`).

---

## 3. Weeks 2–4: execution plan (not started; waiting on decisions)
| Phase | Scope | Unblocked by |
|---|---|---|
| 2a | Restructure `lib/services.ts` into 3 offers + "Also"; shared `ServicePage` component; Offer A page | D3 capability sign-off |
| 2b | Offer C page; Offer B page "powered by RevEngage" (available capabilities only) | D3, D5 |
| 2c | Pricing and care plan sections (approved values only); `?offer=` on Contact | D4, D6 |
| 3a | Evidence-gated case study fields + a build check; Tier A case studies | D7 answers |
| 3b | Testimonials and logos (approved only); About founder bio; portfolio conflicts | D2, D8, D9 |
| 4a | Service schema, internal links, sitemap, OG images for offer pages; Saudi cross-link | 2a–2c, D11 |
| 4b | GA4 configuration in GTM, key events, Search Console verification and sitemap | D10 |
| 4c | First 2 articles; Lighthouse budget in CI | Content approval |

---

## 4. Decisions

### Answered (1 Dec 2026)
- **D1:** push approved, as a preview branch. The production deploy still needs approval.
- **D3:** CRM is delivered, so it's restored in the hero.
- **D5:** RevEngage is ready to use, so Offer B can be built on it in Week 2.
- **D13:** there's no booking link. The Calendly link is removed from the auto-reply emails and replaced with WhatsApp.
- **D16:** there's no specialist staff. The FAQ now uses founder-only wording, aimed at small businesses.
- **D17:** "reply within one business day" is confirmed.
- **D4 / D6:** there are no prices yet, so no pricing or care plan prices get published. Week 2 offer pages ship without prices ("quoted after discovery").

### Still open
| # | Decision or input | Blocks |
|---|---|---|
| D1 | Approve the Week 1 copy and push a **preview** of this branch (no production deploy) | Week 1 release |
| D2 | Approved founder bio (100–150 words) and any experience to list | About depth (Week 3) |
| D3 | Which capabilities are deliverable today, specifically CRM | Hero wording, Week 2 offers |
| D4 | Approve, adjust or reject the pricing ranges in the Weeks 2–4 spec, section 3 | Pricing |
| D5 | RevEngage: Revzion-owned? Production-ready? Customers or pilots? OK to sell Offer B on it? | Offer B |
| D6 | Care plan tiers, response windows and capacity cap | Care plans |
| D7 | Intake answers for EHP Academy, Primex, Beit Al Laymoun, Mazencito, Scottish Home Bargains and Evolwe | Case studies |
| D8 | Portfolio conflicts: Basateen, Beautane, Blooms & Petals, Cashmere, the Cognivia sheet row, Evolwe | Accuracy |
| D9 | Send the testimonial requests (template in spec section 7) | Social proof |
| D10 | GTM/GA4 access, or confirmation that GA4 is set up; Cloudflare DNS for Search Console | Analytics |
| D11 | Wording for TechXellent and the revzionarabia.com cross-link | Footer, About |
| D12 | A CRM integration pilot client | Full Offer B claims |
| D13 | Use the working Calendly link as "Book a 30-min call"? (Confirm availability is maintained) | Booking CTA |
| D14 | Lint: add ESLint 9 flat config (one devDependency set) or delete the script | CI hygiene |
| D15 | Bun: recommend staying on npm (Vercel and the lockfile are already npm) | — |
| D16 | Is "If a project needs specialist support, we'll explain who's involved…" accurate? | About FAQ |
| D17 | Keep "reply within one business day" and the Mon–Fri 09:00–19:00 IST hours? | Contact copy |
