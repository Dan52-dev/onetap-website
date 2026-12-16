# 💳 OneTap — сайт компании

**Официальный сайт OneTap: NFC-карточки для бизнеса в Павлодаре.** Клиент прикладывает телефон к карточке на стойке и сразу попадает на страницу отзывов компании в 2ГИС. Сайт рассказывает о продукте, показывает тарифы и собирает заявки.

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?logo=tailwindcss&logoColor=white) ![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?logo=cloudflare&logoColor=white)

## Что внутри

- **Лендинг:** главный экран, как это работает, преимущества, тарифы, ответы на частые вопросы.
- **Заявки и связь:** формы, WhatsApp, Instagram.
- **SEO:** метаданные, Open Graph-картинка, sitemap и robots.
- **Edge-хостинг:** Cloudflare Workers, база D1 и хранилище R2, страница открывается быстро из любой точки.

## Стек

Next.js 16 (App Router, RSC) на Vite через vinext, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Cloudflare Workers, Biome.

## Запуск

Нужен [Bun](https://bun.sh).

```bash
bun install
cp .env.example .env.local   # заполнить переменные
bun run dev                  # локальная разработка
bun run deploy               # деплой на Cloudflare Workers
```

| Команда | Что делает |
|---|---|
| `bun run dev` | Сервер разработки |
| `bun run build` | Продакшн-сборка |
| `bun run typecheck` | Проверка типов |
| `bun run check` | Линтер и форматирование (Biome) |
| `bun run test` | Тесты |

---

Разработка: [Даниил Живилов](https://github.com/ZhivilovDaniil). Нужен похожий сайт? Напишите.
