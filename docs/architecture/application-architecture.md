# Application Architecture

## Layers
1. Config (`src/config/site.ts`): Central brand identity, navigation, utility links, pagination size, and feature toggles.
2. Types (`src/types/content.ts`): Strict TypeScript models for projects, articles, structured content blocks, services, pricing, team, testimonials, FAQs, awards, and metrics.
3. Data (`src/data/*.ts`): Local validated collections structured cleanly to swap behind an external headless CMS later.
4. Repositories (`src/lib/repositories.ts`): Deterministic sorting, pagination with invalid-page clamping, reading-time calculation, and weighted related-content recommendations.
5. Adapters (`src/lib/adapters/submissions.ts`): Zod-validated contact and newsletter handlers with in-memory rate limiting, honeypot spam protection, and webhook provider switch.
6. Design System (`src/styles/tokens.css`, `src/styles/globals.css`): Single CSS custom-property theme layer powering mobile-first CSS Modules.

## Security Headers
Configured in `next.config.ts`: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`.
