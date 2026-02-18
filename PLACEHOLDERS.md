# Placeholder Checklist — Replace with Your Information

Use this document to systematically fill out all placeholders. Check off each item as you complete it.

**Note:** Author profile and publications were populated from [ORCID 0000-0002-7924-7844](https://orcid.org/0000-0002-7924-7844).

---

## Quick Reference

| # | File | Field | Replace | Status |
|---|------|-------|---------|--------|
| 1 | `config/_default/config.yaml` | title | George A. Tollefson | [x] |
| 2 | `config/_default/params.yaml` | email | Your email | [ ] |
| 3 | `content/authors/admin/_index.md` | Full author profile | Filled from ORCID | [x] |
| 4 | `content/authors/admin/` | avatar.jpg | Your photo | [ ] |
| 5 | `content/authors/admin/_index.md` | social.github | https://github.com/gtollefson | [x] |
| 6 | `static/cv-resume/cv.pdf` | (add file) | Your CV PDF — **see below** | [ ] |

---

## Section A: Author Profile

**File:** `content/authors/admin/_index.md`

| Line(s) | Field | Current Placeholder | Replace With |
|---------|-------|--------------------|--------------|
| 3 | bio | `Your research interests and brief bio go here.` | Your 1–2 sentence bio |
| 6 | education.courses[0].course | `PhD in [Your Field]` | e.g. `PhD in Computational Biology` |
| 7 | education.courses[0].institution | `[Your University]` | Your university name |
| 8 | education.courses[0].year | `[Year]` | e.g. `2026` |
| 10 | education.courses[1].course | `[Previous Degree]` | e.g. `BS in Computer Science` |
| 11 | education.courses[1].institution | `[Institution]` | Previous institution |
| 12 | education.courses[1].year | `[Year]` | e.g. `2022` |
| 13 | email | `your.email@example.com` | Your real email |
| 15–17 | interests | `[Your Research Area 1]` etc. | Your research areas |
| 19 | organizations.name | `[Your Institution]` | Current institution |
| 20 | organizations.url | `https://example.com/` | Institution URL |
| 21 | role | `[Your Role - e.g., PhD Student, Postdoc, Researcher]` | Your current role |
| 28 | social.linkedin | `https://www.linkedin.com/in/yourprofile` | Your LinkedIn URL |
| 31 | social.github | `https://github.com/yourusername` | Your GitHub URL |
| 34 | social.google-scholar | `...?user=YOUR_ID` | Your Google Scholar user ID |
| 37 | social.orcid | `0000-0000-0000-0000` | Your ORCID iD |
| 40 | title | `Your Name` | Your full name |
| 43–45 | Bio paragraph | `Replace this paragraph...` | Your narrative bio |

---

## Section B: Site Config

### B1. `config/_default/config.yaml`

| Line | Field | Current Placeholder | Replace With |
|------|-------|--------------------|--------------|
| 7 | title | `Your Name` | Your name (site title) |
| 8 | baseurl | `'/'` | Keep `'/'` for Netlify; or `'https://yourdomain.com/'` for custom domain |

### B2. `config/_default/params.yaml`

| Line | Field | Current Placeholder | Replace With |
|------|-------|--------------------|--------------|
| 23 | email | `# email: your.email@example.com` | Uncomment and add your email |
| 26–36 | address | Empty strings | Street, city, region, postcode, country, country_code (optional) |
| 33–35 | coordinates | Empty strings | latitude, longitude (optional, for map) |

---

## Section C: Media & Files

| Location | Action | Notes |
|----------|--------|-------|
| `content/authors/admin/avatar.jpg` | Add file | Square image, ~400×400px recommended |
| **`static/cv-resume/cv.pdf`** | **Add your CV here** | Place your current CV PDF in this path. The About section will show a download link. |

---

## Section D: Optional / Later

| File | What to Update |
|------|----------------|
| `config/_default/params.yaml` | `marketing.google_analytics` — if using analytics |
| `config/_default/params.yaml` | `marketing.google_site_verification` — if verifying site |
| `layouts/partials/site_footer.html` | Footer credits/links if desired |
| `content/home/*.md` | Enable/disable widgets (set `active: true/false`), reorder by `weight` |

---

## Fill-Out Order (Suggested)

1. **Identity:** Section A (author profile) + B1 (config title)
2. **Contact:** Section B2 (params email, address) + A (email, social links)
3. **Media:** Section C (avatar, CV)
4. **Deploy:** Push to GitHub → Netlify
5. **Content:** Add publications, projects, blog posts as needed
6. **Optional:** Section D

---

## Template Copy-Paste (Author Block)

For quick editing, here is the YAML block from `content/authors/admin/_index.md` with clear placeholders:

```yaml
title: YOUR_FULL_NAME
email: "your.email@example.com"
role: YOUR_ROLE  # e.g., PhD Student, Postdoc
bio: YOUR_BIO_ONE_SENTENCE

education:
  courses:
  - course: PhD in YOUR_FIELD
    institution: YOUR_UNIVERSITY
    year: 'YEAR'
  - course: PREVIOUS_DEGREE
    institution: PREVIOUS_INSTITUTION
    year: 'YEAR'

interests:
- INTEREST_1
- INTEREST_2
- INTEREST_3

organizations:
- name: "YOUR_INSTITUTION"
  url: https://your-institution-url.edu/

social:
- icon: paper-plane
  icon_pack: fas
  link: /#contact
- icon: linkedin
  icon_pack: fab
  link: https://www.linkedin.com/in/YOUR_LINKEDIN
- icon: github
  icon_pack: fab
  link: https://github.com/YOUR_GITHUB
- icon: google-scholar
  icon_pack: ai
  link: https://scholar.google.com/citations?user=YOUR_SCHOLAR_ID
- icon: orcid
  icon_pack: ai
  link: https://orcid.org/YOUR_ORCID_ID
```
