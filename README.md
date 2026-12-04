# Digital Portfolio — GitHub Pages

A clean, editorial light software engineering portfolio built with static HTML, CSS, and vanilla JavaScript—ready to host on GitHub's free `github.io` domain with zero build steps.

## What's Included

- `index.html` — Editorial layout with Hero, Dossier card, Featured Projects, Technical Index, Experience & Education, Engineering Notes, and Contact sections.
- `css/styles.css` — Light editorial design tokens, responsive layout, print styles, and modal styling.
- `js/projects.js` — Centralized project data array (edit this file to add/update projects).
- `js/main.js` — Category filtering, accessible project case-study modal, mobile navigation, and copy-email toast.
- `assets/favicon.svg` — Minimalist SVG monogram favicon.
- `.nojekyll` — Disables Jekyll processing on GitHub Pages so static files deploy as-is.

## Quick Customization

1. **`index.html`**: Search for `<!-- CUSTOMIZE:` comments to update your name, bio, location, education, experience timeline, GitHub/LinkedIn links, and email address.
2. **`js/projects.js`**: Update `window.PORTFOLIO_PROJECTS` with your real projects, GitHub repo URLs, and live demo URLs.

## Hosting on GitHub's Free Domain (`github.io`)

### Option A: Personal Site (`https://<username>.github.io`)
1. On GitHub, create a **public** repository named **`<username>.github.io`** (must match your exact GitHub username; leave "Add a README" unchecked).
2. Push this folder to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio"
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
3. In the repository's **Settings → Pages**, verify **Source** is set to **Deploy from a branch** (`main` / `/ (root)`). Your site will be live within 1–2 minutes at `https://<username>.github.io/`.

### Option B: Project Site (`https://<username>.github.io/<repo-name>`)
1. Create any public repository (e.g., `portfolio`).
2. Push this folder to `main`.
3. Go to **Settings → Pages**, choose **Deploy from a branch** → **`main`** → **`/ (root)`** → **Save**.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.
