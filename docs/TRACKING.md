# Tracking plan: revzion.in

**Code status:** every event below is pushed to `dataLayer` via `track()` (`lib/analytics.tsx`). None contains personal data. No names, emails, phone numbers or message text are ever sent.

**Not yet verified:** GA4 inside GTM (`GTM-M8ZCMGDZ`). Until the steps below are done and checked in DebugView, **don't report tracking as live** (spec §11, D10).

## Events

| Event | Fires when | Parameters | Source | GA4 key event |
|---|---|---|---|---|
| `page_view` | Every route change | `page_location` | `app/_components/GtmPageview.tsx` | — |
| `cta_click` | Any button-style link, `[data-cta]` link or WhatsApp link | `page_path`, `cta_text`, `cta_location`, `destination_type` | `components/TrackClicks.tsx` | No |
| `whatsapp_click` | Any `wa.me` link | `page_path`, `cta_location` | TrackClicks | **Yes** |
| `email_click` | Any `mailto:` link | `page_path`, `cta_location` | TrackClicks | Yes |
| `phone_click` | Any `tel:` link | `page_path`, `cta_location` | TrackClicks | Yes |
| `consultation_enquiry_start` | First input in the contact form | `page_path`, `form_id`, `offer` | `app/contact/page.tsx` | No |
| `consultation_enquiry_submit` | `/api/contact` returns success | `page_path`, `form_id`, `offer` | Contact page | **Yes** (optionally also send as `generate_lead`) |
| `consultation_enquiry_error` | Validation or server error | `page_path`, `form_id`, `error_category` | Contact page | No |
| `offer_view` | An offer page is viewed | `offer` | GtmPageview | No |
| `offer_scroll_pricing` | An offer's pricing section is ≥ 50% visible (once per view) | `offer` | `components/TrackInView.tsx` | No |
| `project_view` | A case study is viewed | `project_slug` | GtmPageview | No |
| `outbound_live_site` | Click on "Visit [project]" on a case study | `project_slug` | TrackClicks (`data-project`) | No |
| `estimate_start_click` | Buildarc estimate CTA | `source`, `destination` | Existing | Yes |

`offer` is always a fixed id (`customer-acquisition-website`, `whatsapp-crm-lead-system`, `ecommerce-growth-store`, another service id, `other` or `none`). It is never free text.

## GTM setup (needs GTM access)

**Consent:** Consent Mode v2 is already in the site, with analytics denied by default. Leave the GA4 tags on GTM's built-in consent checks (`analytics_storage`).

1. **GA4 Configuration tag** (Google tag) with the GA4 measurement ID. Trigger: All Pages.
2. **Data Layer Variables:** `page_path`, `cta_text`, `cta_location`, `destination_type`, `form_id`, `offer`, `error_category`, `project_slug`.
3. **One Custom Event trigger per event name above**, or one regex trigger: `^(cta_click|whatsapp_click|email_click|phone_click|consultation_enquiry_(start|submit|error)|offer_view|offer_scroll_pricing|project_view|outbound_live_site)$`.
4. **GA4 Event tag:**
   - Event name `{{Event}}`
   - Send the parameters above as event parameters
   - Trigger: the trigger from step 3.
5. **Register custom dimensions** in GA4 (event scope): `offer`, `cta_location`, `destination_type`, `project_slug`, `error_category`.
6. **Mark key events** in GA4: `consultation_enquiry_submit`, `whatsapp_click`, `email_click`, `phone_click`.
7. **Verify** in GTM Preview and GA4 DebugView:
   - Each event fires once per action.
   - Nothing fires before consent.
   - No personal data appears in any payload.

## Search Console (needs Cloudflare DNS access)

1. Add a **Domain property** for `revzion.in` in Google Search Console.
2. Add the TXT record it gives you in Cloudflare DNS, then verify.
3. Submit `https://www.revzion.in/sitemap.xml`.
4. Link Search Console to the GA4 property (in GA4 Admin → Product links).
5. After about 4 weeks of data, review queries for the three offer pages and adjust the article plan (spec §10.2).

## Local verification (no GA needed)

- With analytics consent set, open the site and run `window.dataLayer` in the console after each action.
