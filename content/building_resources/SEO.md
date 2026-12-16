# SEO checklist (not published on site)

## In the repo

- `data/site.yaml` → `seo` (title, description, OG image, optional `canonical_url`)
- `layouts/partials/seo.html` (meta, Open Graph, Twitter, JSON-LD Person + ProfilePage)
- `layouts/robots.txt` → points to `/sitemap.xml` (Hugo generates sitemap in production builds)

## After deploy

1. [Google Search Console](https://search.google.com/search-console): add property for your URL, submit sitemap `https://<your-domain>/sitemap.xml`.
2. **Custom domain** (optional): Netlify → Domain settings → add domain → set `hugo.toml` `baseURL` and `data/site.yaml` `seo.canonical_url` to `https://yourdomain.com/` (trailing slash).
3. LinkedIn / GitHub / ORCID / Scholar: same homepage URL everywhere.
4. **Brown Pathobiology** (`links.brown_profile`): sync via `building_resources/brown_profile_sync.md` when the program updates your directory entry.
5. **Bailey Lab** (`links.lab_profile`): sync via `building_resources/bailey_lab_profile_sync.md` (advisor’s lab site, separate from Brown).
4. Test previews: [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/), [opengraph.xyz](https://www.opengraph.xyz/).

## Verify locally

```bash
hugo --minify && grep -E 'og:|application/ld\+json' public/index.html | head
ls public/sitemap.xml public/robots.txt
```