# Case study intake: Week 3 (W3-2)

**Who fills this in:** Arqam, or the client through Arqam.

**How it works:**
1. Paste the answers back into the chat or into this file.
2. Each answer goes into `lib/case-studies.ts` with an `evidence` entry: source, who approved it and the date.
3. The build fails if a story field is published without that entry.
4. Leave a question blank if the answer is unknown. That section won't appear on the site. There's never a "coming soon" placeholder.

**Already verified, so no need to answer again:**
- Name, category, region, URL and features (from the sheet).
- Screenshots.
- Website-level tech stack, where it could be verified (checked 1 Dec 2026). Backend details are never published without client approval.

---

## Questions for every project
1. **Business context:** what does the business do, and for whom? (1–2 sentences)
2. **Before:** what were they doing before? (an old site, Instagram only, phone bookings, etc.)
3. **Why Revzion:** why did they come to us?
4. **Objectives:** 2–4 goals for the project.
5. **Scope:** exactly what Revzion did (design, build, content, hosting, integrations), and what the client or other vendors did.
6. **Hard parts:** what was difficult in delivery? (e.g. Arabic RTL, booking flow, payments, migration)
7. **Numbers (optional):** any figure the client is happy to publish, such as enquiries, bookings, sales, speed or time saved. Include the **period** and the **source**.
8. **Permission:**
   - Can we quote them? (see `docs/TESTIMONIALS.md`)
   - Can we use their logo?
   - Can we name the contact person?

---

## Tier A (write first)

### 1. EHP Academy (Riyadh, KSA): ehpacademy.com
- **Known:** hospitality and protocol training; bilingual EN/AR enrolment; diplomatic protocol and butler curricula.
- **Stack:** ✅ website-level: Next.js and React (live site).
- **Scope:** ✅ owner-confirmed 1 Dec 2026: built by Revzion, codebase handed over, runs on the client's servers.
- **Specific questions:**
  - ✅ Answered from the live site: the audience is institutions (government, defence, enterprises), and enquiries come through consultation and programme forms.
  - Is there any result the client is happy to publish (for example enquiries since launch)?

### 2. Primex (KSA): primex.sa
- **Known:** women's fitness; Arabic-first bilingual; trainer consultation enquiries.
- **Stack:** ✅ Next.js, React and Tailwind CSS.
- **Specific questions:**
  - The sheet says "class schedule bookings", but no booking flow is visible on the home page. Is it live, and where?

### 3. Beit Al Laymoun (Jeddah, KSA): beit-al-laymoun.vercel.app
- **Known:** Lebanese restaurant; menu; table reservations.
- **Stack:** ❓ not verified yet.
- **Specific questions:**
  - Is the reservation flow Revzion-built?
  - Where do reservations go (email, WhatsApp, a system)?
  - Is there a custom domain?

### 4. Mazencito (KSA): mazencito.vercel.app
- **Known:** artisan pizzeria; menu; reservations; delivery-platform links.
- **Stack:** ❓ not verified yet.
- **Specific questions:**
  - Same as Beit Al Laymoun: who built the reservations, and where do they go?
  - Is there a custom domain?

### 5. Scottish Home Bargains (UK): scottishhomebargains.uk
- **Known:** household retail e-commerce; promotions; cart.
- **Stack:** ✅ website-level: Next.js and React (live site).
- **Scope:** ✅ owner-confirmed 1 Dec 2026: built by Revzion, codebase handed over, runs on the client's servers.
- **Specific questions:**
  - ✅ Owner confirmed (1 Dec 2026): everything on the live site was built by Revzion.
  - Is there any result the client is happy to publish?

### 6. Evolwe Ring: evolwering.com
- **Known:** smart health ring; product site and companion app.
- **Stack:** ✅ website-level: Next.js and React, Razorpay payments, 3D product views (Three.js).
- **Specific questions:**
  - Did Revzion build the companion app itself?
  - The sheet says "Global", but the site prices in ₹. Which region should we show?

## Tier B (after Tier A)
| Project | Stack verified | Specific question |
|---|---|---|
| Jaisalmer Taxi | ✅ | How do WhatsApp and call bookings flow to the owner? |
| Rukn Al Tatriz | ✅ | Is Stripe checkout live for customers? |
| Everyday Fitness | ✅ | Are memberships sold online or only enquired about? |
| Basateen Villa | ✅ | URL confirmed from Revzion's hosting (basateen-villa.com). Do 360° tours exist? |
| Beautane | ✅ | URL confirmed from Revzion's hosting (beautane.com). Update the sheet |
| Blooms & Petals | ✅ | ✅ Region is KSA, URL is the production deployment. Update the sheet |
| Cashmere | ✅ | ✅ Published from the live site: Kashmiri restaurant, Jeddah. Update the sheet |
