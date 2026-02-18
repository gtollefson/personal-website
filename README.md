# Personal Academic Website

A Hugo Academic (Wowchemy) site, deployable via [Netlify](https://www.netlify.com/).

## Quick Start

### Local development

```bash
# Install Hugo (extended version required)
# macOS: brew install hugo
# Or use the version specified in netlify.toml

hugo server -D
```

Then open http://localhost:1313

### Deploy to Netlify

1. Push this repo to GitHub (create a new repo, don't fork)
2. Log in to [Netlify](https://app.netlify.com)
3. "Add new site" → "Import an existing project" → Connect GitHub
4. Select your repo — Netlify auto-detects the Hugo build from `netlify.toml`
5. Deploy

The site will build with `hugo --gc --minify` and publish the `public/` folder.

## Customization

See **CUSTOMIZATION.md** for a full guide on replacing placeholders with your info and adjusting the theme.
