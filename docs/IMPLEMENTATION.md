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
- **RevEngage** (revengage.in, shared WhatsApp inbox) wasn't mentioned on revzion.in. Since Week 2 it's the base for Offer B (D5 answered).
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

## 3. Week 2: implemented (branch `arqam365/week-2-service-offers`, not deployed)

| Task | Done | Notes |
|---|---|---|
| W2-1 `lib/services.ts`: 3 primary offers + "Also" capabilities | ✅ | One data source feeds Home, Services, offer pages, Contact, schema, sitemap and llms.txt |
| W2-2 `/services/customer-acquisition-website` | ✅ | 3 case studies (Evolwe, EHP Academy, Primex) |
| W2-3 `/services/ecommerce-growth-store` | ✅ | 3 case studies (Scottish Home Bargains, Rukn Al Tatriz, Blooms & Petals) |
| W2-4 `/services/whatsapp-crm-lead-system`, powered by RevEngage | ✅ | Only capabilities on revengage.in are stated as delivered. Third-party CRM connection and custom automations are labelled "on request". The Meta policy notice covers opt-in, the 24-hour window, approved templates, opt-outs and "no guarantee against restriction". Proof: RevEngage and Jaisalmer Taxi |
| W2-5 Pricing section | ✅ (no numbers) | "Quoted after discovery", plus what affects the quote and third-party costs. **No prices published (D4)** |
| W2-6 Care plans on Services and every offer page | ✅ (scope only) | Essential, Growth and Dedicated Technical Partnership. Shows the confirmed "reply within one business day (IST)", business hours only, no 24/7, and exclusions. **No hours or prices (D6)** |
| W2-7 Comparison table on `/services` | ✅ | Best for, You get, Typical timeline, Price ("Quoted after discovery"), After launch |
| W2-8 Contact `?offer=` pre-selects the offer | ✅ | The select now lists offers plus "Also" items. The offer title reaches the notification email (`service`). `consultation_enquiry_start/submit` carry `offer` (a fixed id, never free text) |
| W2-9 Sitemap and internal links | ✅ | 3 offer URLs added to the sitemap. Linked from Home, Services, the comparison table, "Pairs well with" cross-sell, llms.txt and Organization `hasOfferCatalog`. The 301 map isn't needed because no old URLs exist |
| Analytics `offer_view` | ✅ in code | Fires from `GtmPageview` on `/services/<offer>` |

**Also changed:**
- RevEngage was added as a product (portfolio card and case study page, with screenshots), and a "WhatsApp & lead management" service line was added.
- Services JSON-LD moved from `app/services/layout.tsx` to the page. The layout would otherwise have leaked a second FAQPage onto the offer pages.
- Services copy no longer implies a team. "Product team / elastic capacity" engagement models and claims like "C-level comms cadence" and "SLOs" were removed. The FAQ now says founder-led and that small businesses are welcome, and the "4–6 week minimum" line is gone.
- Contact select: Radix emitted `onValueChange("")` when the value was set from code. This is now guarded.

**Files:**
- `lib/services.ts`
- `lib/case-studies.ts`
- `lib/faqs.ts`
- `lib/schemas/index.ts`
- `lib/schemas/pages.ts`
- `app/services/page.tsx` (server: metadata and JSON-LD)
- `app/services/ServicesView.tsx` (was `page.tsx`)
- `app/services/[slug]/page.tsx` (new, shared offer template)
- `components/CarePlans.tsx` (new)
- `app/contact/page.tsx`
- `app/_home/HomePage.tsx`
- `app/_components/GtmPageview.tsx`
- `app/sitemap.ts`
- `app/llms.txt/route.ts`
- `app/portfolio/page.tsx`
- `public/screenshots/revengage.jpg`
- `public/screenshots/gallery/revengage-mobile-1.jpg`

