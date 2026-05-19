# SMM Agency Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first version of the single-page website for the SMM studio "По назначению" with a bold hero section, structured business-focused sections, responsive layout, and a placeholder contact CTA.

**Architecture:** Use a lightweight Vite-based static frontend with semantic HTML, one main stylesheet, and a small JS entry for smooth scrolling and future interactive expansion. Keep the content in clear section blocks so the landing can later grow into a multi-page site without rewriting the visual system.

**Tech Stack:** Vite, HTML, CSS, JavaScript, Playwright

---

## File Structure

Planned files and responsibilities:

- `package.json` — project scripts and frontend dependencies
- `.gitignore` — ignore build output, dependencies, and local IDE files
- `index.html` — page shell and semantic section structure
- `src/main.js` — progressive enhancement for navigation/CTA behavior
- `src/styles.css` — full visual system, layout, typography, responsive rules, and animations
- `public/images/founder-portrait.jpg` — optimized portrait used in hero
- `tests/landing.spec.ts` — smoke tests for key content and responsive rendering

---

### Task 1: Bootstrap the project

**Files:**
- Create: `package.json`
- Create: `.gitignore`

- [ ] **Step 1: Write the failing bootstrap check**

Create `package.json` with a missing `dev` script on purpose so the first verification fails:

```json
{
  "name": "po-naznacheniyu-site",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "test": "playwright test"
  },
  "devDependencies": {
    "@playwright/test": "^1.54.0",
    "vite": "^7.0.0"
  }
}
```

- [ ] **Step 2: Run bootstrap verification and confirm failure**

Run: `npm run dev`

Expected: FAIL with a message similar to `Missing script: "dev"`

- [ ] **Step 3: Write the minimal bootstrap implementation**

Update `package.json` and create `.gitignore`:

`package.json`
```json
{
  "name": "po-naznacheniyu-site",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "playwright test"
  },
  "devDependencies": {
    "@playwright/test": "^1.54.0",
    "vite": "^7.0.0"
  }
}
```

`.gitignore`
```gitignore
node_modules
dist
.DS_Store
.idea
.superpowers
playwright-report
test-results
```

- [ ] **Step 4: Run bootstrap verification and confirm success**

Run: `npm run dev -- --host 127.0.0.1`

Expected: PASS with Vite startup output showing a local development URL

- [ ] **Step 5: Commit**

```bash
git add package.json .gitignore
git commit -m "chore: bootstrap landing project"
```

---

### Task 2: Add the semantic landing page skeleton

**Files:**
- Modify: `index.html`
- Test: `tests/landing.spec.ts`

- [ ] **Step 1: Write the failing content structure test**

Create `tests/landing.spec.ts`:

```ts
import { test, expect } from "@playwright/test";

test("landing renders required sections", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Контент по назначению|Ведём соцсети/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /О подходе/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Этапы работы/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Услуги/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Кейсы/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Контакты/i })).toBeVisible();
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npx playwright test tests/landing.spec.ts --project=chromium`

Expected: FAIL because `index.html` still contains the default Vite page or missing required sections

- [ ] **Step 3: Write the minimal page structure**

