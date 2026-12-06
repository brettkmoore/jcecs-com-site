# CAN-WE-BUILD-TURN: "Can We Build" free buildability analysis (landing page + qualifier + retargeting hooks)

Branch: `preview/can-we-build` (already created from main a5ab37a). Push to this branch only.
Do NOT merge to main. Do NOT deploy production. Do NOT touch DNS, jcecs.com or any Stripe/ad accounts.

## Standing rules (apply to every file you touch)
- No emojis anywhere on the site.
- No review or status badges or labels ("DRAFT FOR REVIEW", "needs review", "beta", "preview" etc.) on any page.
- No Brett phone number. JC's own number (425) 643-7986 is fine (already in the site).
- Keep the site noindex exactly as it is (vercel.json X-Robots-Tag, root meta robots, public/robots.txt Disallow). The new pages inherit this. Do not add them to any sitemap.
- Build in JC's existing style: tokens and fonts in `src/styles.css` (--color-ink, --color-paper, --color-cream, --color-brass, --color-brass-deep, --color-line; Cormorant Garamond display + Outfit sans), existing `.btn`, `.btn-ghost`, `.eyebrow`, `.section`, `.contact` form styles, `PageBanner`, `SiteFrame`. Reuse before inventing. No new UI library. Copy tone: short, calm, declarative, luxury-builder voice, no hype, no exclamation marks.
- Accessible, works from 375px to 1440px+ (desktop content centered, uses wide screens well). Touch targets at least 44px. Visible focus rings. Respect prefers-reduced-motion.
- Never print or commit secrets. Do not commit package-lock changes unless the build needs them.
- Do not hand-wave: run `npm run typecheck` and `npm run build`; both must pass.

## What we are building and why
Brett saw Druther Homes (Southern Pines, NC; druther.homes) pair a free, no-email-first address tool with mailers to land owners ("I want to build your custom home on your land"), and wants the same for JC Enterprises. JC will mail land owners and homeowners in Seattle and the Eastside; the mailer points to ONE page that leads with the offer: **a free buildability analysis**.

Reference (what Druther does, for tone and flow only; do not copy their text or imagery):
1. Landing page /landowner-collection/ leads with "See a Druther home on your land. Start with your address. Free, and no email needed to try it." Under it: "Prefer a written answer? Request your free Land Study."
2. The tool runs first, with no email gate. The email is asked only at the end, "if you want the report sent to you."
3. A separate short form ("Tell us about your land") collects name, email, phone, property address, county, lot size, timeline, notes. Marketing/UTM/gclid values are captured in hidden fields.
4. Their copy frames the offer as "Answers first, at no cost", lists exactly what the study covers (buildable footprint, utilities, access and site work, county and permitting flags, orientation, what to watch), and states "no cost and no obligation".
Their tool is a third-party widget (Canibuild). JC's version is our own, built into this site.

## Route, names, links
- New route: `/can-we-build` (file `src/routes/can-we-build.tsx`). Title: "Free Buildability Analysis – JC Enterprises". Use `pageMeta(...)` from `src/lib/site.ts`.
- New route: `/privacy` (file `src/routes/privacy.tsx`), plain-language privacy and cookie notice (see section F).
- Link the page from: (1) top nav, new item "Can We Build?" placed before "Contact" (update the `item()` href union and the mobile menu in `src/components/site-frame.tsx`); (2) homepage: add a "Free buildability analysis" button in the hero `stage-actions` (keep "View the work" and "Start a conversation"; if three buttons crowd 375px, stack them) and one short band above the existing consult section with a headline, two lines of copy and a button; (3) a short callout with a button at the bottom of `/luxury-custom-builds` and `/remodeling-and-renovations`; (4) footer "Pages" list; (5) footer small links: "Privacy" and "Cookie settings".
- Page must work as the destination of a mailer: someone who types the short URL or scans a QR lands on the hero with the offer in the first screen, no navigation required to understand it.

