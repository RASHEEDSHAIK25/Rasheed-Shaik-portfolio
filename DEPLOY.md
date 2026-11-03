# Deploy your portfolio (5 minutes)

This site builds to a static **`out/`** folder — works on any free host.

## 1. Vercel (easiest — recommended)

1. Push this folder to GitHub: `git push`
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import `Rasheed-Shaik-portfolio`.
3. In **Build and Output Settings**:
   - **Framework Preset**: `Next.js`
   - **Build Command**: Default (`next build`) — toggle OFF
   - **Output Directory**: Default (`.next`) — **toggle OFF (Do NOT set to `out`)**
4. Click **Deploy**.
5. You get a live URL like `rasheed-portfolio.vercel.app`.

> **Note on "routes-manifest.json couldn't be found" error:**
> If you see this error on Vercel, it means the **Output Directory** setting in your Vercel Dashboard was overridden to `out`.
> **Fix:** Go to **Project Settings** → **General** → **Build & Development Settings**, turn **OFF** the "Output Directory" toggle, click **Save**, and **Redeploy**.

---

## 2. Netlify

1. Push to GitHub: `git push`
2. [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**.
3. Build settings are read from `netlify.toml` automatically (`npm run build`, publish directory: `out`).
4. Click **Deploy**.

---

## 3. GitHub Pages (free, uses your GitHub username)

1. Push this repo to GitHub (e.g. repo name `Rasheed-Shaik-portfolio`).
2. Repo **Settings** → **Pages** → Source: **GitHub Actions**.
3. Push to `main` — the workflow in `.github/workflows/deploy.yml` builds and deploys.
4. Live at: `https://RASHEEDSHAIK25.github.io/Rasheed-Shaik-portfolio/`

The workflow sets `NEXT_PUBLIC_BASE_PATH` automatically from the repo name.

---

## 4. Manual upload (any static host)

```bash
npm install
npm run build
```

Upload the **`out/`** folder to:

- Cloudflare Pages (drag & drop)
- Firebase Hosting
- Any static web server

Preview locally:

```bash
npm run preview
```

Open http://localhost:3000

---

## Put the link on your resume & LinkedIn

After deploy, add your URL to:

- Resume header: `https://rasheed-portfolio.vercel.app`
- LinkedIn **Featured** section & **Contact info** Website
- GitHub profile **Website**
- LinkedIn announcement post
