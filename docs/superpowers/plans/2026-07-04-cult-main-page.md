# CULT Main Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Figma `Main` frame (`2315:1186`) as a responsive, SEO-ready Next.js landing page.

**Architecture:** Use Next.js App Router with a thin `src/app/page.tsx` that renders a `widgets/main-page` public API. Keep page content and one-off landing sections inside the `main-page` widget; keep reusable primitives in `shared`.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, shadcn-style local Button, `next/image`, `next/font/google`, lucide-react for simple icons.

---

## File Structure

Create these files:

```text
package.json
package-lock.json
next.config.ts
postcss.config.mjs
tailwind.config.ts
tsconfig.json
public/images/main/hero-card-left.png
public/images/main/hero-card-center.png
public/images/main/hero-card-right.png
public/images/main/trust-card-left.png
public/images/main/trust-card-center.png
public/images/main/trust-card-right.png
public/images/main/bottom-cta.jpg
src/app/globals.css
src/app/layout.tsx
src/app/page.tsx
src/shared/lib/cn.ts
src/shared/ui/button.tsx
src/widgets/main-page/index.ts
src/widgets/main-page/model/content.ts
src/widgets/main-page/model/types.ts
src/widgets/main-page/ui/MainPage/MainPage.tsx
src/widgets/main-page/ui/Header/Header.tsx
src/widgets/main-page/ui/Hero/Hero.tsx
src/widgets/main-page/ui/TrustSection/TrustSection.tsx
src/widgets/main-page/ui/ProcessSection/ProcessSection.tsx
src/widgets/main-page/ui/PricingSection/PricingSection.tsx
src/widgets/main-page/ui/BottomCta/BottomCta.tsx
src/widgets/main-page/ui/Footer/Footer.tsx
```

Responsibilities:

- `package.json`: scripts and dependencies.
- `next.config.ts`: Next config with remote/static defaults.
- `tailwind.config.ts`: Tailwind content paths and brand tokens.
- `src/app/layout.tsx`: root HTML, Jost font, metadata defaults.
- `src/app/page.tsx`: thin route that renders `MainPage`.
- `src/app/globals.css`: Tailwind layers, CSS variables, base layout.
- `src/shared/lib/cn.ts`: class name merger.
- `src/shared/ui/button.tsx`: shadcn-style button primitive.
- `src/widgets/main-page/model/content.ts`: typed static copy/content arrays.
- `src/widgets/main-page/model/types.ts`: content types.
- `src/widgets/main-page/ui/*`: focused section components.

No test files are created because local project rules explicitly say not to create tests by default.

---

### Task 1: Scaffold Next.js Project Configuration

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `tsconfig.json`

- [ ] **Step 1: Create `package.json`**

Use `apply_patch` to create:

```json
{
  "name": "cult-site",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "format": "prettier --write ."
  },
  "dependencies": {
    "@radix-ui/react-slot": "^1.1.2",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.468.0",
    "next": "^15.1.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "tailwind-merge": "^2.5.5"
  },
  "devDependencies": {
    "@types/node": "^22.10.2",
    "@types/react": "^19.0.1",
    "@types/react-dom": "^19.0.2",
    "eslint": "^9.17.0",
    "eslint-config-next": "^15.1.0",
    "postcss": "^8.4.49",
    "prettier": "^3.4.2",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.7.2"
  }
}
```

- [ ] **Step 2: Create framework config files**

Create `next.config.ts`:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
```

Create `postcss.config.mjs`:

```javascript
const config = {
  plugins: {
    tailwindcss: {},
  },
};

