# Site rebuild changelog

## 2026-12-15 — Single-page custom Hugo layout (`feature/single-page-rebuild`)

- Replaced Wowchemy homepage with a YAML-driven single scrolling page (human genetics emphasis by default).
- Added DNA “curtain” intro: paired helix panels split apart on first visit each session; **Skip intro** control; respects `prefers-reduced-motion`.
- Publications from `data/biblio.yaml`; tools from `data/tools.yaml`; CV at `static/cv-resume/Tollefson_CV_Dec2026_web.pdf`.
- Removed GitHub Pages workflow; Netlify Hugo version updated to 0.139.4.
- Legacy Wowchemy config moved to `config/_wowchemy_legacy/` (not used at build time).

### Still open

- Figure 1 thumbnails and license verification for selected-work cards (placeholders shown).
- Confirm draft `my_role` lines and Proteinarium repository URL when available.
- MIPTools benchmark numbers not shown (per brief).