Replace `index.html` with:

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>По назначению — SMM studio</title>
    <meta
      name="description"
      content="Креативная SMM-студия для малого и среднего бизнеса: стратегия, контент, продюсирование и ведение соцсетей."
    />
    <script type="module" src="/src/main.js"></script>
  </head>
  <body>
    <header class="hero" id="top">
      <nav class="topbar" aria-label="Основная навигация">
        <a class="brand" href="#top">По назначению</a>
        <a class="nav-link" href="#contacts">Telegram</a>
      </nav>
      <main class="hero-layout">
        <section class="hero-copy" aria-labelledby="hero-title">
          <p class="hero-accent">точно</p>
          <h1 id="hero-title">Контент по назначению, а не ради шума</h1>
          <p class="hero-lead">
            Креатив, стратегия и ведение соцсетей с глубоким погружением в задачу бизнеса.
          </p>
          <a class="button button-primary" href="#contacts">Написать в Telegram</a>
        </section>
        <section class="hero-media" aria-label="Портрет основателя">
          <img src="/images/founder-portrait.jpg" alt="Основатель студии По назначению" />
        </section>
      </main>
    </header>

    <section class="approach" id="approach" aria-labelledby="approach-title">
      <h2 id="approach-title">О подходе</h2>
    </section>

    <section class="process" id="process" aria-labelledby="process-title">
      <h2 id="process-title">Этапы работы</h2>
    </section>

    <section class="services" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Услуги</h2>
    </section>

    <section class="cases" id="cases" aria-labelledby="cases-title">
      <h2 id="cases-title">Кейсы</h2>
    </section>

    <section class="contacts" id="contacts" aria-labelledby="contacts-title">
      <h2 id="contacts-title">Контакты</h2>
    </section>
  </body>
</html>
```

- [ ] **Step 4: Run the section test and verify it passes**

Run: `npx playwright test tests/landing.spec.ts --project=chromium`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add index.html tests/landing.spec.ts
git commit -m "feat: add landing page structure"
```

---

### Task 3: Implement the hero section visual system

**Files:**
- Modify: `src/styles.css`
- Modify: `index.html`
- Create: `public/images/founder-portrait.jpg`
- Test: `tests/landing.spec.ts`

- [ ] **Step 1: Write the failing hero test**

Append to `tests/landing.spec.ts`:

```ts
test("hero contains accent word, CTA, and portrait", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("точно")).toBeVisible();
  await expect(page.getByRole("link", { name: /Написать в Telegram/i })).toBeVisible();
  await expect(page.getByRole("img", { name: /Основатель студии По назначению/i })).toBeVisible();
});
```

- [ ] **Step 2: Run the hero test and verify it fails**

Run: `npx playwright test tests/landing.spec.ts --grep "hero contains accent word"`

Expected: FAIL because styles and image asset are not in place yet

- [ ] **Step 3: Write the minimal hero implementation**

Copy the provided portrait into `public/images/founder-portrait.jpg`.

Create `src/styles.css`:

```css
:root {
  --bg: #e9ebec;
  --surface: #f6f7f7;
  --text: #171715;
  --muted: #4b4b47;
  --line: #caced1;
  --accent: #20a56f;
  --accent-strong: #118456;
  --max-width: 1180px;
  --radius: 28px;
  --shadow: 0 20px 60px rgba(23, 23, 21, 0.08);
  --font-sans: "Arial", "Helvetica Neue", sans-serif;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  color: var(--text);
  background: linear-gradient(180deg, #eceef0 0%, #e9ebec 100%);
}

img {
  display: block;
  max-width: 100%;
}

.hero {
  padding: 24px 24px 48px;
}

.topbar,
.hero-layout {
  width: min(100%, var(--max-width));
  margin: 0 auto;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}

.brand,
.nav-link {
  color: var(--text);
  text-decoration: none;
}

.brand {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.nav-link {
  font-size: 0.95rem;
}

.hero-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
  gap: 24px;
  align-items: end;
}

.hero-copy {
  padding: 12px 0 24px;
}

.hero-accent {
  margin: 0 0 8px;
  color: var(--accent);
  font-size: clamp(4.5rem, 12vw, 8rem);
  line-height: 0.8;
  font-weight: 700;
  letter-spacing: -0.08em;
}

.hero-copy h1 {
  margin: 0;
  max-width: 7ch;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 0.92;
  letter-spacing: -0.06em;
}

.hero-lead {
  max-width: 22rem;
  margin: 18px 0 24px;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.6;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 18px;
  border-radius: 999px;
  text-decoration: none;
}

.button-primary {
  background: var(--text);
  color: #f6f7f7;
}

.hero-media {
  min-height: 560px;
  border-radius: var(--radius);
  overflow: hidden;
  background: linear-gradient(180deg, #d7dadd 0%, #d1d5d8 100%);
  box-shadow: var(--shadow);
}

.hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

Update the `<head>` in `index.html` to include:

```html
<link rel="stylesheet" href="/src/styles.css" />
```

- [ ] **Step 4: Run the hero test and verify it passes**

Run: `npx playwright test tests/landing.spec.ts --grep "hero contains accent word"`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add index.html src/styles.css public/images/founder-portrait.jpg tests/landing.spec.ts
git commit -m "feat: implement landing hero"
```

