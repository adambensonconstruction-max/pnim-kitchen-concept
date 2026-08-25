# Hebrew Kitchen Transformation Brand & Website Implementation Plan

> **For Hermes:** Use `subagent-driven-development` task-by-task with specification review first and quality review second.

**Goal:** Create and deploy an original, high-conversion Hebrew RTL concept website for a new Israeli kitchen-transformation brand, designed to become production-ready as real projects, reviews, suppliers, and legal terms are acquired.

**Architecture:** Next.js App Router with a server-rendered Hebrew RTL marketing site and isolated client components for interactive before/after demos, solution selector, material explorer, and multi-step qualification form. All currently non-real proof is visually high-quality but explicitly marked as conceptual/sample content; real content later replaces seeded data without structural redesign.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, CSS motion, Vercel preview/production deployment.

---

## Pre-flight gates

- Competitive claims, pricing, supplier names, testimonials, client photos, certifications, and warranty details require source evidence or must remain omitted/clearly labeled.
- Choose the brand only after a preliminary Israel trademark/domain search. Do not build identity around an unverified name.
- The first public deployment is a preview/concept environment until legal documents, privacy policy, CRM/WhatsApp destination, and evidence assets are real.

## Task 1: Market and position

**Files:**
- Create: `docs/research/competitive-landscape.md`
- Create: `docs/brand/positioning.md`

**Work:** Collect source-backed competitor observations, isolate gaps, choose buyer and launch service area assumptions, and define the differentiated promise. Never treat hypotheses as market facts.

**Verify:** Every competitive assertion has a URL; unverified data is labelled hypothesis.

## Task 2: Name and original identity

**Files:**
- Create: `docs/brand/name-shortlist.md`
- Create: `docs/brand/identity.md`

**Work:** Develop and screen Hebrew-first naming directions, then define one original visual system: type, palette, material photography posture, motion rules, and RTL component principles.

**Verify:** The working name passes preliminary exact-name/web/domain checks and does not borrow a competitor's trade dress.

## Task 3: Content model and evidence rules

**Files:**
- Create: `src/content/site.ts`
- Create: `docs/content/evidence-replacement-guide.md`

**Work:** Centralize navigation, solutions, proof modules, FAQs, and lead-form copy. Model conceptual before/after examples as labeled demonstrations, separate from real-work case studies.

**Verify:** Searching the UI content shows no false customer count, rating, review, completed-project claim, supplier approval, or warranty promise.

## Task 4: Core RTL shell and visual primitives

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Create: `src/components/ui/*`

**Work:** Set `lang="he"`, `dir="rtl"`, metadata, intentional Hebrew typography, accessibility defaults, responsive tokens, and visual primitives.

**Verify:** `npm run lint` and `npm run build` pass; inspect 1440px and 375px screenshots; keyboard focus is visible.

## Task 5: Conversion-first homepage

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/components/home/*`

**Work:** Implement the Decide/Learn surface: interactive transformation hero, solution selector, evidence-first process, materials, FAQs, and clear consultation conversion. No generic equal-card SaaS grid.

**Verify:** Hero, primary CTA, and qualification entry work with JavaScript enabled and core content remains understandable without motion.

## Task 6: Interactive demonstrations

**Files:**
- Create: `src/components/interactive/BeforeAfter.tsx`
- Create: `src/components/interactive/MaterialExplorer.tsx`
- Create: `src/components/interactive/SolutionFinder.tsx`

**Work:** Build tactile, accessible and reduced-motion-safe interactions. Any synthetic visual must state it is a design demonstration.

**Verify:** Mouse, keyboard and touch behavior work; labels remain present; no animation blocks the user.

## Task 7: Qualification and lead capture

**Files:**
- Create: `src/components/forms/SuitabilityForm.tsx`
- Create: `src/app/api/lead/route.ts`
- Create: `src/app/thank-you/page.tsx`

**Work:** Add a staged field-validating form for contact information, location, objective, budget range, timing, and photo-upload intent. Until CRM/consent policies are selected, submit only to a safe local/demo confirmation flow—not a misleading production endpoint.

**Verify:** Validate empty/error/success states and API payload shape. No contact data is silently written to an unconfigured third-party destination.

## Task 8: Supporting pages and SEO foundation

**Files:**
- Create: `src/app/solutions/*/page.tsx`
- Create: `src/app/how-it-works/page.tsx`
- Create: `src/app/faq/page.tsx`
- Create: `src/app/contact/page.tsx`
- Create: `src/app/privacy/page.tsx`

**Work:** Build solution detail, process, FAQ, contact, and placeholder legal information using accurate conditional language.

**Verify:** Page titles/descriptions are unique, all nav links work, and every solution states conditions and exclusions.

## Task 9: Quality gates

**Files:**
- Create: `docs/qa/site-qa.md`

**Work:** Test lint, production build, main interactions, visual screenshots at desktop and mobile, RTL overflow, contrast, reduced motion, broken links, and semantic headings. Run a slop audit before design sign-off.

**Verify:** `npm run lint` and `npm run build` pass. Document actual results.

## Task 10: Preview deployment

**Files:**
- Create/modify: `README.md`

**Work:** Connect the repository to a Vercel project and deploy a preview. Configure a production domain only after it is selected and owned.

**Verify:** Open the actual preview URL on desktop and mobile viewport; test primary CTA and form states. Record final URL in README.