### Test results (local production build, 1 Dec 2026)
| Check | Result |
|---|---|
| `tsc --noEmit` and `next build` | ✅ (42 static pages, including 3 offer pages) |
| Crawl of 30 pages: status, one H1, description length, valid JSON-LD, FAQ parity, alt text, broken links, console | ✅ 0 new issues. The About "TechXellent" mention is pre-existing (D11) |
| Offer pages: `Service` + `FAQPage` + `BreadcrumbList`, titles ≤ 60 characters | ✅ |
| Responsive at 320 / 375 / 768 / 1280 px (Home, Services, 3 offers, Contact): no overflow, no clipping, tap targets ≥ 24 px | ✅ |
| Keyboard: tab order and visible focus on offer pages | ✅ |
| Events (API stubbed): `offer_view` → `whatsapp_click` / `cta_click` → Contact pre-selected → `consultation_enquiry_start/submit` with `offer`, each once, **no PII**. An unknown `?offer=` is ignored | ✅ |
| Lighthouse mobile (local): offer pages 92/100/100/100, Services 88/100/100/100, Contact 87/100/100/100 | Accessibility, best practices and SEO are 100. A Slate-on-Mist contrast issue was fixed. **Recheck performance on the Vercel preview** |

Screenshots are in `.context/audit/` (`w2_*`).

---

## 4. Week 3: implemented (branch `arqam365/week-3-proof-and-trust`, not deployed)

Most of Week 3 needs owner or client input. Everything that didn't was built, and the rest is prepared as fill-in packs.

| Task | Status | Notes |
|---|---|---|
| W3-1 Case study data model, evidence gate and build check | ✅ | New optional fields: `context`, `objectives`, `scope`, `stack`, `deliveryChallenges`, `testimonial`, `evidence`. **The build fails** if any story field has no `evidence` entry (source, approvedBy, YYYY-MM-DD). The gate was tested: a valid record loads, a missing approval fails, a bad date fails |
| Case study template | ✅ | Order: brief (context, challenge, objectives) → delivered → scope → challenges addressed → technology → outcome → screens → testimonial → **related services** (offer pages) → related work. Empty sections are omitted, never shown as "coming soon". The CTA is "Discuss a similar project" (`/contact?offer=…`) + WhatsApp |
| Verified stacks, website-level only (owner decision 1 Dec 2026) | ✅ 8 projects | Taken from Revzion's own private repositories (dependency lists, checked 1 Dec 2026; repository names deliberately not recorded here because this repo is public): Evolwe, Primex, RevEngage, Everyday Fitness, Rukn Al Tatriz, Jaisalmer Taxi, Blooms & Petals, Beautane. Not verified for EHP Academy, Beit Al Laymoun, Mazencito, Scottish Home Bargains or Basateen Villa |
| W3-2 Tier A case study stories | ⏳ partly | Mazencito and Basateen rewritten from Revzion's repos (owner-approved): scope and delivery challenges. EHP updated from its live site, and EHP and SHB have a handover scope. Business context and outcomes still need the client's input | `docs/CASE-STUDY-INTAKE.md` has the questions for each project, pre-filled with what's already known |
| W3-3 Testimonial outreach | ⏳ Arqam to send | `docs/TESTIMONIALS.md` has the request message, the approval follow-up and a tracker for 9 clients |
| W3-4 Testimonials on the site | ⏳ blocked on W3-3 | The case study template already renders an approved `testimonial`. Offer page, Home and Contact placements come once the first quote is approved |
| W3-5 Logo strip | ⏳ needs logo permissions | Client names stay as text |
| W3-6 Portfolio conflicts | ✅ | Basateen, Beautane and Blooms URLs confirmed from Revzion's hosting. Blooms region is KSA (so no UAE client: the "UAE" client claims are removed sitewide). Cashmere published from its live site (Kashmiri restaurant, Jeddah). The sheet still needs the same corrections |
| W3-7 About | ✅ partly | Added: delivery approach, core capabilities (3 offers + Also), and products (Cognivia, RevEngage). The story now mentions WhatsApp/CRM and products. **Founder bio (D2) and TechXellent / revzionarabia.com wording (D11) are unchanged** |
| W3-8 Trust placement | ✅ partly | **Contact:** founder-accurate next steps and "Recent clients" (count, countries, 3 featured case studies linked). **Case studies:** related services + offer CTA. **Home:** featured case studies already cover KSA, UK and global. Testimonial slots wait for W3-3 |