---

### Task 4: Fill the content sections with approved copy

**Files:**
- Modify: `index.html`
- Test: `tests/landing.spec.ts`

- [ ] **Step 1: Write the failing copy test**

Append to `tests/landing.spec.ts`:

```ts
test("approved section copy is visible", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText(/Мы не делаем контент ради присутствия/i)).toBeVisible();
  await expect(page.getByText(/Погружение/i)).toBeVisible();
  await expect(page.getByText(/SMM-стратегия/i)).toBeVisible();
  await expect(page.getByText(/Сейчас собираем первые кейсы/i)).toBeVisible();
  await expect(page.getByText(/Ссылка на Telegram появится здесь/i)).toBeVisible();
});
```

- [ ] **Step 2: Run the copy test and verify it fails**

Run: `npx playwright test tests/landing.spec.ts --grep "approved section copy is visible"`

Expected: FAIL because section bodies are still empty

- [ ] **Step 3: Write the minimal content implementation**

Replace the section bodies in `index.html` with:

```html
<section class="approach" id="approach" aria-labelledby="approach-title">
  <div class="section-shell">
    <h2 id="approach-title">О подходе</h2>
    <div class="approach-layout">
      <p class="approach-statement">
        Мы не делаем контент ради присутствия. Сначала вникаем в задачу бизнеса, потом
        собираем стратегию, продюсируем идеи и превращаем соцсети в рабочий инструмент.
      </p>
      <ul class="principles">
        <li>Погружаемся в бизнес, а не работаем по шаблону</li>
        <li>Собираем креатив под цель, а не ради визуального шума</li>
        <li>Думаем не только постами, но и всей системой присутствия бренда</li>
      </ul>
    </div>
  </div>
</section>

<section class="process" id="process" aria-labelledby="process-title">
  <div class="section-shell">
    <h2 id="process-title">Этапы работы</h2>
    <ol class="process-grid">
      <li><strong>Погружение</strong><span>Изучаем бизнес, продукт, аудиторию и текущую коммуникацию.</span></li>
      <li><strong>Стратегия</strong><span>Определяем, как бренд должен звучать и что именно соцсети должны решать.</span></li>
      <li><strong>Концепции</strong><span>Собираем контентные идеи, рубрики, форматы и визуальные направления.</span></li>
      <li><strong>Продюсирование</strong><span>Организуем создание контента: от сценариев и съёмок до упаковки материалов.</span></li>
      <li><strong>Ведение и развитие</strong><span>Запускаем систему, ведём соцсети и усиливаем то, что реально работает.</span></li>
    </ol>
  </div>
</section>

<section class="services" id="services" aria-labelledby="services-title">
  <div class="section-shell">
    <h2 id="services-title">Услуги</h2>
    <div class="services-grid">
      <article><h3>SMM-стратегия</h3><p>Позиционирование, контентная логика, рубрики, tone of voice, направление коммуникации.</p></article>
      <article><h3>Контент и креатив</h3><p>Идеи, тексты, визуальные концепции, креативные посты и контент под задачи бренда.</p></article>
      <article><h3>Продюсирование</h3><p>Организация съёмок, сценарная логика, упаковка контента, координация процесса.</p></article>
      <article><h3>Ведение соцсетей</h3><p>Публикации, поддержка регулярности, развитие присутствия бренда в соцсетях.</p></article>
    </div>
  </div>
</section>

<section class="cases" id="cases" aria-labelledby="cases-title">
  <div class="section-shell">
    <h2 id="cases-title">Кейсы</h2>
    <p class="cases-placeholder">
      Сейчас собираем первые кейсы для публикации. Покажем не просто красивые картинки,
      а задачи, ход работы и результат.
    </p>
  </div>
</section>

<section class="contacts" id="contacts" aria-labelledby="contacts-title">
  <div class="section-shell">
    <h2 id="contacts-title">Контакты</h2>
    <p class="contacts-lead">
      Если вашим соцсетям нужна не имитация, а система — давайте поговорим.
    </p>
    <a class="button button-primary" href="#" aria-disabled="true">Написать в Telegram</a>
    <p class="contacts-note">Ссылка на Telegram появится здесь</p>
  </div>
</section>
```