## A. Page layout (`/can-we-build`)
1. Hero (use `PageBanner` or a hero that matches the site; use an existing photo from `media()`; pick a custom-home exterior from `pageBanners` such as `custom` or `gallery`).
   - Eyebrow: "Bellevue · Eastside · Seattle"
   - H1: "Find out what you can build on your lot." (alt acceptable if shorter)
   - Sub: "Start with a free buildability analysis. Tell us about your property and project, see what typically decides what can be built there, and have the report sent to you if you want it."
   - Offer line near the button: "Free. No email needed to try it. No obligation."
   - Primary button "Start the free analysis" (anchors to the tool, focuses the first question). Secondary text link: "Prefer to talk? Call (425) 643-7986."
2. "What the analysis covers" (list, 6 items, plain bullets with brass accent, no icons that look like emojis):
   - Setbacks, lot coverage and height: the rules that shape the footprint
   - Critical areas: slopes, wetlands, streams, shoreline
   - Utilities: sewer or septic, water, power
   - Access: driveway, easements, shared roads
   - Permitting path and likely lead times
   - What could change the budget
   Under it one honest sentence: "This is a checklist built from your answers, not a survey or a zoning determination. Carl and Cindy confirm the specifics for your lot."
3. The tool (the wizard, section B), in a card on `--color-paper`.
4. "How it works" 3 steps: "Tell us about the property." / "See the factors that apply." / "Get the report by email, if you want it, and we confirm the specifics with you."
5. Short credibility strip reusing existing site facts only (since 1984, license number from `LICENSE`, Bellevue address). Do not invent numbers or testimonials.
6. FAQ (details/summary, accessible), 5 to 6 questions, honest answers: Is it really free? (the on-screen analysis is free with no email; JC's follow-up on your lot is no cost and no obligation, see open decision 1); Do I need to own the land? (no; say what they can enter); Is this a zoning determination? (no); What do you do with my information? (link /privacy); Do you build outside Seattle and the Eastside? (say JC works Bellevue, Hunts Point, Medina, Kirkland, Snoqualmie Valley and Seattle per the site's schema areaServed; others, ask); How long until I hear from you? (use the constant `FOLLOW_UP_PROMISE` described below; default text "Carl or Cindy will follow up during office hours, Monday to Friday, 7am to 4pm." with NO specific time promise).
7. Final CTA band repeating the offer and the button.

## B. The qualifier (wizard) UX
Client component `src/components/can-we-build/wizard.tsx`. One question group per step. 4 steps, then the result. No email or phone asked before the result.
- Progress: text "Step 2 of 4" plus a visual bar with `role="progressbar"` aria-valuenow/min/max and aria-label. Back and Next buttons; Back keeps answers. Answers held in React state (also mirror to sessionStorage so a refresh does not lose them; clear on submit).
- On step change move focus to the step heading (tabIndex -1) and announce via an `aria-live="polite"` region. Radio groups use `<fieldset><legend>`; checkboxes the same. Errors inline with `aria-describedby`, not alerts.
- Large tappable option cards (min 44px height, full-width on mobile, 2 columns from 640px).
- Enter key advances only when the step is valid.
Steps and fields (labels exact; keep option lists in ONE editable file `src/data/can-we-build.ts` so Brett can change bands without touching the UI):
1. "What are you planning?" (required, radio)
   - New custom home on land I own
   - Tear down and rebuild
   - Major remodel or renovation
   - Addition
   - Deck or outdoor living
   - Outdoor kitchen
   - Not sure yet
2. "Where is the property?" (required: area; optional: address)
   - Area (select): Bellevue, Medina, Hunts Point, Clyde Hill, Yarrow Point, Kirkland, Mercer Island, Redmond, Sammamish, Issaquah, Snoqualmie Valley (Snoqualmie, North Bend, Fall City, Carnation, Duvall), Seattle, Unincorporated King County, Elsewhere in King County, Outside King County.
   - Optional text: "Street address or parcel number (optional)". Helper: "Helps us prepare. We do not look up your parcel automatically on this page."
   - If "Outside King County" is chosen, still allow the flow but show a soft note: "We mainly build on the Eastside and in Seattle. We will tell you honestly if your property is outside our range."