**Accuracy fixes (spec §8: no team or capacity claims):**
- Contact said "a senior member of the team", "team structure" and "APAC / regional partners". It now says the founder, and lists real clients.
- Home "senior engineering oversight" now reads "led by the founder".
- `/process` and its HowTo schema no longer promise "SLOs/SLA". They now point to a care plan.
- Process FAQ: "monthly retainer" now reads "care plans".
- Careers link "Meet the team" now reads "Meet the founder", and the About OG title changed to match.
- Org description, meta description and footer tagline now include WhatsApp and CRM systems.
- **Bug (from Week 2):** RevEngage's `SoftwareApplication` schema said `EducationalApplication`. It's now `BusinessApplication`, set per product via `appCategory`.

**Files:**
- `lib/case-studies.ts`
- `app/portfolio/[id]/page.tsx`
- `app/about/page.tsx`
- `app/contact/page.tsx`
- `app/_home/HomePage.tsx`
- `app/process/page.tsx`
- `app/process/layout.tsx`
- `lib/faqs.ts`
- `app/careers/page.tsx`
- `app/api/og/route.tsx`
- `lib/site.ts`
- `components/footer.tsx`
- `docs/CASE-STUDY-INTAKE.md` (new)
- `docs/TESTIMONIALS.md` (new)

### Test results (local production build, 1 Dec 2026)
| Check | Result |
|---|---|
| `tsc` and `next build` | ✅ |
| Evidence gate: valid / missing approval / bad date | ✅ loads / fails / fails |
| Crawl of 30 pages | ✅ 0 new issues (the About TechXellent mention is pre-existing, D11) |
| No horizontal overflow at 375 / 1280 px on case studies, About and Contact | ✅ |
| Week 2 offer flow regression: prefill, events, no PII | ✅ |
| Lighthouse mobile (local) | About 92/100/100/100 · Evolwe 91/100/100/100 · EHP 91/100/100/100 · Contact 87/100/100/100 |

---

## 5. Week 4: implemented (branch `arqam365/week-4-seo-analytics-conversion`, not deployed)

| Task | Status | Notes |
|---|---|---|
| W4-S1 Titles and descriptions | ✅ | Every page: title ≤ 60 characters, description 50–160, no duplicates (crawl of 31 pages). Home title shortened. Case study titles drop detail until they fit |
| W4-S2 `Service` + FAQPage schema per offer | ✅ (Week 2) | No `offers` until prices are approved |
| W4-S3 Internal links | ✅ | Footer gets an **Offers** column, so every page links to all 3 offers (31 inbound pages each). Home → offers (9 links), offers ↔ case studies, case study → related services |
| W4-S4 Sitemap | ✅ (Week 2) | Offer pages included. `lastModified` skipped: the data has no reliable dates |
| W4-S5 Images | ✅ | `next/image` everywhere, now serving AVIF first (then WebP). Source JPGs up to 320 KB are resized at request time |
| W4-S6 OG images per offer | ✅ | `/api/og?page=<offer>` uses the offer headline. The stale default ("Platforms engineered to last.") and Services OG text are updated |
| W4-S7 Lighthouse budget in CI | ✅ | `.github/workflows/lighthouse.yml` + `lighthouserc.json`: Home, Contact, 1 offer, 1 case study, 3 runs each. **Errors** on accessibility < 100, SEO < 100, best practices < 90, CLS > 0.1. **Warns** on performance < 90 until production numbers are confirmed (local Contact is 87). No public report upload |
| W4-S8 Blog | ✅ | Kept out of search until it has ≥ 3 articles |
| W4-C6 Saudi cross-link | ✅ (proposed wording) | Footer: "© REVZION GLOBAL TECHNOLOGIES LLP. Based in Saudi Arabia? Visit revzionarabia.com". **D11: confirm the wording.** No hreflang and no `sameAs` change |
| §11 events | ✅ in code | Added `offer_scroll_pricing` (pricing ≥ 50% visible, once) and `outbound_live_site` ("Visit [project]"). Full list and GTM/GA4/Search Console steps in `docs/TRACKING.md`. **GA4 still not configured (D10)** |
| §12 Offer CTAs | ✅ | Top, after proof ("Discuss a project like these"), after pricing ("Get your fixed quote") and bottom, all with `?offer=` |
| §12 Thank-you panel | ✅ | Says "within one business day" and links 2 case studies, the portfolio and WhatsApp |
| §12 Confirmation email | ✅ | Names the offer (only if it matches a known service) and lists what happens next. **No visitor-supplied text is echoed**: the greeting no longer includes the typed name, so the form can't be used to send spam through Revzion's mailbox. Tested |
| §14 Lint (D14) | ✅ | The broken `next lint` script is removed. `tsc` + build + Lighthouse CI are the checks |
| §10.2 First 2 articles | ✅ drafted | `docs/articles/`: "WhatsApp Business App vs Platform" (facts checked against Meta docs on 1 Dec 2026, no rate figures) and "What a business website needs to generate enquiries". **Not published.** They need review, and the author bio is deferred |
| Navigation dropdown, mobile sticky bar | ⏭ skipped (P2) | Offers are already one click from every page via the footer, Home and Services. The sticky bar risks covering content and the cookie banner |