- [ ] **Step 4: Run the copy test and verify it passes**

Run: `npx playwright test tests/landing.spec.ts --grep "approved section copy is visible"`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add index.html tests/landing.spec.ts
git commit -m "feat: add approved landing copy"
```

---

### Task 5: Style the internal sections and responsive layout

**Files:**
- Modify: `src/styles.css`
- Test: `tests/landing.spec.ts`

- [ ] **Step 1: Write the failing responsive test**

Append to `tests/landing.spec.ts`:

```ts
test("mobile layout keeps hero and sections readable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("img", { name: /Основатель студии/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Услуги/i })).toBeVisible();
});
```

- [ ] **Step 2: Run the responsive test and verify it fails**

Run: `npx playwright test tests/landing.spec.ts --grep "mobile layout keeps hero"`

Expected: FAIL because section layout and mobile behavior are incomplete

- [ ] **Step 3: Write the minimal responsive styling**

Append to `src/styles.css`:

```css
section {
  padding: 24px;
}

.section-shell {
  width: min(100%, var(--max-width));
  margin: 0 auto;
}

section h2 {
  margin: 0 0 20px;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 0.95;
  letter-spacing: -0.05em;
}

.approach-layout,
.services-grid,
.process-grid {
  display: grid;
  gap: 18px;
}

.approach-layout {
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
}

.approach-statement {
  margin: 0;
  font-size: clamp(1.4rem, 3vw, 2rem);
  line-height: 1.1;
  max-width: 18ch;
}

.principles,
.process-grid {
  margin: 0;
  padding: 0;
  list-style: none;
}

.principles li,
.process-grid li,
.services-grid article,
.cases-placeholder,
.contacts-lead,
.contacts-note {
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: rgba(246, 247, 247, 0.72);
}

