# Archived project PDFs

These reports are retained as implementation references, but they are intentionally excluded from the website and Vercel deployments.

Do not move them into `public/` or link to them from site content unless they are meant to become publicly downloadable again. Retired website URLs are handled by `src/app/projects/[filename]/route.js` and return HTTP 410 with an `X-Robots-Tag: noindex` header so search engines can remove old results.
