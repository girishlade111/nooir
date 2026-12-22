# Asset Provenance

Full machine-readable manifest: `research/manifests/assets.json` (26 verified entries).

## Summary
- 12 original AI-generated editorial photographs (`generate_image`), preserved untouched in `assets/originals/images/` and optimized to WebP derivatives in `public/assets/`.
- 11 original code-authored modernist architectural SVG artwork plates rendered via Sharp to PNG originals (`assets/originals/images/`) and WebP derivatives (`public/assets/`). Generated to maintain 100% unique visual coverage after image-generation model quota returned HTTP 429 (`RESOURCE_EXHAUSTED`).
- 3 subtle-motion H.264 MP4 hero loop videos rendered via FFmpeg 8.1.1 from the 3 generated hero scenes into `public/assets/motion/` (`1280x720`, 24fps, 8s, muted, `+faststart`).
- Fonts: Syne, DM Sans, JetBrains Mono via `next/font/google` (SIL Open Font License).

Zero proprietary assets from `nooir.webflow.io` are used anywhere in this repository.
