# Website QA Fix Checklist

Tracks the 46 findings in `Website-Design-Audit.docx`. Findings are handled one at a time; after each fix or verification, validate, commit, and push it before continuing.

## Broken pages and functionality

- [x] F-01 — Vercel SPA route handling confirmed fixed by user; no code change.
- [x] F-02 — CTA destinations work after route fix; no code change.
- [x] F-03 — Stat values render correctly on the initial render; verified in the production bundle and build.
- [x] F-04 — Verified locally at 1440×900 in a browser: all four service cards, including Digital marketing and AI solutions, render immediately with visible content (opacity 1, visibility visible, display flex; 692×252px each). No scroll-reveal behavior was found, and the reported blank-card issue did not reproduce; no app code change. Reopen if the deployed site still shows blanks.
- [x] F-05 — Fixed and browser-verified at 1440×900: the footer `.brand-mark` had an explicit navy color overriding the white brand style, hiding its border and SVG on the navy footer. Set the mark color to inherit; border, SVG stroke, and pointer now compute to white and are clearly visible. No other logo styles changed.

## Visual design and layout

- [x] D-01 — Moved the shared white background and shadow to `.nav-shell`, removed the separate backgrounds and shadows from `.nav-primary` and `.nav-actions`, and kept the mobile shell rounded. Browser inspection at 375, 630, 1081, and 1440px confirms a continuous bar and all six links fit without horizontal overflow.
- [x] D-02 — Removed the duplicated announcement message and its extra CTA; retained the primary navigation CTA. Repositioned the header shell to the top and adjusted the reserved header height at desktop, tablet, and mobile widths.
- [x] D-03 — Added a shared page-gutter token and aligned the navigation shell, brand, and primary CTA to the hero content edges. Browser measurements at 1440, 1081, 800, and 375px confirm matching content edges and no horizontal overflow; all six desktop navigation entries remain visible. Production build passed.
- [x] D-04 — Reduced bottom spacing after the home work and industries sections from 112px to 64px on desktop and 48px on mobile; reduced the assessment-to-contact spacing on Home only. The contact heading gap fell from 226px to 148px at 1440px and from 160px to 116px at 630px. Browser checks found no horizontal overflow; production build passed.
- [x] D-05 — Preserved both stats sections and all values. In the two-column mobile/tablet stats layout, the fifth metric now spans the full row with centered content; browser checks at 630px and 375px confirm all five metrics remain visible, the separate six-card proof grid is unchanged, and no horizontal overflow. Production build passed.
- [x] D-06 — Scoped the dark fourth-step treatment to the About process, so Home step 04 now matches the other Home steps. Verified computed background and text colors on Home, About, and Web Design; About and service-process styling remain unchanged. Production build passed.
- [x] D-07 — Home contact and CTA headings are now distinct; retain the CTA before the footer.
- [ ] D-08 - Current generic project photos are now local. Still hold replacing them with client-specific portfolio imagery until approved client screenshots or URLs are provided.
- [x] D-09 — Resized and contained the decorative assessment score/orbits on compact layouts, with reserved card space to avoid covering copy. At 700, 630, 600, 375, and 320px, the score and all three orbit bounds stay inside the card, do not overlap text, and cause no horizontal overflow; 701px and 800px layouts remain contained. Production build passed.
- [ ] D-10 - The existing Pexels clip and poster are now hosted locally; the footage itself was not replaced. Hold any footage replacement until mentor approval.
- [x] D-11 — Added a shared hand-authored `LineIcon` SVG component and replaced glyph icons in Home service/industry cards, the industry directory, navigation dropdowns, breadcrumb separators, and decorative arrows. No icon package was added. Browser checks confirm all 25 directory icons render, all six navigation entries remain, the assessment quiz arrows render at 375px, and no overflow; production build passed.
- [x] D-12 — Removed the person-shaped team link because About is already a labeled text navigation item. Browser checks at 1440, 1081, 800, and 375px confirm About remains accessible, the email icon and Start now CTA remain visible, the CTA stays aligned with the page gutter, and there is no overflow. Production build passed.

## Typography

