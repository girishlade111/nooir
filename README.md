# Korta Studio

Original creative digital agency website built with Next.js App Router, TypeScript, CSS Modules, and semantic design tokens. Inspired by the functional scope and editorial pacing of modern agency templates (researched from `https://nooir.webflow.io/`), while establishing a completely distinct visual identity, brand system, typography, color polarity, copy, and media suite.

## Architecture

- Framework: Next.js 15 (App Router) + React 19 + TypeScript (strict)
- Styling: Global CSS custom properties (`src/styles/tokens.css`, `src/styles/globals.css`) + CSS Modules
- Visual System: Warm pale stone (`#F4F2EC`), deep graphite (`#141618`), vivid cobalt accent (`#1F4BFF`)
- Typography: Syne (display), DM Sans (body), JetBrains Mono (metadata), loaded via `next/font/google`
- Validation: Zod client and server schemas
- Media Pipeline: Sharp WebP optimization + FFmpeg H.264 MP4 hero motion loops (`scripts/optimization/build-assets.mjs`)
- Testing: Vitest unit tests + Playwright E2E + axe-core WCAG 2.2 AA scans

## Routes

- `/` - Homepage (hero with 3 video/image tabs, featured work, philosophy, expandable services catalog, interactive pointer/touch/keyboard contact sheet, capabilities, verified build facts, example packages, honest client-perspectives slot, journal trio, FAQ, CTA, footer)
- `/about` - Agency story, principles, configurable team seats, capabilities, honest recognition/recruitment blocks, FAQ
- `/projects` and `/projects?page=2` - 7 concept case studies with 6-per-page pagination
- `/project/[slug]` - Full case study template with gallery lightbox and deterministic related projects
- `/blogs` - Editorial journal index with featured essay + 5 essays
- `/blogs/[slug]` - Structured block article reader with reading progress bar and related articles
- `/contact` - Inquiry form with custom accessible ARIA listbox, query-param service preselection, honeypot, rate limiting, local dev adapter
- `/style-guide`, `/licenses`, `/changelog`, `/instructions`, `/privacy`, `/terms`, `not-found.tsx`

## Commands

```bash
npm run dev              # Local development server
npm run validate:content # Check slugs, asset paths, zero emoji, zero em-dashes, zero native select
npm run typecheck        # TypeScript strict check
npm test                 # Vitest unit suite
npm run build            # Production build
npm run start            # Production preview server
npm run test:e2e         # Playwright E2E + axe-core suite
```

## Production Configuration

See `docs/deployment/production-configuration.md` for setting `CONTACT_WEBHOOK_URL`, `NEWSLETTER_WEBHOOK_URL`, `NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_ALLOW_INDEXING`.
