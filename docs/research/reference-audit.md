# Reference Audit

## Reference Identity
- URL: `https://nooir.webflow.io/`
- Template listing: `https://templates.webflow.com/html/nooir-website-template` (Oxyn Studio, Webflow)
- `robots.txt` result: `User-agent: * / Disallow: /` (HTTP 200). All automated crawling stopped immediately after detecting `Disallow: /`. No proprietary images, videos, copy, fonts, or stylesheets were downloaded or copied.

## Verified Observations (HTTP 200 probes)
- Main routes: `/`, `/about`, `/projects`, `/projects?9f173d2d_page=2`, `/blogs`, `/contact`
- Utility routes: `/style-guide`, `/licenses`, `/changelog`, `/instructions`, `/401`, `/404`
- Sample detail routes: `/project/neuro-vision`, `/blogs/how-strategy-shapes-stronger-and-more-memorable-brand-identities`
- `sitemap.xml`: HTTP 404 on reference host
- Observed script hosts on homepage: `ajax.googleapis.com`, `cdn.jsdelivr.net` (Lenis 1.3.11), `d3e54v103j8qbb.cloudfront.net`, `cdn.prod.website-files.com`
- Observed 7 project slugs and 6 journal slugs across index/pagination probes.

## Unverified / Limitation Notes
- Five reference screenshot filenames were named in the user prompt, but the binary image files were not present inside the workspace directory.
- Exact reference typography licensing, easing curves, video encoding parameters, and backend form provider were not audited further after respecting `robots.txt`.