export default config;
```

Create `tailwind.config.ts`:

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cult: {
          ink: '#0E1014',
          slate: '#0F172A',
          muted: '#94A3B8',
          surface: '#EDEDED',
          footer: '#E8E8E8',
          accent: '#17AA74',
        },
      },
      borderRadius: {
        cult: '37px',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-jost)', 'sans-serif'],
        sans: ['var(--font-jost)', 'sans-serif'],
      },
      maxWidth: {
        page: '1280px',
      },
    },
  },
  plugins: [],
};

export default config;
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "baseUrl": ".",
    "paths": {
      "@app/*": ["src/app/*"],
      "@pages/*": ["src/pages/*"],
      "@widgets/*": ["src/widgets/*"],
      "@features/*": ["src/features/*"],
      "@entities/*": ["src/entities/*"],
      "@shared/*": ["src/shared/*"],
      "@assets/*": ["src/assets/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Install dependencies**

Run:

```bash
npm install
```

Expected: `package-lock.json` is created and dependencies install successfully.

- [ ] **Step 4: Commit scaffold**

Run:

```bash
git add package.json package-lock.json next.config.ts postcss.config.mjs tailwind.config.ts tsconfig.json
git commit -m "chore: scaffold next app"
```

---

### Task 2: Add Assets From Figma

**Files:**
- Create: `public/images/main/hero-card-left.png`
- Create: `public/images/main/hero-card-center.png`
- Create: `public/images/main/hero-card-right.png`
- Create: `public/images/main/trust-card-left.png`
- Create: `public/images/main/trust-card-center.png`
- Create: `public/images/main/trust-card-right.png`
- Create: `public/images/main/bottom-cta.jpg`

- [ ] **Step 1: Create asset directory**

Run:

```bash
mkdir -p public/images/main
```

- [ ] **Step 2: Download Figma assets**

Download these source assets from the `Main` design context:

```bash
curl -L "https://www.figma.com/api/mcp/asset/c25d86d8-8e41-40b2-aa83-a0f2057f3109" -o public/images/main/hero-card-left.png
curl -L "https://www.figma.com/api/mcp/asset/ea06ab7c-8051-4f1d-a5f1-70c4c8388de2" -o public/images/main/hero-card-center.png
curl -L "https://www.figma.com/api/mcp/asset/c865c6b1-1682-4262-9047-1cd35809e14b" -o public/images/main/hero-card-right.png
curl -L "https://www.figma.com/api/mcp/asset/3f5170ac-4e1a-4708-8e88-b6a4abff16aa" -o public/images/main/trust-card-left.png
curl -L "https://www.figma.com/api/mcp/asset/2ac61508-982e-4bb3-98d5-96be5a37c6dd" -o public/images/main/trust-card-center.png
curl -L "https://www.figma.com/api/mcp/asset/8d010ab8-dece-4386-ae9d-e2fb603d264a" -o public/images/main/trust-card-right.png
curl -L "https://www.figma.com/api/mcp/asset/033e68a0-1a0e-4c3e-875c-c7920f4cb8eb" -o public/images/main/bottom-cta.jpg
```

Expected: each file is a non-empty image file.

- [ ] **Step 3: Verify assets exist**

Run:

```bash
ls -lh public/images/main
```

Expected: seven image files are listed with non-zero sizes.

- [ ] **Step 4: Commit assets**

Run:

```bash
git add public/images/main
git commit -m "chore: add cult main page assets"
```

---

### Task 3: Add App Shell, Globals, and Shared UI

**Files:**
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/shared/lib/cn.ts`
- Create: `src/shared/ui/button.tsx`

- [ ] **Step 1: Create global CSS**

Create `src/app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #ffffff;
  --foreground: #0e1014;
  --cult-ink: #0e1014;
  --cult-slate: #0f172a;
  --cult-muted: #94a3b8;
  --cult-accent: #17aa74;
  --cult-surface: #ededed;
  --cult-footer: #e8e8e8;
  --font-display: var(--font-jost);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}
```

- [ ] **Step 2: Create root layout**

Create `src/app/layout.tsx`:

```typescript
import type { Metadata } from 'next';
import { Jost } from 'next/font/google';
import './globals.css';

const jost = Jost({
  subsets: ['cyrillic', 'latin'],
  display: 'swap',
  variable: '--font-jost',
});

export const metadata: Metadata = {
  title: 'Ханами | Контент и SMM для бизнеса',
  description:
    'Создаю контент, который формирует доверие, помогает выделяться среди конкурентов и приводит клиентов.',
  openGraph: {
    title: 'Ханами | Контент и SMM для бизнеса',
    description:
      'Контент и SMM-сопровождение для бизнеса: стратегия, съемки, Reels, публикации, аналитика и продвижение.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={jost.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Create route file**

Create `src/app/page.tsx`:

```typescript
import { MainPage } from '@widgets/main-page';