3. "Tell us about the property" 
   - "Where do you stand with the property?" (radio): I own the lot (vacant) / I own the home and plan to keep it / I own the home and may tear it down / I am buying and want to check first / Not decided
   - "Does any of this apply? Check all that you know of." (checkboxes, plus an exclusive "I do not know yet"): Waterfront or near a shoreline; Steep slope or hillside; Heavily wooded or large trees; Stream, wetland or low wet ground nearby; No sewer (septic) or no city water (well); Homeowners association or recorded covenants; Existing home or structure to remove; Shared driveway, easement or tight access.
   - Optional "Approximate lot size" text (e.g. "0.3 acre or 12,000 sq ft").
4. "Budget and timing"
   - "Rough budget for the project" (radio; bands live in the data file; suggested starting set, Brett to confirm): Under $250K; $250K to $500K; $500K to $1M; $1M to $2M; $2M and up; Not sure yet. Helper: "Ranges only. This helps us suggest a realistic path. It is not a quote."
   - "When would you like to start?" (radio): Within 3 months; 3 to 6 months; 6 to 12 months; More than a year; Just exploring
   - Button text on this step: "Show my analysis".
Anti-abuse: no email asked here, so nothing is sent at this point. Fire the analytics events in section G.

## C. The result screen (the honest, useful part)
Pure function `buildAnalysis(answers)` in `src/components/can-we-build/analysis.ts` (unit-testable, no network, no randomness) returns structured sections; `result.tsx` renders them. Rules:
- NO fabricated parcel data. NO made-up setback numbers, zoning codes, lot coverage percentages, fees or timelines. Do not display anything that implies we looked up their parcel. Use words like "typically", "often", "commonly".
- Sections, all derived from the answers:
  1. Heading: "Your buildability analysis" with a one-line summary echoing their inputs (project type, area, property status).
  2. "Who sets the rules for your property": by area. For named cities: "The City of [X] sets zoning, setbacks and permit rules for your property." For Unincorporated King County: "King County sets zoning and permit rules for unincorporated properties." For Seattle: "The City of Seattle." For Snoqualmie Valley: "The city (Snoqualmie, North Bend, Duvall, Carnation) or King County, depending on the exact address." For Outside King County: "Your local city or county." Add: "Rules differ by zone and by lot. We confirm the exact ones for your lot."
  3. "What usually decides what can be built" (always shown, 5 to 6 short items): setbacks from each property line; lot coverage and impervious surface limits; building height and stories; critical areas (steep slopes, wetlands, streams) and their buffers; utilities (sewer or septic, water, power) and access; permit path and review time.
  4. "Factors to check for your property" (one card per selected feature; text below is the approved copy, do not add specifics):
     - Waterfront or near a shoreline: "Shoreline rules often add extra setbacks, height limits and review. Docks and bulkheads usually need separate approvals."
     - Steep slope or hillside: "Steep slopes are often mapped as geologic hazard areas. A geotechnical report and engineered foundation or drainage are common, and they can change the footprint and the budget."
     - Heavily wooded or large trees: "Many cities limit removal of larger trees and may require replacement or a tree plan."
     - Stream, wetland or low wet ground nearby: "Wetlands and streams usually carry protected buffers. A critical area study is often required before design is final."
     - No sewer or no city water: "Septic and wells need soil testing and health department approval, and the lot has to be able to hold the system. This can decide whether a design fits."
     - HOA or covenants: "Recorded covenants can limit height, materials, fences and where a home sits. Send us your covenants early."
     - Existing home or structure to remove: "Demolition needs its own permit, utility disconnects and site-safety steps. Older homes may need hazardous-material testing first."
     - Shared driveway, easement or tight access: "Easements can restrict where building can happen. Tight access affects equipment, delivery and cost."
     - "I do not know yet" selected or nothing selected: "That is normal. Most of these show up in the title report, a survey and the county's public maps. We will help you find out."
  5. "Things that commonly affect budget and timeline for this kind of project": 3 bullets chosen by project type (new home/teardown: site work and utilities, design and permit review, soil and slope; remodel/addition: existing structure condition, permit scope, structural or utility upgrades; deck/outdoor/outdoor kitchen: footings and structure, utilities and gas, setbacks and permit scope). Include the chosen budget band and timeline sentence ONLY as echo, never as a verdict ("You told us your budget is roughly [band] and you hope to start [timing]. We will say plainly if that does not look realistic for your project.").
  6. "What JC confirms for you": a checklist: exact zoning and setbacks for your parcel, buildable area after critical-area buffers, utilities and access, permit path, a realistic budget range.
  7. Plain disclaimer block (small but readable): "This is a general checklist built from the answers you gave. It is not a survey, a zoning determination or a permit review. Rules change and vary by lot. JC confirms the specifics with you before anything is promised."