### Test results (local production build, 1 Dec 2026)
| Check | Result |
|---|---|
| `tsc` and `next build` | ✅ |
| Crawl of 31 pages: status, one H1, title ≤ 60, description 50–160, no duplicates, JSON-LD, FAQ parity, alt text, links, console | ✅ 0 issues |
| New events fire once, no PII | ✅ `offer_view`, `offer_scroll_pricing`, `project_view`, `outbound_live_site` |
| Footer at 320 px: no overflow | ✅ |
| OG image per offer | ✅ 200, image/png |
| Auto-reply email: offer named, next steps, no echo of name or message (assert test) | ✅ |
| Lighthouse mobile (local) | Home 92 · Contact 87 · Offer A 92 · Evolwe 91. All 100/100/100 on the other categories, CLS 0 |

---

## 6. Remaining (all blocked on owner input or access)
| Item | Needs |
|---|---|
| Testimonials on case studies, offers, Home, Contact | D9 (deferred by owner) |
| Founder bio (About, article author) | D2 (deferred by owner) |
| Prices, care plan hours and response tiers | D4, D6 |
| GA4 in GTM, key events, Search Console | D10 (see `docs/TRACKING.md`) |
| Saudi cross-link wording, TechXellent wording | D11 |
| Publish the 2 articles; unhide the blog at ≥ 3 | Article review + author bio |
| Client outcomes / business context for remaining case studies | Client input |

---

## 7. Decisions

### Answered (1 Dec 2026)
- **D1:** push approved, as a preview branch. The production deploy still needs approval.
- **D3:** CRM is delivered, so it's restored in the hero.
- **D5:** RevEngage is ready to use. Offer B is built on it in Week 2.
- **D13:** there's no booking link. The Calendly link is removed from the auto-reply emails and replaced with WhatsApp.
- **D16:** there's no specialist staff. The FAQ now uses founder-only wording, aimed at small businesses.
- **D17:** "reply within one business day" is confirmed.
- **D14:** the broken `next lint` script is removed (Week 4). Checks are `tsc`, the build and Lighthouse CI.
- **D2 / D9:** the founder bio and testimonials are deferred by the owner (1 Dec 2026).
- **D4 / D6:** there are no prices yet, so no pricing or care plan prices get published. Week 2 offer pages ship without prices ("quoted after discovery").

### Still open
| # | Decision or input | Blocks |
|---|---|---|
| D2 | Approved founder bio (100–150 words) and any experience to list | About depth (Week 3) |
| D4 | Approve, adjust or reject the pricing ranges in the Weeks 2–4 spec, section 3 | Pricing |
| D6 | Care plan tiers, response windows and capacity cap | Care plans |
| D7 | Intake answers for EHP Academy, Primex, Beit Al Laymoun, Mazencito, Scottish Home Bargains and Evolwe | Case studies |
| D9 | Send the testimonial requests (template in spec section 7) | Social proof |
| D10 | GTM/GA4 access, or confirmation that GA4 is set up; Cloudflare DNS for Search Console | Analytics |
| D11 | Wording for TechXellent and the revzionarabia.com cross-link | Footer, About |
| D12 | A CRM integration pilot client | Full Offer B claims |
| D15 | Bun: recommend staying on npm (Vercel and the lockfile are already npm) | — |
