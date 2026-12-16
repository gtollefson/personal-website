# CV workspace (not published)

Files here live under `content/building_resources/`, which Hugo excludes via `ignoreFiles` in `hugo.toml`. They are for you and for agents helping update résumés—not for the public site.

## What is public vs private

| Asset | Location | Published? |
|-------|----------|------------|
| Profile links (LinkedIn, GitHub, Scholar, ORCID, CV URL) | `data/site.yaml` → `links` | Yes (hero + CV download) |
| Canonical CV **PDF** on the site | `static/cv-resume/Tollefson_CV_Dec2026_web.pdf` | Yes |
| Editable CV **source** | `content/Tollefson_website_bundle/02_Tollefson_CV_Dec2026.md` (and Word in bundle) | No |
| Skills bank, variants, agent notes | `content/building_resources/cv/` | No |

Keep **one** “web” PDF filename stable in `data/site.yaml` unless you intentionally replace it after export.

## Workflow (short)

1. Edit prose in `02_Tollefson_CV_Dec2026.md` or a file under `variants/` (see `variants/README.md`).
2. Merge skills / emphasis from `skills.md` and `data/site.yaml` `emphasis` profiles as needed.
3. Paste into Word (`03_Tollefson_CV_Dec2026.docx`) or your usual template; export **web** PDF to `static/cv-resume/`.
4. Spot-check: header links, F31/awards, publications match `data/biblio.yaml`.
5. Commit when ready (private markdown + public PDF).

Agent instructions: see `CLAUDE.md`.