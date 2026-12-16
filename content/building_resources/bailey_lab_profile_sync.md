# Bailey Lab profile page — sync when you have edit access

**URL:** https://baileylab.org/george  
**Not the same as:** official Brown directory → `brown_profile_sync.md` (https://pathobiology.biomed.brown.edu/people/george-tollefson)

**Status (Dec 2025):** Short legacy blurb on your advisor’s lab site; does not match your current site, CV, or hiring positioning.

Your **canonical** professional home for recruiters should stay: personal site → LinkedIn → Scholar/ORCID. Lab + Brown pages are **affiliation** links once they link back to your site and match your CV.

## Who to ask

- Lab admin / whoever maintains baileylab.org (Jeff Bailey lab web contact).
- Ask for: edit access **or** send them the block below to paste.

## Suggested lab-page content (adapt to their template)

**Title:** George A. Tollefson, PhD Candidate

**Role line:** PhD Candidate, Pathobiology · Bailey Laboratory · Brown University

**Summary (short):**  
George designs sequencing assays and builds computational genomics pipelines for human genetics and *Plasmodium falciparum* surveillance. He co-developed MIPTools, VIVA, and INDELfindR, and is first author on long-term Kenyan molecular surveillance of antimalarial drug resistance. NIH F31 NRSA fellow.

**Links (same everywhere):**
- Personal site: https://george-tollefson.netlify.app/ (update if custom domain)
- CV: https://george-tollefson.netlify.app/cv-resume/Tollefson_CV_Dec2026_web.pdf
- Google Scholar, GitHub, LinkedIn, ORCID — copy from `data/site.yaml` → `links`

**Photo:** use `static/images/headshot.png` (or lab’s preferred crop).

## SEO note

After the lab page is updated, add/confirm `links.lab_profile` in `data/site.yaml` (already set). JSON-LD `sameAs` includes that URL so search and AI tools see one consistent identity across Brown + your personal site.