- [x] T-01 — Raised homepage and shared body copy to 16px and captions/labels below 12px to at least 12px (hero trust note, client ticker, service/proof copy, case metadata and metrics, industry tags, announcement, and footer). Button labels remain for T-02. Build passed; browser review at 375, 630, and 1440px showed no horizontal overflow.
- [x] T-02 — Raised labeled buttons and interactive controls to 14–15px, including hero/header CTAs, pricing categories and cadence, plan-card CTAs, Our Work filters, and assessment answers/back control. Build passed; browser review at 375, 630, 1081, and 1440px showed no horizontal overflow. The mobile hero CTAs wrap to separate lines at 375px to fit their larger labels.
- [x] T-03 — Reduced large heading tracking to -0.02em on the shared H1/H2 styles and the directory/detail headings that overrode them; word spacing remains normal. Browser checks on Home, the industries directory, and a real-estate industry page at 1440, 1081, 800, 630, and 375px show sensible wrapping and no horizontal overflow. Production build passed.
- [x] T-04 — Left-aligned the Home testimonial text while preserving its wording, author, and star-rating content. Browser checks at 1440, 630, and 375px confirm left-aligned line starts and no overflow; the author row remains centered. Production build passed.
- [x] T-05 — Changed “Client Revenue Generated” to sentence case (“Client revenue generated”). Browser checks at 1440px and 375px confirm all five metric labels render and no overflow; production build passed.

## Colour and contrast

