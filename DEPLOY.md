# Deploy to GitHub Pages (gtollefson.github.io)

## 1. Create the repository

On GitHub, create a **new repository** named:

```
gtollefson.github.io
```

*(If your GitHub username is different, use `yourusername.github.io` and update `baseurl` in `config/_default/config.yaml`.)*

## 2. Enable GitHub Pages

1. In your repo: **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**

## 3. Push your code

```bash
cd /Users/george/personal_website
git init
git add -A
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/gtollefson/gtollefson.github.io.git
git push -u origin main
```

## 4. Deploy

The included GitHub Action (`.github/workflows/hugo.yml`) runs on every push to `main`:
- Builds the site with Hugo
- Deploys to GitHub Pages

After the first push, wait 1–2 minutes. The site will be live at:

**https://gtollefson.github.io**

---

### Different username?

Edit `config/_default/config.yaml` and set:

```yaml
baseurl: 'https://YOUR_USERNAME.github.io/'
```

### Project site instead? (username.github.io/repo-name)

If you use a different repo name (e.g. `personal-website`), set:

```yaml
baseurl: 'https://gtollefson.github.io/personal-website/'
```
