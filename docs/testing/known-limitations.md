# Known Limitations

1. Placeholder Identity: Brand name (`Korta`), email (`hello@example-korta.studio`), timezone (`Europe/Zurich`), and social URLs in `src/config/site.ts` are configurable placeholders.
2. Concept Content: All 7 projects are labeled `Concept Study` with zero fabricated client outcomes or revenue stats. All 4 team members are labeled configurable role placeholders.
3. Testimonials & Awards: Intentionally rendered as honest empty states because no verified client quotes or awards were supplied.
4. Pricing: Marked as example estimates for development until confirmed by the studio owner.
5. Form & Newsletter Delivery: Implemented with validated server-side adapters defaulting to safe local development mode (`delivered: false`). Live delivery requires environment webhook configuration.
6. Image Generation Quota: 12 bespoke photographs were generated via `generate_image` before hitting model capacity/quota (`429 RESOURCE_EXHAUSTED`). The remaining 11 visual plates were authored as original minimalist architectural SVG graphics rendered with Sharp to WebP.
7. Legal Pages: `/privacy` and `/terms` are explicitly flagged template drafts requiring legal review.
8. Reference Screenshots: Filenames were listed in the prompt, though screenshot image binaries were not located in the workspace.
9. Reference `robots.txt`: Returned `Disallow: /`, so automated crawling stopped immediately after minimal public route discovery.
