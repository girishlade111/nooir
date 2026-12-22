# Production Configuration

## Required Environment Variables for Live Launch

```bash
NEXT_PUBLIC_SITE_URL=https://your-agency-domain.com
NEXT_PUBLIC_ALLOW_INDEXING=true

# Optional contact form webhook adapter
CONTACT_WEBHOOK_URL=https://your-endpoint.example/contact
CONTACT_WEBHOOK_TOKEN=replace-with-secret

# Optional newsletter provider webhook adapter
NEWSLETTER_WEBHOOK_URL=https://your-endpoint.example/newsletter
NEWSLETTER_WEBHOOK_TOKEN=replace-with-secret
```

## Pre-Launch Checklist

1. Replace placeholder brand fields in `src/config/site.ts` (brandName, legalName, contactEmail, socialLinks, timezone).
2. Replace concept case studies (`src/data/projects.ts`) and placeholder team profiles (`src/data/studio.ts`) with authorized client work and real team portraits.
3. Confirm pricing packages in `src/data/services.ts` or switch to `Custom Scope`.
4. Add real attributed testimonials and verified awards with URLs if displaying those blocks.
5. Replace `/privacy` and `/terms` template drafts with counsel-reviewed legal text.
6. Verify live form and newsletter webhooks with an authorized staging inbox before switching DNS.
