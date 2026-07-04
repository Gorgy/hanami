# CLAUDE.md — CULT Site Frontend

## Project Overview

Небольшой публичный сайт CULT по макету Figma. Проект строится на React через Next.js, с SSR/SSG и базой для SEO-продвижения.

## Key Commands

Команды нужно уточнить после инициализации проекта. Ожидаемый набор:

```bash
npm run dev
npm run build
npm run lint
npm run format
```

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI primitives
- Feature-Sliced Design (FSD-lite для небольшого сайта)

## Architecture

Используй `src/` как корень исходного кода.

```text
src/
  app/        # Next App Router, layouts, metadata, route files
  pages/      # FSD page composition, если экран требует отдельной композиции
  widgets/    # крупные секции страницы и самостоятельные блоки лендинга
  features/   # пользовательские сценарии: формы, отправка заявки, интерактивные flows
  entities/   # доменные сущности, если появятся устойчивые бизнес-объекты
  shared/     # UI primitives, lib, config, assets, styles
```

`src/app` отвечает за routing/layout/metadata. Содержательную композицию страницы выноси в FSD-слои, если файл маршрута начинает разрастаться.

## Path Aliases

```typescript
@app/*      -> src/app/*
@pages/*    -> src/pages/*
@widgets/*  -> src/widgets/*
@features/* -> src/features/*
@entities/* -> src/entities/*
@shared/*   -> src/shared/*
@assets/*   -> src/assets/*
```

Используй алиасы для межслойных импортов. Относительные импорты допустимы внутри одного слайса.

## UI / Styling Rules

- Базовый UI-стек: `shadcn/ui + Radix UI + Tailwind CSS`.
- shadcn-компоненты размещай в `src/shared/ui`.
- Не подключай Ant Design как базовую UI-библиотеку.
- Стилизацию веди через Tailwind utilities, CSS variables и `tailwind.config`.
- Для сложных локальных эффектов допустимы CSS modules, если Tailwind ухудшает читаемость.
- Цвета, типографика, радиусы и spacing из Figma сначала переносить в дизайн-токены, затем использовать через Tailwind/CSS variables.
- Для условных классов используй `cn` helper из `@shared/lib/cn`.

## TypeScript Conventions

- Types: `TMyType`.
- Interfaces: `IMyInterface`, только для расширения библиотечных типов.
- Enums: `EMyEnum` with `CAPS_SNAKE_CASE` values.
- Use `import type` for type-only imports.
- Named exports only. Исключение: файлы Next.js, где framework требует `default export` (`page.tsx`, `layout.tsx`, `error.tsx`, `loading.tsx`, `not-found.tsx`).
- No `any` without documented justification.

## React Component Rules

- Компоненты: `PascalCase`.
- Компонентные файлы: `PascalCase.tsx`.
- Props typed as `type TProps = { ... }`, destructured in function params.
- Default values in destructuring.
- `useCallback` только когда стабильная ссылка реально нужна.
- No async `useEffect` callbacks.
- Server Components использовать по умолчанию. Client Components помечать `'use client'` только когда нужен browser API, local state, effects или event handlers.

## Next.js Rules

- Используй App Router.
- Metadata задавай через `metadata` или `generateMetadata`.
- Публичные страницы должны быть пригодны для индексации: semantic HTML, корректные headings, alt для изображений, Open Graph.
- Для статичного контента предпочитай SSG/static rendering.
- Для изображений используй `next/image`, если нет технической причины использовать обычный `img`.
- Интерактивные блоки изолируй в client components ниже по дереву.

## Figma Rules

- Реализуй макет через реальные layout primitives, а не через абсолютное позиционирование всего экрана.
- Экспортируй из Figma только то, что должно быть bitmap/vector asset: изображения, логотипы, уникальные декоративные элементы.
- Стандартные интерактивы собирай через shadcn/Radix, не экспортируй их как картинки.
- SVG после экспорта нормализуй под `currentColor`, если это иконка.

## Testing / Verification

- Тестовые файлы по умолчанию не создаются.
- Перед завершением реализации запускай доступные `lint` и `build`.
- Для UI обязательно делай визуальную проверку в браузере на desktop и mobile widths.

## Hard Rules

- No imports from upper FSD layers.
- No bypassing a slice's public API.
- No OOP/classes for app code.
- No direct dependency on Ant Design unless separately approved for a specific admin-like surface.
- No large route files: если route file смешивает routing, UI, constants and helpers, разнести по FSD.