export default function Page() {
  return <MainPage />;
}
```

- [ ] **Step 4: Create shared `cn` helper**

Create `src/shared/lib/cn.ts`:

```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
```

- [ ] **Step 5: Create shadcn-style Button**

Create `src/shared/ui/button.tsx`:

```typescript
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@shared/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full font-medium uppercase transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-cult-accent text-white hover:bg-[#129764]',
        ghost: 'bg-transparent text-cult-ink hover:text-cult-accent',
      },
      size: {
        sm: 'h-7 px-5 text-xs',
        md: 'h-10 px-8 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export type TButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = ({ asChild = false, className, size, variant, ...props }: TButtonProps) => {
  const Component = asChild ? Slot : 'button';

  return <Component className={cn(buttonVariants({ className, size, variant }))} {...props} />;
};
```

- [ ] **Step 6: Run type/build check**

Run:

```bash
npm run build
```

Expected: build reaches the expected missing `MainPage` import error until Task 4 creates it, or succeeds if Task 4 has already been applied in the same batch.

- [ ] **Step 7: Commit app shell**

Run after Task 4 if this task alone cannot build because `MainPage` is not created yet:

```bash
git add src/app src/shared
git commit -m "feat: add next app shell"
```

---

### Task 4: Add Main Page Content Model

**Files:**
- Create: `src/widgets/main-page/model/types.ts`
- Create: `src/widgets/main-page/model/content.ts`
- Create: `src/widgets/main-page/index.ts`

- [ ] **Step 1: Create content types**

Create `src/widgets/main-page/model/types.ts`:

```typescript
export type TNavItem = {
  label: string;
  href: string;
};

export type TImageCard = {
  src: string;
  alt: string;
  className: string;
};

export type TPricingSection = {
  title: string;
  items: string[];
};

export type TPricingPackage = {
  title: string;
  intro?: string;
  sections: TPricingSection[];
  price: string;
};
```

- [ ] **Step 2: Create static content**

Create `src/widgets/main-page/model/content.ts`:

```typescript
import type { TImageCard, TNavItem, TPricingPackage } from './types';

export const navItems: TNavItem[] = [
  { label: 'услуги', href: '#services' },
  { label: 'кейсы', href: '#cases' },
  { label: 'обо мне', href: '#about' },
];

export const heroCards: TImageCard[] = [
  {
    src: '/images/main/hero-card-left.png',
    alt: 'Пример контента для социальных сетей',
    className: 'left-[48%] top-12 -rotate-12',
  },
  {
    src: '/images/main/hero-card-center.png',
    alt: 'Пример видео-контента для бренда',
    className: 'left-[60%] top-10 rotate-[7deg]',
  },
  {
    src: '/images/main/hero-card-right.png',
    alt: 'Пример публикации для социальных сетей',
    className: 'left-[72%] top-20 rotate-[24deg]',
  },
];

export const trustCards: TImageCard[] = [
  {
    src: '/images/main/trust-card-left.png',
    alt: 'Визуальный пример контента для товара',
    className: '-rotate-[11deg]',
  },
  {
    src: '/images/main/trust-card-center.png',
    alt: 'Визуальный пример lifestyle-съемки',
    className: 'rotate-[8deg]',
  },
  {
    src: '/images/main/trust-card-right.png',
    alt: 'Визуальный пример экспертного контента',
    className: 'rotate-[12deg]',
  },
];

