# Siddhartha Institute Website — Professional Redesign Plan

## Objective
Transform the existing site into a cohesive, premium, trustworthy educational brand: clearer hierarchy, stronger real-world imagery, tighter page rhythm, confident calls to action, and purposeful motion. Preserve the institute’s real content and working interactions while improving the visual presentation across desktop and mobile.

## Audit: current implementation

### What is already in place
- A multi-page Next.js site with Home, About, Results, Gallery, Study Corner, and Contact routes, plus shared navigation, announcement bar, footer, and login modal.
- A recognizable academic palette (Oxford navy, gold, white/cool neutrals), display-heading font token, real institute imagery, certificate data, and reusable interaction styles.
- The homepage already has a two-column hero, photo carousel, batch/course explorer, teaching-method section, director spotlight, results/gallery previews, and an admission inquiry section.
- Several pages already contain substantial page-specific content and interactions. The redesign should refine and unify them, not discard useful functionality.

### Main opportunities found
1. **Hero hierarchy and first impression:** the homepage hero currently combines a long headline, dense explanatory paragraph, three proof metrics, a photo carousel with thumbnails and captions, and a four-column trust strip. It has strong ingredients but too many competing elements. The main promise, audience, location, and next action need to register immediately.
2. **Vertical rhythm:** homepage and interior-page sections use varying large top/bottom padding values (for example `py-14` through `py-22`, as well as responsive `pt`/`pb` combinations). This can produce long stretches of whitespace and an inconsistent scroll experience. Replace arbitrary section spacing with a small, consistent rhythm scale. Do not remove all breathing room: keep compact, intentional padding so content remains legible and touch-friendly.
3. **Consistency across pages:** the routes use a similar palette and heading approach, but page headers, section transitions, card treatments, and content density need a shared system and coordinated review.
4. **Motion is not yet a site-wide system:** CSS animation primitives and a `MotionReveal` component exist, and reduced-motion handling is present, but a source search found `MotionReveal` is not currently used elsewhere. Motion should be applied consistently and sparingly rather than adding effects indiscriminately.
5. **Content emphasis and trust:** real photos, institute credentials, course distinctions, director information, contact channels, and admission pathways are differentiators. Present these with clearer editorial prioritization and avoid letting decorative cards or repeated claims dilute them.

## Design direction
- **Character:** bright, polished, warm, and scholarly; professional rather than corporate-template-like.
- **Palette:** retain the existing navy/gold identity and light neutrals; define a restrained token set and use it consistently. Avoid introducing extra accent colors.
- **Typography:** keep the current editorial display + readable sans pairing; establish shared type sizes, weights, line lengths, and responsive behavior.
- **Layout:** use consistent content widths and compact but comfortable vertical spacing. Prefer clear two-column editorial layouts and varied image compositions only where they strengthen the story.
- **Imagery:** prioritize authentic local classroom, student, award, and director assets. Use crop positions that preserve faces and meaningful context.
- **Motion:** refined fade/short-rise reveals, restrained image transitions, and responsive hover/focus states. All motion respects `prefers-reduced-motion`; no motion should delay access to content or navigation.

## Step-by-step implementation plan

### Step 1 — Establish visual baseline and content priorities
**Scope:** review all six routes at desktop and mobile sizes; inventory shared components, repeated section patterns, existing real images, and all current calls to action.

**Actions:**
- Capture current screenshots for `/`, `/about`, `/results`, `/gallery`, `/study-corner`, and `/contact` at a wide desktop viewport and a 360–390px mobile viewport.
- Record which content is essential above the fold on each route and confirm all existing links/forms/filters still matter.
- Choose a concise homepage value proposition and identify the single primary CTA (`Explore batches` or `Book a demo / admission inquiry`) with one supporting CTA.

**Completion check:** baseline and content hierarchy are agreed; no content or interaction is removed without a replacement decision.

### Step 2 — Create a compact, consistent design system
**Files:** `src/app/globals.css`, `src/app/layout.tsx`, reusable institute components as needed.

**Actions:**
- Define named tokens for page background, elevated surface, text, muted text, borders, primary navy, and gold accent; eliminate one-off colors where practical.
- Standardize type scales for display headings, section headings, body copy, labels, and helper text. Set readable line lengths and responsive wrapping.
- Establish a spacing rhythm for section padding, container gutters, stack gaps, and card padding. Replace inconsistent large `py-*` and `pt/pb` values with a deliberate compact scale on every route.
- Preserve enough inner spacing for readable content, focus rings, and touch targets; target less unused vertical whitespace, not zero spacing.
- Confirm global background, metadata, font variables, and mobile viewport behavior remain appropriate.

