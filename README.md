# 💳 OneTap — company website

**Official website of OneTap: NFC cards for businesses in Pavlodar, Kazakhstan.** A customer taps their phone on a card at the counter and lands straight on the company's review page in 2GIS. The site presents the product, shows pricing and collects leads.

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?logo=tailwindcss&logoColor=white) ![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?logo=cloudflare&logoColor=white)

## What's inside

- **Landing page:** hero, how it works, benefits, pricing, FAQ.
- **Leads and contact:** forms, WhatsApp, Instagram.
- **SEO:** metadata, Open Graph image, sitemap and robots.
- **Edge hosting:** Cloudflare Workers with D1 database and R2 storage, fast from anywhere.

## Stack

Next.js 16 (App Router, RSC) on Vite via vinext, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Cloudflare Workers, Biome.

## Getting started

Requires [Bun](https://bun.sh).

```bash
bun install
cp .env.example .env.local   # fill in the variables
bun run dev                  # local development
bun run deploy               # deploy to Cloudflare Workers
```

| Command | What it does |
|---|---|
| `bun run dev` | Dev server |
| `bun run build` | Production build |
| `bun run typecheck` | Type check |
| `bun run check` | Lint and format (Biome) |
| `bun run test` | Tests |

---

Built by [Daniil Zhivilov](https://github.com/ZhivilovDaniil). Need a site like this? Get in touch.