export const pricingPackages: TPricingPackage[] = [
  {
    title: 'Пакет Старт',
    sections: [
      {
        title: 'Контент',
        items: ['1 съёмочный день (до 4 часов)', 'до 8 Reels', 'до 14 публикаций (включая Reels)'],
      },
      {
        title: 'Оформление',
        items: ['Дизайн материалов', 'Монтаж видео'],
      },
      {
        title: 'Управление социальными сетями',
        items: [
          'До 2 аккаунтов в социальных сетях.',
          'До 14 публикаций в социальных сетях в месяц.',
          'Публикация и подводки в социальных сетях.',
          'Аудит социальных сетей, разработка стратегии и генерация идей.',
          'Мониторинг и анализ социальных сетей.',
        ],
      },
      {
        title: 'Аналитика',
        items: ['Ежемесячный отчёт', 'Рекомендации на следующий месяц'],
      },
    ],
    price: 'Стоимость: 74 000 ₽',
  },
  {
    title: 'Пакет Про',
    sections: [
      {
        title: 'Контент',
        items: ['съёмка до 6 часов', 'до 12 Reels', 'до 18 публикаций (включая Reels)', 'до 6 Stories'],
      },
      {
        title: 'Оформление',
        items: ['Дизайн материалов', 'Монтаж видео'],
      },
      {
        title: 'Управление социальными сетями',
        items: [
          'До 3 аккаунтов в социальных сетях.',
          'До 18 публикаций в социальных сетях в месяц.',
          'Публикация и подводки в социальных сетях.',
          'Аудит социальных сетей, разработка стратегии и генерация идей.',
          'Мониторинг и анализ социальных сетей.',
        ],
      },
      {
        title: 'Аналитика',
        items: ['Ежемесячный отчёт', 'Рекомендации на следующий месяц'],
      },
    ],
    price: 'Стоимость: 112 000 ₽',
  },
  {
    title: 'Пакет Старт расширенный',
    intro: 'Всё из пакета START',
    sections: [
      {
        title: 'Стартовая оптимизация',
        items: [
          'Заполнение контактов, графика и парковки',
          'SEO-оптимизация описания и услуг',
          'Загрузка прайс-листа с ценами',
          'Добавление фото клиники и оборудования',
        ],
      },
      {
        title: 'Поддержка и контент',
        items: [
          'Актуализация данных и праздничных графиков.',
          'Публикация новостей, акций и скидок.',
          'Создание вовлекающих сторис.',
          'Мониторинг конкурентов в радиусе 5 км.',
        ],
      },
      {
        title: 'Управление репутацией (SERM)',
        items: [
          'Быстрые ответы на отзывы и негатив.',
          'Сбор новых оценок через QR-коды.',
          'Удаление спама через поддержку Яндекса.',
        ],
      },
    ],
    price: 'Стоимость: 104 000 ₽',
  },
];
```

- [ ] **Step 3: Create widget public API**

Create `src/widgets/main-page/index.ts`:

```typescript
export { MainPage } from './ui/MainPage/MainPage';
```

- [ ] **Step 4: Commit content model**

Run:

```bash
git add src/widgets/main-page/model src/widgets/main-page/index.ts
git commit -m "feat: add main page content model"
```

---

### Task 5: Implement Landing Sections

**Files:**
- Create: `src/widgets/main-page/ui/MainPage/MainPage.tsx`
- Create: `src/widgets/main-page/ui/Header/Header.tsx`
- Create: `src/widgets/main-page/ui/Hero/Hero.tsx`
- Create: `src/widgets/main-page/ui/TrustSection/TrustSection.tsx`
- Create: `src/widgets/main-page/ui/ProcessSection/ProcessSection.tsx`
- Create: `src/widgets/main-page/ui/PricingSection/PricingSection.tsx`
- Create: `src/widgets/main-page/ui/BottomCta/BottomCta.tsx`
- Create: `src/widgets/main-page/ui/Footer/Footer.tsx`

- [ ] **Step 1: Implement `Header`**

Create `src/widgets/main-page/ui/Header/Header.tsx`:

```typescript
import Link from 'next/link';
import { Button } from '@shared/ui/button';
import { navItems } from '../../model/content';