- Under the result: the email-report form (section D) with the heading "Want this emailed to you?" and a secondary line "You can also call (425) 643-7986."
- Buttons: "Change my answers" (returns to step 1 with answers kept) and "Start over".
- The result must be usable without submitting anything. Do not hide or blur any of it behind the form.

## D. Email-the-report form (the only place contact info is asked)
- Fields: Name (required), Email (required), Phone (optional), consent line (below). Plus a hidden honeypot field and a hidden "rendered at" timestamp.
- Heading "Email me my analysis". Helper: "Optional. We use your details to send the report and so Carl or Cindy can follow up about your project."
- Privacy note directly under the button: "We use your information to send this report and to respond about your project. We do not sell it. Details in our <Privacy notice>." (link to /privacy). Do not add a pre-checked marketing opt-in. No newsletter signup.
- Submit goes through the SAME lead capture (section E). On success show: "Thank you. Your analysis is on its way to [email]. Carl or Cindy will follow up during office hours." (use the `FOLLOW_UP_PROMISE` constant). Keep the on-screen result visible below the thank-you.
- On `unconfigured` or `failed`, reuse the existing wording and phone fallback pattern from `InquiryForm` (no "sent" claim).

## E. Wiring to the existing lead capture (do not create a second pipeline)
Existing path (verified): `src/components/inquiry-form.tsx` calls the server function `sendInquiry` in `src/lib/inquiry.ts` (TanStack Start `createServerFn`). It validates name and email only, then POSTs to the Resend API using env vars `RESEND_API_KEY`, `INQUIRY_TO`, `INQUIRY_FROM`. If any is missing it returns `{ ok:false, reason:"unconfigured" }` and the form shows a "call us" message. There is no spam protection today.
Do this:
1. In `src/lib/inquiry.ts` extend, do not fork: add an OPTIONAL `details` field to `InquiryInput` (an array of `{ label: string; value: string }`, max 40 items, each label max 60 chars and value max 500 chars), plus optional `website` (honeypot) and `renderedAt` (ms timestamp). Existing callers must keep working unchanged.
2. Server side: if `website` (honeypot) is non-empty, return `{ ok: true }` without sending. If `renderedAt` is present and less than 2 seconds before now, treat as a bot the same way. Cap name/email at 200 chars, phone 40, message 4000, subject 200. Strip newlines from header-like fields (name, subject, email) to prevent header injection. Keep the email regex check.
3. Put the answers in the email body under a "Can We Build answers" heading (one `Label: value` line each), including: project type, area, address or parcel (if given), property status, features checked, lot size, budget band, timeline, and attribution (see 4). Subject: `Can We Build: [project type] in [area]` (fall back to the existing subject pattern). `source` = `can-we-build`.
4. Attribution: read `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid` and a mailer code `m` from the landing URL at first load, keep them in sessionStorage, and add them to `details` as "Campaign: ..." style lines. This is how Brett will tell mailer responses apart.
5. Send the visitor their report: after the lead email to `INQUIRY_TO` succeeds, make a SECOND best-effort Resend call to the visitor's email (same `RESEND_API_KEY` and `INQUIRY_FROM`, `reply_to` = `INQUIRY_TO`) with a plain-text version of the same analysis (generate it from the same `buildAnalysis` output so the on-screen and emailed text match, including the disclaimer). A failure of this second call must NOT fail the lead and must not be reported to the visitor as a failure of the lead. Do not add any marketing content to it.
6. Do not log lead contents or env values. Do not print secrets in any output.
7. Add node tests (the repo uses `node --test`; follow the existing `scripts/*.test.mjs` or `src/lib/**/*.test.ts` pattern and add the new test file to the `test` script if needed) for: `buildAnalysis` (no numeric setbacks appear; each feature produces its card; area to authority mapping), and the server validation (honeypot, caps, newline stripping). `npm test` must pass.

