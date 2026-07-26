# Hanami Services Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Project rules prohibit adding test files, so verification uses lint, build, and visual browser checks.

**Goal:** Build the `/services` page from Figma node `2313:931`.

**Architecture:** Add a thin Next.js App Router route and a new `widgets/services-page` FSD slice. Keep content in `model`, section UI in `ui`, and avoid features/entities because the page is static.

**Tech Stack:** Next.js App Router, React Server Components, TypeScript, Tailwind CSS, shadcn-style local Button, `next/image`, `lucide-react`.

---

### Task 1: Route And Public API

**Files:**

- Create: `src/app/services/page.tsx`
- Create: `src/widgets/services-page/index.ts`
- Create: `src/widgets/services-page/ui/ServicesPage/ServicesPage.tsx`

- [ ] Add `/services` route metadata and default export.
- [ ] Export `ServicesPage` through the widget public API.
- [ ] Compose the page from local section components only.

### Task 2: Content Model

**Files:**

- Create: `src/widgets/services-page/model/types.ts`
- Create: `src/widgets/services-page/model/content.ts`

- [ ] Define `TNavItem`, `TServiceRow`, `TPackageSection`, `TServicePackage`.
- [ ] Add nav items, service rows, custom-format copy, package cards, footer links.
- [ ] Keep all static marketing text in the widget model.

### Task 3: Sections

**Files:**

- Create: `src/widgets/services-page/ui/Header/Header.tsx`
- Create: `src/widgets/services-page/ui/IntroSection/IntroSection.tsx`
- Create: `src/widgets/services-page/ui/ServiceRows/ServiceRows.tsx`
- Create: `src/widgets/services-page/ui/CustomFormat/CustomFormat.tsx`
- Create: `src/widgets/services-page/ui/PackagesSection/PackagesSection.tsx`
- Create: `src/widgets/services-page/ui/Footer/Footer.tsx`

- [ ] Implement responsive header and footer with `data-testid` for links.
- [ ] Implement Figma-like intro and service bands using semantic sections/articles.
- [ ] Render the local image from `public/images/services/custom-format.png` with meaningful alt text.
- [ ] Render package cards from model data with CTA links.

### Task 4: Tokens And Verification

**Files:**

- Modify: `src/app/globals.css`

- [ ] Add the Nauryz display font token if needed for the Figma title.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Start dev server and inspect `/services` on desktop and mobile widths.
