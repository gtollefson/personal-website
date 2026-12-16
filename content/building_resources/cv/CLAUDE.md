# Maintaining George Tollefson’s CV (agent instructions)

Use this folder together with site data so the **public website** and **job-specific CVs** stay aligned without publishing private drafts.

## Sources of truth

1. **`data/site.yaml`** — Public links (`links.linkedin`, etc.), hero chips, about bullets, emphasis profiles (`emphasis.human_genetics`, `pipelines`, `surveillance`). Do not invent URLs; update here if a link changes sitewide.
2. **`data/biblio.yaml`** — Publication list, years, tags. CV publication section should match peer-reviewed entries unless the user asks for a shortened list for space.
3. **`data/experience.yaml`** — Site experience section; CV role bullets can be longer but should not contradict dates/titles here.
4. **`content/Tollefson_website_bundle/02_Tollefson_CV_Dec2026.md`** — Default full academic CV source (master narrative).
5. **`content/building_resources/cv/skills.md`** — Skill and method vocabulary for tailoring; safe to expand with bench/pipeline details not on the public page.
6. **`content/building_resources/cv/variants/`** — Optional forks (e.g. industry vs academic, human genetics vs malaria surveillance). Name files `cv-<slug>.md`.

## Public CV PDF

- Path: `static/cv-resume/Tollefson_CV_Dec2026_web.pdf` (or whatever `data/site.yaml` `links.cv` points to).
- The repo may also contain `Tollefson_CV_2026.pdf` or dated exports; only the file referenced in `site.yaml` is linked from the site.
- After markdown/Word edits, the user typically re-exports PDF manually. Remind them if the PDF still lacks a change (e.g. LinkedIn in the header).

## Header line (keep consistent everywhere)

Email · Location · website · GitHub · **LinkedIn** · Google Scholar · ORCID.

LinkedIn URL: `https://www.linkedin.com/in/georgeatollefson`

## Multiple CVs at once

- Keep **one master** (`02_Tollefson_CV_Dec2026.md`) with everything.
- For each application type, copy to `variants/cv-<slug>.md` and:
  - Reorder or shorten experience bullets (lead with the closest match).
  - Trim publications to ~5–8 “selected” if needed; keep full list in master.
  - Mirror emphasis language from `data/site.yaml` `emphasis.<profile>`.
- Export PDFs as `Tollefson_CV_YYYY-MM_<slug>.pdf` in this folder or a local `exports/` subfolder **not** linked from `site.yaml` unless the user wants that PDF public.

## Quality checks before handoff

- Dates and degree wording match master (PhD expected Spring 2028).
- F31 and Arnold fellowship names match `data/site.yaml` `about.awards`.
- Software: MIPTools, VIVA, INDELfindR — roles as on site (`data/tools.yaml`).
- No placeholder text; no links to wrong profiles.

## What not to do

- Do not add `building_resources/` paths to Hugo layouts or `data/` consumed by the homepage.
- Do not commit `.docx` secrets or applicant tracking passwords.
- Do not change `links.cv` to a job-specific variant without explicit user approval.