**Completion check:** tokens and spacing rules can be applied consistently without changing feature behavior.

### Step 3 — Rebuild the homepage hero as the flagship section
**Files:** `src/components/institute/Hero.tsx` and, if useful, a small focused hero subcomponent.

**Actions:**
- Simplify the message hierarchy: location/credential eyebrow, short specific headline, concise supporting copy, and two clear CTAs.
- Keep the most important proof points visible, but reduce redundant metrics and text density. Make claims accurate and easy to verify.
- Recompose the image area around one strong authentic photograph (or a carefully curated compact photo treatment). Keep the carousel only if it supports the story rather than competing with the headline; simplify controls and thumbnail/caption chrome if retained.
- Move detailed institute facts into a slimmer trust row immediately below or integrated into the hero, not another oversized block.
- Set a measured hero height and responsive image crop; ensure the CTA and key proposition appear early on mobile.
- Retain keyboard-accessible carousel controls, visible focus states, alt text, and reduced-motion behavior if the carousel remains.

**Completion check:** a first-time visitor can identify the institute, audience, benefit, location, and next action at a glance on desktop and mobile.

### Step 4 — Tighten shared site chrome and navigation
**Files:** `AnnouncementBar.tsx`, `Header.tsx`, `Footer.tsx`, `SiteShell.tsx`.

**Actions:**
- Refine the announcement ticker and sticky header into a compact, stable top region; prevent oversized chrome from consuming the first viewport.
- Clarify navigation grouping and the primary enquiry action. Verify desktop spacing, mobile drawer behavior, active-page indication, and all anchor destinations.
- Make footer information scannable: institute identity, address/contact, useful links, and portal actions, without repeating excessive promotional copy.
- Keep all controls keyboard reachable with appropriate labels and focus indication.

**Completion check:** shared chrome feels consistent and does not create crowding or excess vertical height at any breakpoint.

### Step 5 — Refine homepage sections in a clear conversion narrative
**Files:** `HomePageClient.tsx`, `CoursesSection.tsx`, `AdvanceMethod.tsx`, `DirectorSpotlight.tsx`, `ResultsPreview.tsx`, `GalleryPreview.tsx`, `AdmissionsSection.tsx`.

**Actions:**
- Sequence content as: promise → course options → teaching approach → educator trust → outcomes/recognition → real campus glimpse → admission enquiry.
- Normalize section headers, container width, and vertical padding. Remove repeated introductions, decorative metrics, excessive card nesting, and empty gaps.
- Make course categories and batch differences scannable; preserve Class 5 medium separation and Class 11 semester options. Keep batch-to-admission selection synchronization intact.
- Give the director feature a strong portrait/story treatment and a clear link to About.
- Show real award/gallery assets in curated, purposeful layouts; ensure preview CTAs lead to the full pages.
- Make the admission form the clear end-of-page action with concise guidance, understandable fields, validation feedback, and a useful confirmation state.

**Completion check:** section transitions feel intentional, the homepage tells one story, and all existing batch/admission interactions still work.

### Step 6 — Unify interior-page headers and page rhythm
**Files:** `AboutPageClient.tsx`, `ResultsPageClient.tsx`, `GalleryPageClient.tsx`, `StudyCornerPageClient.tsx`, `ContactPageClient.tsx`.

**Actions:**
- Apply a shared compact page-header pattern: breadcrumb, topic/location label, clear H1, short introduction, and a single relevant action or proof element.
- Standardize section padding, max-width, heading scale, card spacing, and section separators across all routes.
- Remove excessive top/bottom whitespace and repeated copy while preserving comfortable reading distance and separation between distinct content groups.
- Ensure page titles and first actionable content enter the viewport quickly, especially on mobile.

**Completion check:** all five interior pages look like one cohesive site but retain their unique purpose.

### Step 7 — Elevate each page’s signature experience
**About:** prioritize the director’s verified profile, institute story, teaching method, authentic classroom imagery, and official registration/certificates. Avoid generic filler milestones.

**Results:** foreground verifiable achievements and real award moments; improve certificate browsing/viewing hierarchy and make testimonial content clear and attributable only when verified.

**Gallery:** use an orderly, responsive image grid with strong crops, useful category filtering, accessible lightbox navigation, and an obvious video distinction. Confirm all assets load reliably.