- [x] C-01 — Changed only the homepage hero paragraph to `var(--light-slate)` (`#D4DDE6`) on navy (`#0A2540`), avoiding a global muted-color change. Measured contrast is 11.31:1 at 375px and 1440px; the hero remains within the viewport.
- [x] C-02 — Raised homepage trust notes to 13px light-slate text and changed their checks from navy to white. Against the hero navy, measured contrast is 11.31:1 for text and 15.54:1 for checks at 375px and 1440px; no horizontal overflow or overlap with the hero visual.
- [x] C-03 — Added `--accent-on-dark: #FF7878` and applied it only to red text on ink backgrounds (home hero/proof, dark page and industry heroes/results, dark service metrics/process step, dark process step, dark stats, and popular pricing checks). The token measures 6.07:1 against `--ink` (#0A2540), while deep `--accent` remains on light backgrounds and button fills.
- [x] C-04 - Improved contrast for the logo suffix, both navigation indicators, the shared CTA eyebrow, and contact intro. Browser computed styles confirm muted logo suffix 5.49:1 on white; ink navigation indicators 11.31:1 on active light-slate; white CTA eyebrow 5.62:1 on accent red; and text contact intro 9.32:1 on soft gray. The industries-directory CTA retains its dark-background coral override (6.07:1 on ink). Production build passed.
- [x] C-05 - Added compact navy backing to video caption text and portfolio image category labels so both remain legible over changing imagery. Browser checks at 1440px and 375px confirm the video caption fits, does not overlap the play control, the portfolio label stays inside its card, and there is no horizontal overflow. Production build passed.

## Mobile and responsive

- [x] R-01 — Raised the audited mobile links and controls to 44×44px minimum hit areas, including navigation, icon actions, text links, work filters, pricing controls, testimonial dots, FAQ triggers, footer links, assessment back, and modal close. Browser checks at 375px across Home, About, Our Work, Pricing, Contact, Assessment, Services, and Industry routes found no visible undersized targets after the fix.
- [x] R-02 — Added a Contact us link to the mobile menu, an outside-click backdrop, Escape close, scroll locking with saved-position restoration, and an animated X close state. Browser checks at 375px confirm the backdrop covers outside taps, contact is a 44px target, backdrop/Escape/contact navigation close the menu, focus returns to the toggle, and scrolling restores to the original position; nested industry items remain scrollable on a 375×568 viewport.
- [x] R-03 - Kept the mobile nav compact and hid the pinned bar while scrolling down so it does not cover section headings; it returns on scroll-up, keyboard focus, or when the menu opens. At 375px and 630px, six routes show the hero heading below the initial 58px header, no horizontal overflow, and a visible menu at viewport top. Closing the menu restores the prior scroll position. Production build passed.
- [x] R-04 - Checked all 39 public routes at 600px, 700px, and 800px (117 route/viewport combinations); document and body widths matched the viewport in every case. No layout change was needed.

## Content and credibility

- [x] K-01 — Kept the published 47 and 50 counts; clarified the 47 figure as clients/businesses in 47 states across Home, About, Our Work, Digital Marketing, and Web Development. Existing all-50 availability copy remains. Live homepage confirms both statements coexist (47 states served and availability in all 50).
- [x] K-02 — Updated Premier Realty Group to Austin, TX in the home client ticker and its James Thornton testimonial, matching the user's explicit local-project choice. The Our Work entry and second testimonial already used Austin; unrelated Dallas service references remain intact.
- [ ] K-03 — Hold claims and proof links unchanged until mentor review.
- [x] K-04 - Removed the identical "Designed to grow" filler pill and its unused styles from portfolio artwork, retaining the project category labels. Browser checks confirm Home still has 2 cards and Our Work has 6 at 1440px and 375px, with no overflow. Production build passed.

## Accessibility

- [x] A-01 - Added a keyboard-visible skip link and a focusable `main#main-content` target to every page template. Browser keyboard checks confirm Tab reaches the visible skip link first and Enter moves focus to the main region; all 39 route declarations render exactly one matching main target. Production build passed.
- [x] A-02 - Verified the existing portfolio artwork treatment: each Home and Our Work image sits inside `aria-hidden="true"`, has empty alt text, and its enclosing results button has an accessible name. Browser checks confirm all 2 Home cards and all 6 Our Work cards meet this pattern; no code change was needed.
- [x] A-03 - Fixed the pricing heading jump by changing plan titles from H3 to H2 and updating only the matching styles. Heading checks across all 39 routes confirm exactly one H1 per route and no skipped levels; pricing plan typography remains 16px with no overflow. Production build passed.
- [x] A-04 - Marked the redundant Home hero and pricing checkmarks decorative, hid the standalone testimonial quote mark, and gave star-rating groups an image role with one accessible "5 out of 5 stars" name. Service and industry plan checkmarks were already `aria-hidden`. Browser checks across Home, Our Work, Pricing, Web Design, and Real Estate confirm the attributes. Production build passed.

## SEO and metadata

- [x] S-01 — Added an SVG favicon and 180×180 PNG Apple touch icon derived from the existing browser-window brand mark; linked both in the app document. Build output and local HTTP responses confirm both assets are present.
- [x] S-02 — Added Open Graph and Twitter large-image metadata plus a locally hosted 1200×630 branded PNG using the approved palette, logo motif, and existing homepage tagline. No client-results claims or downloaded third-party media were added.
- [x] S-03 — Added `robots.txt` and a sitemap listing all 38 routable public pages; excluded the `/home` redirect and catch-all route. XML, route-set parity, build output, and local HTTP responses were checked.
- [x] S-04 — Added production-domain self-canonical URLs for every public route and synchronized `og:url` on client navigation. `/home` and trailing-slash aliases normalize to canonical routes; unknown routes receive `noindex, follow` and no canonical URL. Browser checks passed for the homepage, a service route, the industries trailing-slash alias, `/home` redirect, and an unknown route.
- [x] S-05 — Broken internal links resolved by the Vercel route fix; no code change.

## Performance

- [x] P-01 - Downloaded the exact existing six project photos as 18 responsive WebP assets, plus the existing Pexels hero poster and MP4, into `client/public`. All 20 local asset URLs return the expected image/video content types; the 8.8MB video retains `preload="none"`. Credits remain in the code; no replacement media was introduced.
- [x] P-02 - Scanned all 39 public routes at 1440px and 630px (78 route/viewport combinations) for unexplained section whitespace. No empty sections or unexpected large gaps were found; the only gap above 160px is the Industries directory grid spacing, which matches the generous spacing in the supplied official reference. Preserved all sections and CTAs; no code change was needed.

## Validation

- [x] F-03 client build passed; repeat the build after each later code finding.
- [x] Checked all 39 public routes at 375px, 630px, 1081px, and 1440px (156 route/viewport checks); each had one main target and skip link, and no horizontal overflow.
- [x] Verified skip-link keyboard flow, mobile-menu opening/closing and scroll restoration, the audited color contrast ratios, and the SEO resources/canonical behavior recorded in S-01 through S-04.