## F. Consent banner and privacy notice
- `src/components/consent-banner.tsx`, mounted in `src/routes/__root.tsx`. Plain, small bar fixed to the bottom, `role="region"` `aria-label="Cookie notice"`, two equal-weight buttons "Accept" and "Decline", link to /privacy. No dark patterns, no emojis. It must not cover the wizard's Next button on 375px (add bottom padding to the page while the banner is visible, or make the banner compact).
- Choice stored in localStorage key `jc-consent-v1` with value `granted` or `denied` and a timestamp. If `navigator.globalPrivacyControl === true` treat as `denied` by default (no banner needed in that case; the footer "Cookie settings" link still lets the person change it).
- Footer "Cookie settings" button reopens the banner and lets the person change the choice at any time.
- No tracking script of any kind loads until consent is `granted` AND the matching ID env var is set. Decline means nothing loads and no tracking cookies are set. Site works fully either way.
- `/privacy`: short plain-language page (about 300 to 400 words): who we are (JC Enterprises, Bellevue address, phone, jcestimates@jcecs.com as shown in the site schema); what we collect (what the visitor types into forms; basic usage data and ad measurement only if they accept cookies); why (send the report, respond about the project, measure and improve advertising); who processes it (the email delivery service; Google and Meta analytics/advertising tools only if the visitor accepts); we do not sell it; how to ask for access or deletion (call or email); how to change the cookie choice (Cookie settings link). End with "Last updated: [date of the commit]". Mark nothing as draft on the page. (Brett will have Carl and Cindy read it; see open decisions.)

## G. Retargeting hooks (load only when IDs are set AND consent is granted)
Framework note: this is TanStack Start on Vite, NOT Next.js. Use `VITE_`-prefixed vars (they are inlined at build time; the build in Vercel must have them present for the target environment). Do NOT use `NEXT_PUBLIC_`.
Env var names (all optional; each tool is skipped when its ID is missing):
- `VITE_GA4_ID` (GA4 Measurement ID, looks like `G-XXXXXXXXXX`)
- `VITE_GOOGLE_ADS_ID` (Google Ads conversion ID, looks like `AW-XXXXXXXXXX`; also used for remarketing)
- `VITE_GOOGLE_ADS_LEAD_LABEL` (the conversion label for the lead conversion action, looks like `AbC-D_efG-h12`)
- `VITE_META_PIXEL_ID` (numeric Meta Pixel / dataset ID)
Implement `src/lib/analytics.ts` (client only; guard with `typeof window`):
- `loadTags()` called by the consent layer after `granted`: injects gtag.js once (using GA4 id, or the Ads id if there is no GA4 id) and runs `gtag('js', new Date())`, `gtag('config', GA4_ID)` and `gtag('config', ADS_ID)` for the IDs that exist; injects the Meta Pixel base code once and runs `fbq('init', PIXEL_ID)` and `fbq('track','PageView')`. Do not enable Google Signals or ad personalization options beyond defaults. Send no PII (no names, emails, phones, addresses) in any event.
- `track(name, params)` helper that no-ops when consent is not granted or the tool is not loaded.
- SPA route changes: call a `trackPageView(path)` on router navigation (TanStack Router `useRouterState` effect) for GA4 (`page_view` with `page_path`) and Meta (`PageView`) after the first load; avoid double-counting the first page view.
Events (names exact):
- On `/can-we-build` view: GA4 event `can_we_build_view`; Meta custom event `CanWeBuildView` (`fbq('trackCustom', ...)`); fire once per page load. This is the signal for a retargeting audience.
- Step started (first answer chosen): GA4 `can_we_build_start`; Meta custom `CanWeBuildStart`.
- Analysis shown: GA4 `can_we_build_analysis` with non-PII params `project_type`, `area`, `budget_band`, `timeline`; Meta custom `CanWeBuildAnalysis` (same params).
- Email-report form submit success ONLY (not on click, not on failure): GA4 `generate_lead` (value-less, params `lead_source: "can_we_build"`) and, if `VITE_GOOGLE_ADS_ID` and `VITE_GOOGLE_ADS_LEAD_LABEL` are set, `gtag('event','conversion',{ send_to: ADS_ID + '/' + LEAD_LABEL })`; Meta standard `Lead` event. Do not send the visitor's details.
- Do not fire the lead events for the honeypot or unconfigured/failed results.
- Do not create or configure any ad accounts, audiences or conversion actions in this turn. No server-side conversion API in this turn.
Document in the final reply exactly which IDs must be supplied (the four env var names above and what each looks like) and that they must be added in Vercel for the Preview target first.