**Study Corner:** make learning tabs, flashcards, answer reveals, and the spoken timer easy to understand and use; distinguish practice controls from static content.

**Contact:** lead with the best contact routes and campus location; make address, map, visiting details, and form easy to scan. Keep form success/validation states clear.

**Completion check:** each page has one memorable primary experience and supports its visitor’s likely next action.

### Step 8 — Apply purposeful motion and interaction polish
**Files:** `MotionReveal.tsx`, `globals.css`, and only the components that need motion.

**Actions:**
- Use the existing `MotionReveal` wrapper for selected section entrances after confirming its behavior; avoid wrapping every nested element or introducing hidden-before-load content.
- Use staggered reveals only for short groups, subtle image scale/crossfade for photography, and brief hover/focus feedback for actionable cards and buttons.
- Keep transitions fast and consistent. Avoid parallax, perpetual floating, large zooms, and motion that distracts from reading.
- Preserve `prefers-reduced-motion`; verify that reduced-motion users see all content and retain functional carousel controls.

**Completion check:** motion feels intentional, consistent, performant, and optional.

### Step 9 — Responsive, accessibility, and content-quality pass
**Scope:** all six routes and shared UI.

**Actions:**
- Review at 360px, 390px, tablet, laptop, and wide desktop; fix horizontal overflow, awkward wraps, clipped photos, and crowded nav/CTA rows.
- Check semantic heading order, form labels/errors, button names, keyboard navigation, focus visibility, dialog behavior, image alternatives, and sufficient contrast.
- Verify content does not rely on animation or hover to become visible. Keep body text comfortably readable and tap targets practical on mobile.
- Check all image and PDF paths and remove any unverified statistic, testimonial, or credential claim discovered during the audit.

**Completion check:** no layout or interaction regressions at target sizes; core tasks remain usable with keyboard and reduced motion.

### Step 10 — Browser validation and release checklist
**Scope:** whole site after implementation.

**Actions:**
- Open and visually inspect all six routes in the actual preview at desktop and mobile sizes.
- Exercise navigation, mobile menu, login modal, course tabs and batch selection, admission inquiry, contact form, results filters/viewers, gallery filters/lightbox/video playback, study activities, and footer links.
- Check console/runtime output for missing assets and hydration or accessibility-related problems. Run the repository’s lint/build checks when appropriate.
- Compare final screenshots to the baseline and confirm the result is both more compact and more readable, not merely denser.

**Completion check:** all core flows work, every route has been visually reviewed, and no high-impact responsive or content issues remain.

## Global spacing and visual guardrails
- Replace inconsistent section `pt/pb` and `py` values with a small shared scale, applied consistently across homepage and interior routes.
- Reduce oversized inter-section gaps, repeated card padding, and redundant blocks. Preserve deliberate spacing around headings, forms, and interactive controls.
- Use a consistent content container and horizontal gutters; prevent full-bleed text from feeling cramped.
- Keep card shadows, borders, radii, icon badges, and gold accents restrained. Do not add decoration unless it improves hierarchy or comprehension.
- Use genuine institute photography and preserve factual accuracy; do not invent rankings, outcomes, reviews, or credentials.

## Recommended execution order
Implement Steps 1–10 in order. Establish the design system and hero before broad page cleanup so later sections inherit the same standards. Validate the shared components and homepage first, then complete interior pages and perform a final site-wide responsive/interaction review.

## Step 1 — Baseline audit completed
**Reviewed routes:** `/`, `/about`, `/results`, `/gallery`, `/study-corner`, and `/contact` at 1280×800 desktop and 390×844 mobile, in light mode.

**Baseline screenshots** (temporary browser QA output, outside the project):
- Desktop: `/tmp/agent-browser/home-desktop.png`, `about-desktop.png`, `results-desktop.png`, `gallery-desktop.png`, `study-desktop.png`, `contact-desktop.png`.
- Mobile: `/tmp/agent-browser/home-mobile.png`, `about-mobile.png`, `results-mobile.png`, `gallery-mobile.png`, `study-mobile.png`, `contact-mobile.png`.

