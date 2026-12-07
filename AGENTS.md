# Инструкции для Codex — CULT site frontend

Отвечать на русском языке.

Проект — публичный сайт на Next.js по Figma-макету CULT. Базовый UI-стек: **shadcn/ui + Radix UI + Tailwind CSS**.

Перед реализацией нового UI-компонента агент обязан проверить документацию `shadcn/ui` и Radix UI на наличие готового или близкого аналога. Если аналогов несколько — сначала предложить варианты пользователю. Если аналогов нет — предложить другие варианты решения задачи до кастомной реализации.

## QA перед коммитом

- Перед каждым коммитом загружай навык [cult-qa](.agents/skills/cult-qa/SKILL.md) и прогоняй все согласованные [пользовательские сценарии](docs/qa/user-cases.md) на текущей версии сайта.
- Проверяй адаптивность и доступность всех готовых страниц, включая меню, раскрытые блоки и другие интерактивные состояния. Фиксируй результаты и сообщай о проваленных или заблокированных проверках до коммита.
- Для каждой новой страницы предложи пользователю сценарии с шагами и ожидаемым результатом. Новый сценарий добавляй в согласованный список и включай в обязательный прогон после подтверждения пользователя.

## Rule Loading

- Подробные правила лежат в [.cursor/rules](.cursor/rules).
- `alwaysApply: true` — базовые правила для файлов, попавших под `globs`.
- `alwaysApply: false` — подключаются семантически по теме задачи.
- Если семантическое правило подключено, его обязательные/критические секции обязательны для этой задачи.

## Базовые rules

- [fsd-architecture.mdc](.cursor/rules/fsd-architecture.mdc)
- [best-practices.mdc](.cursor/rules/best-practices.mdc)
- [observability-sentry.mdc](.cursor/rules/observability-sentry.mdc)
- [typescript.mdc](.cursor/rules/typescript.mdc)
- [shared-packages.mdc](.cursor/rules/shared-packages.mdc)
- [test-locators.mdc](.cursor/rules/test-locators.mdc)

## Контекстные rules

- [react.mdc](.cursor/rules/react.mdc) — компоненты, хуки, server/client components.
- [routing.mdc](.cursor/rules/routing.mdc) — Next.js App Router, layouts, metadata.
- [api-state-management.mdc](.cursor/rules/api-state-management.mdc) — API и клиентское состояние, если появятся динамические сценарии.
- [figma.mdc](.cursor/rules/figma.mdc) — реализация UI по Figma.
- [playwright-mcp-testing.mdc](.cursor/rules/playwright-mcp-testing.mdc) — UI-проверки через Playwright MCP.

## Priority

1. Локальные правила проекта.
2. Figma-макет и согласованные дизайн-токены.
3. Устойчивые паттерны соседних слайсов.
4. Релевантные repo skills.
5. Внешние рекомендации.