## H. Parcel and zoning data (do NOT build; keep an honest TODO)
Do not add any live parcel or zoning lookup. In your final reply list these as options for Brett only (do not integrate): King County GIS public parcel service (ArcGIS REST, e.g. `gismaps.kingcounty.gov/ArcGIS/rest/services/Property/KingCo_Parcels/MapServer/0` and the parcel-address FeatureServer in the King County GIS Data Catalog) which could return PIN, parcel area and a primary address; zoning and critical-area layers differ per city (Bellevue, Kirkland, Seattle and others publish their own), so a true zoning and setback answer would need a per-jurisdiction integration. Mention that the on-screen result is a general checklist for exactly this reason.

## I. Tunable constants (put at the top of `src/data/can-we-build.ts`)
- `FOLLOW_UP_PROMISE` (string, default "Carl or Cindy will follow up during office hours, Monday to Friday, 7am to 4pm.")
- `BUDGET_BANDS`, `TIMELINES`, `AREAS`, `PROJECT_TYPES`, `FEATURES`.
- `OFFER_NAME` = "free buildability analysis".

## J. Verification you must do before replying
1. `npm run typecheck`, `npm test` and `npm run build` pass.
2. Run the built site and check `/can-we-build`, `/privacy`, `/`, `/contact-us` at 375, 768, 1024 and 1440px. No horizontal scroll. The hero offer is visible without scrolling on a 375x700 viewport. Keyboard-only run through all 4 steps and the form works; focus moves to each new step heading; progress bar has correct ARIA.
3. Result shows with NO email entered. Walk the matrix: each project type, with every feature checked, with none checked. No numeric setbacks, zone codes or fabricated parcel facts anywhere.
4. Consent: with no IDs set, nothing loads and no tags appear in the page source. With test IDs set locally (use obviously fake values like `G-TEST000000`, `AW-000000000`, `123456789012345`), nothing loads before Accept, tags load after Accept, nothing loads after Decline, and GPC defaults to denied. Confirm events fire only where listed (check via the browser console or network, without sending real data).
5. Lead form: with env vars unset the "call us" fallback shows (not "sent"). Test honeypot and the 2-second rule server-side. Existing contact form and homepage form still work.
6. Noindex still present on the preview (header, meta, robots.txt). No emoji, no review badge, no Brett phone number anywhere (`rg` for each).
7. Lighthouse mobile for `/can-we-build`: report perf/a11y/best-practices/SEO (SEO may be low because of noindex; that is expected).

## K. Git and delivery
- Work on `preview/can-we-build`. Commit in this one commit: all the code AND the deletion of `handoff/` (delete the whole `handoff/` folder in the same commit).
- Use `git -c user.name="GWD Primary" -c user.email="brett@brettkmoore.com" commit ...` if you commit from a shell; otherwise use the Build chat's own identity.
- Push to `origin preview/can-we-build` only. Do not merge. Do not push main.
- Reply with: the commit sha, the Vercel preview URL (expect `https://jcecs-com-git-preview-can-we-build-best-known-brand.vercel.app`), the list of files changed, the checks above with results, anything you could not do, and the exact env var names still needed.