**Audit observations and priorities:**
1. **Homepage hero is the highest-impact redesign.** Desktop shows the headline and paragraph taking many lines alongside a dense carousel, proof metrics, and separate trust strip; mobile stacks a long paragraph, two full-width CTAs, metrics, and then the photo. Shorten and sharpen the promise, keep a clear primary action, and bring the authentic visual into the mobile first impression sooner.
2. **The overall visual foundation is already coherent.** Navy, gold, serif display headings, light surfaces, and real local photography are consistently recognizable. Prioritize composition, hierarchy, spacing, and typography details before changing the brand direction.
3. **Excess vertical space is visible in both modes.** Desktop interior headers often consume a large portion of the first viewport before their main content begins; mobile headers stack breadcrumbs, kicker, heading, paragraph, metric/resource blocks, and filters before the core content. Compact those repeated headers and section paddings, while retaining readable separation.
4. **Mobile heading and content wrapping need careful tuning.** Several page titles wrap to three lines; long intros and multiple metrics create extended first screens. Reduce copy and non-essential header stats, and check important actions/content are not pushed too far down.
5. **Shared ticker/header take significant top-of-screen space on mobile.** The announcement text is clipped mid-message at the viewport edges as it scrolls. Retain the ticker if desired but make its motion and message boundaries feel intentional and avoid obscuring the first content view.
6. **Results and Gallery pages should get visitors to the archive sooner.** Their headers and summary metrics precede the primary certificate/gallery content. Keep only high-value proof above the archive and tighten the transition to the useful content.
7. **Study Corner’s interactive tabs are discoverable but dominate the page header.** Visually connect the tab choice to the active practice module with a tighter, more compact control group.
8. **Contact page has a practical direct-contact layout.** Improve compactness and ensure the email/contact cards wrap cleanly at narrow widths; preserve direct call/WhatsApp/email actions.
9. **Verify glyphs and factual claims.** Star-rating characters appear as an empty/unsupported glyph in the captures; replace with a reliable icon or text treatment. Confirm ratings, review counts, years, registration details, and testimonials are verifiable before emphasizing them.
10. **Motion follow-up:** the existing reveal component is not currently referenced by the other source files. Decide where a small number of section reveals and image transitions add value; keep reduced-motion behavior and never hide content while waiting for an observer.

**Visitor priority and homepage narrative confirmed:** communicate the institute’s offline English coaching in Falakata first; make batch exploration and admission/demo enquiry the primary paths; then establish trust through the teaching method/director, real student and award imagery, verified credentials, and direct contact details.

**Step 1 completion check:** all six routes have desktop/mobile visual baselines and the primary redesign priorities are recorded.

## Step 2 — Design system and compact spacing completed
- Added shared `section-padding`, `section-padding-compact`, and `section-padding-hero` utilities, backed by fluid spacing tokens for a consistent responsive rhythm.
- Added a reusable `site-container` utility with a shared maximum width and responsive gutters for subsequent layout work.
- Applied the compact/regular spacing system across homepage feature sections, shared footer, and the About, Results, Gallery, Study Corner, and Contact routes.
- Kept the established white, navy, gold, and cool-neutral visual identity and preserved the existing semantic color-token system.
- Reduced loaded font families to the existing display serif and body sans; monospace labels now use the system monospace stack.
- Set the root `<html>` background token to match the site canvas and avoid exposed default canvas color.

**Step 2 completion check:** shared spacing tokens/utilities are in place and applied to the main site sections without changing the established brand direction.

## Step 3 — Homepage hero completed
- Rebuilt the homepage hero around a concise offline-English promise for Falakata, clear batch/admission actions, verified teaching proof points, and authentic institute photography.
- Tuned the responsive layout and carousel controls for desktop and mobile while preserving accessible labels and reduced-motion behavior.
- Verified the hero on desktop and mobile in the browser.

**Step 3 completion check:** the institute, audience, benefit, location, and primary actions are clear at a glance; the hero is usable at mobile and desktop sizes.

## Step 4 — Shared site chrome completed
- Replaced the continuously scrolling announcement marquee with a compact, user-controlled announcement strip. Previous/next controls keep each full message readable and expose updates to assistive technology.
- Reduced header height and simplified desktop navigation; moved the complete menu to the drawer below the desktop breakpoint, added active-page state, and kept the enquiry action prominent.
- Shortened footer introduction copy, retained institute identity, useful links, portal actions, and direct campus contacts, and added visible focus states to footer navigation.
- Confirmed the mobile drawer opens, links to the homepage course section, and closes after navigation.
- Validation: `pnpm exec tsc --noEmit`, `git diff --check`, and browser review at 1280×800 desktop and 390×844 mobile. Announcement controls and mobile navigation were exercised; the clean browser session reported no runtime errors.

**Step 4 completion check:** shared chrome is compact, readable, navigable by keyboard, and does not clip announcement messages at desktop or mobile sizes.
