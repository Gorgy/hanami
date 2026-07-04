# CULT Main Page Design

## Context

We are building the `Main` page from the Figma file `CULT_site`, node `2315:1186`.
The page is a public marketing landing page for SMM/content services under the visual brand `Ханами`.

The site must be implemented with React through Next.js and keep SSR/SSG capability for SEO promotion.

## Confirmed Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI primitives
- FSD-lite structure under `src`

The repository rules were updated to make this stack the local default. Ant Design is not part of the base stack.

## Figma Source

- File key: `BBmEzWRbIq0EAh4vRIffkZ`
- Node id: `2315:1186`
- Frame name: `Main`
- Frame size: `1280 x 2985`

The design context contains these main visual tokens:

- `Gray/10O`: `#0F172A`
- `Gray / 1O`: `#FFFFFF`
- `Gray / 5O`: `#94A3B8`
- Accent green: `#17AA74`
- Main font: `Jost`
- Hero display font in Figma: `NauryzRedKeds`

If the `NauryzRedKeds` font file is not available locally, implementation will use a close fallback for the first pass and keep the font hookup isolated so the real `.woff2` can be added later.

## Page Structure

The main route is `/`.

The page is decomposed into these sections:

1. `Header`
   - Logo text: `Ханами`
   - Navigation: `услуги`, `кейсы`, `обо мне`
   - CTA button: `Обсудить проект`

2. `Hero`
   - Dark background
   - Main headline: `Бизнес замечают раньше, чем ему пишут`
   - Supporting text about content that builds trust and brings clients
   - CTA button
   - Three overlapping/rotated visual cards from Figma assets

3. `Trust`
   - Heading: `Почему мне доверяют?`
   - Supporting paragraph about research before launch
   - Three rotated case/image cards with small metric badges

4. `Process`
   - Centered statement about integrating into the client's workflow
   - Accent green phrase: `сосредоточиться на главном`

5. `Pricing`
   - Three package cards:
     - `Пакет Старт`
     - `Пакет Про`
     - `Пакет Старт расширенный`
   - Package content is rendered as semantic headings, paragraphs, and lists, not as images.

6. `BottomCta`
   - Full-width background image
   - Dark overlay
   - Statement: `Каждый бизнес заслуживает того, чтобы его замечали`
   - Supporting text
   - CTA button

7. `Footer`
   - Logo text
   - Navigation
   - Copyright
   - Privacy/requisites links as static text for the first pass
   - Email: `raduzhnaya.el@gmail.com`
   - Social icons/links

## Architecture

Source files are placed under `src`.

Target structure:

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  widgets/
    main-page/
      index.ts
      ui/
        MainPage/
          MainPage.tsx
        Header/
          Header.tsx
        Hero/
          Hero.tsx
        TrustSection/
          TrustSection.tsx
        ProcessSection/
          ProcessSection.tsx
        PricingSection/
          PricingSection.tsx
        BottomCta/
          BottomCta.tsx
        Footer/
          Footer.tsx
      model/
        content.ts
        types.ts
  shared/
    lib/
      cn.ts
    ui/
      button.tsx
```

`src/app/page.tsx` stays thin and imports `MainPage` from the widget public API.

The `main-page` widget owns the landing content because the sections belong to one cohesive screen and are not yet reused elsewhere.

## Styling

Use Tailwind utilities and CSS variables.

Global CSS defines:

- base colors;
- accent color;
- typography defaults;
- body background;
- font variables;
- basic responsive safety rules.

Use `next/font/google` for `Jost`.

Use shadcn-style `Button` in `src/shared/ui/button.tsx`, backed by `cn` and Tailwind classes. Radix is not required for this first page unless an interactive component is added.

## Assets

Figma asset URLs are short-lived, so implementation must download the required images into the repo, under:

```text
public/images/main/
```

Expected asset groups:

- hero visual cards;
- trust/case cards;
- bottom CTA background image;
- social/send icons if they are not replaced by `lucide-react`.

Images in content areas should use `next/image` where practical. Decorative images must have empty `alt`; meaningful images must have descriptive `alt`.

## Responsiveness

The Figma frame is desktop-first at `1280px`, but the implementation must be responsive.

Desktop:

- match the Figma hierarchy and proportions closely;
- preserve dark hero, rotated cards, package cards, and bottom CTA composition.

Tablet/mobile:

- stack hero content and visual cards;
- turn three-card rows into responsive grids;
- keep pricing cards readable in one column on narrow screens;
- prevent horizontal scroll;
- preserve CTA visibility.

## SEO

The route must define metadata:

- title;
- description;
- Open Graph basics.

Important marketing copy must be rendered as HTML text.

Use semantic structure:

- one `h1` in the hero;
- section headings as `h2`;
- package names as `h3`;
- package details as lists.

## Interactions

Initial page interactions are limited:

- navigation anchors scroll to page sections;
- CTA buttons can link to contact/footer section for the first pass.

No form submission, backend, analytics, or CMS is included in this iteration.

## Verification

Before completion:

- run `npm run lint` if available;
- run `npm run build`;
- run local dev server;
- visually verify desktop and mobile widths in browser;
- compare first screen, section order, typography hierarchy, cards, pricing, bottom CTA, and footer against Figma screenshot.

## Out of Scope

- CMS/admin editing;
- backend lead form;
- analytics setup;
- multilingual support;
- additional pages beyond `Main`;
- exact final display font hookup if the proprietary font file is unavailable.