.process-grid {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.process-grid li,
.services-grid article {
  display: grid;
  gap: 12px;
}

.process-grid strong,
.services-grid h3 {
  font-size: 1.05rem;
}

.process-grid span,
.services-grid p,
.cases-placeholder,
.contacts-lead,
.contacts-note,
.principles li {
  color: var(--muted);
  line-height: 1.6;
}

.services-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.contacts .button {
  margin-top: 18px;
}

@media (max-width: 960px) {
  .hero-layout,
  .approach-layout,
  .services-grid,
  .process-grid {
    grid-template-columns: 1fr;
  }

  .hero-media {
    min-height: 420px;
  }
}

@media (max-width: 640px) {
  .hero,
  section {
    padding-inline: 16px;
  }

  .topbar {
    margin-bottom: 18px;
  }

  .hero-media {
    min-height: 360px;
  }

  .hero-copy h1 {
    max-width: none;
  }
}
```

- [ ] **Step 4: Run the responsive test and verify it passes**

Run: `npx playwright test tests/landing.spec.ts --grep "mobile layout keeps hero"`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/styles.css tests/landing.spec.ts
git commit -m "feat: style landing sections and responsive layout"
```

---

### Task 6: Add light interactions and motion polish

**Files:**
- Modify: `src/main.js`
- Modify: `src/styles.css`
- Test: `tests/landing.spec.ts`

- [ ] **Step 1: Write the failing enhancement test**

Append to `tests/landing.spec.ts`:

```ts
test("contact CTA scrolls to contact section", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: /Написать в Telegram/i }).first().click();

  await expect(page.locator("#contacts")).toBeInViewport();
});
```

- [ ] **Step 2: Run the enhancement test and verify it fails**

Run: `npx playwright test tests/landing.spec.ts --grep "contact CTA scrolls to contact section"`

Expected: FAIL because the first CTA does not yet have explicit enhanced scroll behavior

- [ ] **Step 3: Write the minimal enhancement implementation**

Create `src/main.js`:

```js
const contactLinks = document.querySelectorAll('a[href="#contacts"]');
const contactsSection = document.querySelector("#contacts");

for (const link of contactLinks) {
  link.addEventListener("click", (event) => {
    if (!contactsSection) return;

    event.preventDefault();
    contactsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
```

Append to `src/styles.css`:

```css
.hero-copy,
.hero-media,
.section-shell {
  opacity: 0;
  transform: translateY(18px);
  animation: reveal 0.7s ease forwards;
}

.hero-media {
  animation-delay: 0.1s;
}

.approach .section-shell {
  animation-delay: 0.18s;
}

.process .section-shell {
  animation-delay: 0.26s;
}

.services .section-shell {
  animation-delay: 0.34s;
}

.cases .section-shell {
  animation-delay: 0.42s;
}

.contacts .section-shell {
  animation-delay: 0.5s;
}

@keyframes reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

- [ ] **Step 4: Run the enhancement test and verify it passes**

Run: `npx playwright test tests/landing.spec.ts --grep "contact CTA scrolls to contact section"`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/main.js src/styles.css tests/landing.spec.ts
git commit -m "feat: add landing interactions"
```

---

### Task 7: Add final smoke coverage for build readiness

**Files:**
- Modify: `tests/landing.spec.ts`

- [ ] **Step 1: Write the failing build smoke test**

Append to `tests/landing.spec.ts`:

```ts
test("page exposes the final brand and CTA flow", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("По назначению")).toBeVisible();
  await expect(page.getByText(/Сейчас собираем первые кейсы/i)).toBeVisible();
  await expect(page.getByText(/Если вашим соцсетям нужна не имитация, а система/i)).toBeVisible();
});
```

- [ ] **Step 2: Run the full test file and verify the new smoke test fails if content drift exists**

Run: `npx playwright test tests/landing.spec.ts --project=chromium`

Expected: If any approved copy or section identity drifted, FAIL. Otherwise continue immediately to the implementation confirmation step below.

- [ ] **Step 3: Confirm the final implementation state**

No code change is required if the full test already passes. If it fails, align content in `index.html` with the approved copy from the spec until the test passes.

Reference content to preserve:

```html
<a class="brand" href="#top">По назначению</a>
<p class="cases-placeholder">
  Сейчас собираем первые кейсы для публикации. Покажем не просто красивые картинки,
  а задачи, ход работы и результат.
</p>
<p class="contacts-lead">
  Если вашим соцсетям нужна не имитация, а система — давайте поговорим.
</p>
```

- [ ] **Step 4: Run build and full tests**

Run: `npm run build && npx playwright test tests/landing.spec.ts --project=chromium`

Expected: PASS with Vite production build output and all Playwright tests green

- [ ] **Step 5: Commit**

```bash
git add index.html tests/landing.spec.ts
git commit -m "test: lock landing smoke coverage"
```

---

## Self-Review

Spec coverage check:

- Single-page landing: covered by Tasks 1-2
- Bold poster-style hero: covered by Task 3
- Approved content and section order: covered by Task 4
- Structured internal sections and mobile behavior: covered by Task 5
- Telegram CTA flow and light motion: covered by Task 6
- Build readiness and regression safety: covered by Task 7

Placeholder scan:

- No `TODO`, `TBD`, or unresolved file references remain
- All commands point to exact files or scripts

Type consistency:

- Section IDs are consistent across `index.html`, CSS hooks, and CTA JS
- All test selectors use copy that is defined in earlier implementation steps
