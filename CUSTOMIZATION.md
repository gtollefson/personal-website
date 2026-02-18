# Customization Guide

Use this guide to replace placeholders with your own information and adjust the site to your preferences.

---

## 1. Core Identity & Contact

### Author profile
**File:** `content/authors/admin/_index.md`

- `title` — Your full name
- `email` — Your email
- `bio` — Short research interests/bio
- `role` — e.g., "PhD Student", "Postdoc", "Assistant Professor"
- `education.courses` — Degrees (PhD, MS, BS, etc.). Remove MD/medical entries if not applicable
- `interests` — Research areas
- `organizations` — Current institution with URL
- `social` — LinkedIn, GitHub, Google Scholar, ORCID links
- Replace the bio paragraph with your own narrative
- **Avatar:** Add `avatar.jpg` to `content/authors/admin/` (square image, ~400×400px)

### Site config
**File:** `config/_default/config.yaml`

- `title` — Site title (your name)
- `baseurl` — Keep `'/'` for Netlify (it sets this automatically), or set to `'https://yourdomain.com/'` if using a custom domain

### Contact & address
**File:** `config/_default/params.yaml`

- Uncomment and set `email` and `phone` if desired
- Update `address` and `coordinates` for the contact map (or leave empty to hide)

---

## 2. Content Sections

### Publications
Add publications in `content/publication/`:

1. Create a folder per publication, e.g. `content/publication/smith-my-paper-2026/`
2. Add `index.md` with frontmatter like:

```yaml
---
title: "Your Paper Title"
authors:
  - admin  # or create another author in content/authors/
date: 2026-01-15
publication_types: ["2"]  # 2 = journal article
---
```

3. Add `cite.bib` for automatic citation formatting

Or use the blogdown/R workflow if you prefer.

### Projects
Add projects in `content/project/`:

1. Create a folder, e.g. `content/project/my-project/`
2. Add `index.md` with title, description, links, tags

### Blog posts
Add posts in `content/blog/`:

```yaml
---
title: "Post Title"
authors:
  - admin
date: 2026-01-15
---
```

### CV/Resume
Place your CV as `static/cv-resume/cv.pdf` — it will appear in the About section.

---

## 3. Layout & Appearance

### Homepage widgets
**Folder:** `content/home/`

Widget files control what appears and in what order. Each has `active: true/false` and `weight` (order).

- `about.md` — About Me
- `publications.md` — Recent Publications
- `projects.md` — Projects
- `blog.md` — Recent blog posts
- `experience.md` — Employment/education timeline
- `skills.md` — Skills
- `accomplishments.md` — Certifications/awards
- `talks.md` — Talks
- `contact.md` — Contact form/info
- `hero.md` — Hero banner (set `active: true` for a splash)
- `featured.md` — Featured content
- `gallery.md` — Image gallery
- `demo.md` — Demo widget
- `tags.md` — Tag cloud

Set `active: true` on widgets you want, `active: false` on the rest. Adjust `weight` to change order.

### Theme and colors
**File:** `config/_default/params.yaml`

- `theme` — Built-in themes: `minimal`, `ocean`, `forest`, `apogee`, `1950s`, `dark`, `coffee`, etc. See `themes/.../data/themes/` for options
- `day_night` — `true` to allow dark/light mode toggle
- `font_size` — `XS`, `S`, `M`, `L`, `XL`
- `font` — Font set; `custom_fonts` uses `data/fonts/custom_fonts.toml`

**Custom theme colors:** `data/themes/primary.toml` (or the theme file you’re using)

### Navigation
**File:** `config/_default/menus.yaml`

Edit `main` to add, remove, or reorder nav links. Use `#about`, `#publications`, etc. to link to homepage sections.

---

## 4. Optional Tweaks

- **Footer:** `layouts/partials/site_footer.html` — Edit credits and links
- **SEO:** `config/_default/params.yaml` — `description`, `twitter`, `org_name`
- **Analytics:** Add your Google Analytics ID in `params.yaml` under `marketing.google_analytics`
- **Comments:** Configure Disqus or Commento in `params.yaml` if you want comments on posts

---

## 5. Deploy to Netlify

1. Create a new GitHub repo and push this project
2. Connect the repo to Netlify; build settings are in `netlify.toml`
3. Optional: Add a custom domain in Netlify’s site settings