export const Header = () => (
  <header className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur">
    <div className="mx-auto flex h-10 max-w-page items-center justify-between px-4 md:px-12">
      <Link className="text-xl font-bold italic leading-none text-cult-ink md:text-2xl" href="/" data-testid="main-header-logo-link">
        Ханами
      </Link>
      <nav className="hidden items-center gap-9 text-xs font-medium uppercase text-cult-ink md:flex" aria-label="Основная навигация">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} data-testid="main-header-nav-link">
            {item.label}
          </a>
        ))}
      </nav>
      <Button asChild size="sm" className="h-6 px-5 normal-case" data-testid="main-header-cta-button">
        <a href="#contact">Обсудить проект</a>
      </Button>
    </div>
  </header>
);
```

- [ ] **Step 2: Implement `Hero`**

Create `src/widgets/main-page/ui/Hero/Hero.tsx`:

```typescript
import Image from 'next/image';
import { Button } from '@shared/ui/button';
import { cn } from '@shared/lib/cn';
import { heroCards } from '../../model/content';

export const Hero = () => (
  <section className="bg-cult-ink text-white" id="about">
    <div className="relative mx-auto min-h-[668px] max-w-page overflow-hidden px-6 py-20 md:px-12 md:py-28">
      <div className="relative z-10 max-w-[486px] pt-20 md:pt-28">
        <h1 className="font-display text-[39px] font-bold leading-[41px] tracking-normal">
          Бизнес <span className="text-cult-accent">замечают раньше</span>, чем ему пишут
        </h1>
        <p className="mt-5 max-w-[422px] text-base leading-[18px] text-white">
          Создаю контент, который формирует доверие, помогает выделяться среди конкурентов и приводит клиентов.
        </p>
        <Button asChild className="mt-5 h-8 px-8 normal-case" data-testid="main-hero-cta-button">
          <a href="#contact">Обсудить проект</a>
        </Button>
      </div>

      <div className="pointer-events-none absolute inset-y-16 right-0 hidden w-[760px] md:block">
        {heroCards.map((card) => (
          <div key={card.src} className={cn('absolute h-[452px] w-[309px] overflow-hidden rounded-[38px] shadow-2xl', card.className)}>
            <Image src={card.src} alt={card.alt} fill className="object-cover" sizes="309px" priority />
          </div>
        ))}
      </div>
    </div>
  </section>
);
```

- [ ] **Step 3: Implement `TrustSection`**

Create `src/widgets/main-page/ui/TrustSection/TrustSection.tsx`:

```typescript
import Image from 'next/image';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { cn } from '@shared/lib/cn';
import { trustCards } from '../../model/content';

const metrics = [
  { views: '194', comments: '90', likes: '138' },
  { views: '78', comments: '16', likes: '42' },
  { views: '108', comments: '24', likes: '75' },
];

export const TrustSection = () => (
  <section className="bg-white px-6 py-14 md:px-12" id="cases">
    <div className="mx-auto max-w-page">
      <div className="mx-auto max-w-[860px] text-center">
        <h2 className="text-[29px] font-bold uppercase leading-10 text-cult-accent">Почему мне доверяют?</h2>
        <p className="mx-auto mt-2 max-w-[723px] text-xl leading-[25px] text-cult-slate">
          Перед запуском изучаю продукт, конкурентов и путь клиента, чтобы контент решал задачи бизнеса, а не просто заполнял ленту.
        </p>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-3">
        {trustCards.map((card, index) => (
          <article key={card.src} className="flex justify-center">
            <div className={cn('relative h-[421px] w-[272px] overflow-hidden rounded-[37px] shadow-xl', card.className)}>
              <Image src={card.src} alt={card.alt} fill className="object-cover" sizes="272px" />
              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs text-cult-ink">
                <span className="inline-flex items-center gap-1"><Send size={14} />{metrics[index].views}</span>
                <span className="inline-flex items-center gap-1"><MessageCircle size={14} />{metrics[index].comments}</span>
                <span className="inline-flex items-center gap-1"><Heart size={14} />{metrics[index].likes}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
```

- [ ] **Step 4: Implement `ProcessSection`**

Create `src/widgets/main-page/ui/ProcessSection/ProcessSection.tsx`:

```typescript
export const ProcessSection = () => (
  <section className="bg-white px-6 pb-16 pt-6 md:px-12 md:pb-20">
    <div className="mx-auto max-w-page text-center">
      <h2 className="mx-auto max-w-[902px] text-[28px] font-extrabold leading-[34px] text-cult-slate md:text-[34px] md:leading-[38px]">
        Напрямую интегрируемся в ваш рабочий процесс, поэтому вы можете{' '}
        <span className="text-cult-accent">сосредоточиться на главном</span>
      </h2>
    </div>
  </section>
);
```

- [ ] **Step 5: Implement `PricingSection`**

Create `src/widgets/main-page/ui/PricingSection/PricingSection.tsx`:

```typescript
import { pricingPackages } from '../../model/content';

export const PricingSection = () => (
  <section className="bg-white px-6 pb-16 md:px-11" id="services">
    <div className="mx-auto grid max-w-page gap-6 md:grid-cols-3">
      {pricingPackages.map((item) => (
        <article key={item.title} className="rounded-[28px] bg-cult-surface px-6 py-8 text-cult-slate md:min-h-[755px]">
          <h3 className="text-[32px] font-bold leading-[31px]">{item.title}</h3>
          {item.intro ? <p className="mt-4 text-lg leading-[22px]">{item.intro}</p> : null}
          <div className="mt-4 space-y-4">
            {item.sections.map((section) => (
              <section key={section.title}>
                <h4 className="text-lg leading-[22px] text-cult-accent">{section.title}</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-[21px] md:text-lg md:leading-[22px]">
                  {section.items.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className="mt-6 text-lg font-black leading-[22px] text-cult-accent">{item.price}</p>
        </article>
      ))}
    </div>
  </section>
);
```

- [ ] **Step 6: Implement `BottomCta`**

Create `src/widgets/main-page/ui/BottomCta/BottomCta.tsx`:

```typescript
import Image from 'next/image';
import { Button } from '@shared/ui/button';

export const BottomCta = () => (
  <section className="relative min-h-[468px] overflow-hidden" id="contact">
    <Image src="/images/main/bottom-cta.jpg" alt="" fill className="object-cover" sizes="100vw" />
    <div className="absolute inset-0 bg-black/35" />
    <div className="relative z-10 mx-auto flex min-h-[468px] max-w-page flex-col justify-center gap-8 px-6 text-white md:flex-row md:items-center md:justify-between md:px-[120px]">
      <div className="max-w-[558px]">
        <h2 className="text-[34px] font-extrabold leading-[38px]">Каждый бизнес заслуживает того, чтобы его замечали</h2>
        <p className="mt-5 max-w-[488px] text-xl leading-[25px]">
          Работаю с ограниченным количеством проектов одновременно, чтобы глубоко погружаться в задачи и находить лучшие решения
        </p>
      </div>
      <Button asChild className="w-fit px-10" data-testid="main-bottom-cta-button">
        <a href="mailto:raduzhnaya.el@gmail.com">Обсудить проект</a>
      </Button>
    </div>
  </section>
);
```

- [ ] **Step 7: Implement `Footer`**

Create `src/widgets/main-page/ui/Footer/Footer.tsx`:

```typescript
import { Send } from 'lucide-react';
import { navItems } from '../../model/content';

export const Footer = () => (
  <footer className="bg-cult-footer px-6 py-8 md:px-12">
    <div className="mx-auto grid max-w-page gap-8 md:grid-cols-[1fr_2fr_1.4fr] md:items-start">
      <div>
        <p className="text-[41px] font-black italic leading-none text-cult-ink">Ханами</p>
        <p className="mt-8 text-xs uppercase text-cult-muted">© 2026 Белова Е.А.</p>
      </div>
      <div>
        <nav className="flex flex-wrap gap-7 text-xs font-medium uppercase text-cult-ink" aria-label="Навигация в подвале">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-wrap gap-8 text-[10px] uppercase text-cult-muted">
          <span>Политика конфиденциальности</span>
          <span>Реквизиты</span>
        </div>
      </div>
      <div>
        <p className="text-sm uppercase text-cult-slate">связаться со мной</p>
        <a className="mt-2 block text-[22px] font-black leading-[23px] text-cult-slate" href="mailto:raduzhnaya.el@gmail.com">
          raduzhnaya.el@gmail.com
        </a>
        <div className="mt-4 flex gap-4 text-cult-slate">
          <a href="https://t.me/" aria-label="Telegram" data-testid="main-footer-telegram-link">
            <Send size={22} />
          </a>
          <a href="https://vk.com/" aria-label="VK" data-testid="main-footer-vk-link">
            vk
          </a>
        </div>
      </div>
    </div>
  </footer>
);
```

- [ ] **Step 8: Implement `MainPage` composition**

Create `src/widgets/main-page/ui/MainPage/MainPage.tsx`:

```typescript
import { BottomCta } from '../BottomCta/BottomCta';
import { Footer } from '../Footer/Footer';
import { Header } from '../Header/Header';
import { Hero } from '../Hero/Hero';
import { PricingSection } from '../PricingSection/PricingSection';
import { ProcessSection } from '../ProcessSection/ProcessSection';
import { TrustSection } from '../TrustSection/TrustSection';

export const MainPage = () => (
  <main className="min-h-screen bg-white">
    <Header />
    <Hero />
    <TrustSection />
    <ProcessSection />
    <PricingSection />
    <BottomCta />
    <Footer />
  </main>
);
```

- [ ] **Step 9: Run verification**

Run:

```bash
npm run build
```

Expected: production build succeeds.

- [ ] **Step 10: Commit landing sections**

Run:

```bash
git add src/widgets/main-page src/app/page.tsx
git commit -m "feat: implement cult main landing page"
```

---

### Task 6: Visual QA and Responsive Polish

**Files:**
- Modify: section files under `src/widgets/main-page/ui/**`
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts` if token tuning is needed

- [ ] **Step 1: Start dev server**

Run:

```bash
npm run dev
```

Expected: local server starts, usually at `http://localhost:3000`.

- [ ] **Step 2: Inspect desktop**

Open `http://localhost:3000`.

Check:

- hero has dark background;
- header stays compact and readable;
- hero text, CTA and rotated cards match Figma hierarchy;
- trust cards render as three cards;
- pricing renders as three readable cards;
- bottom CTA has background image, dark overlay, text and CTA;
- footer contains logo, nav, email and social links.

- [ ] **Step 3: Inspect mobile**

Set viewport to approximately `390 x 844`.

Check:

- no horizontal scroll;
- hero content remains readable;
- image cards do not overlap text;
- pricing cards stack in one column;
- footer stacks cleanly;
- all CTA links remain tappable.

- [ ] **Step 4: Apply focused polish**

If visual QA finds spacing or overflow issues, make only targeted changes in the affected section component. Keep the FSD structure unchanged.

Common expected adjustments:

```typescript
// Increase mobile spacing in a section wrapper
className="px-6 py-14 md:px-12 md:py-20"

// Hide dense desktop-only decorative card layout on narrow screens
className="hidden md:block"

// Keep long package text readable
className="text-base leading-6 md:text-lg md:leading-[22px]"
```

- [ ] **Step 5: Run final checks**

Run:

```bash
npm run lint
npm run build
```

Expected: both commands succeed.

- [ ] **Step 6: Commit QA polish**

Run:

```bash
git add src tailwind.config.ts
git commit -m "fix: polish cult main responsive layout"
```

---

## Self-Review

Spec coverage:

- Next.js SSR/SSG foundation: Task 1 and Task 3.
- FSD-lite structure: Task 3, Task 4, Task 5.
- Main page sections: Task 5.
- Figma assets: Task 2.
- Tailwind/shadcn stack: Task 1 and Task 3.
- SEO metadata and semantic HTML: Task 3 and Task 5.
- Responsive behavior: Task 5 and Task 6.
- Verification: Task 6.

Known implementation note:

- The proprietary `NauryzRedKeds` display font is not available in the repo. Task 3 maps `--font-display` to Jost for the first pass, as allowed by the spec.
