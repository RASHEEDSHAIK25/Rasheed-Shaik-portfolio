# Deploy free forever (5–10 minutes)

Your site is a Next.js app — free on **Vercel** or **GitHub Pages** for personal portfolios.

---

## Option A — Vercel (recommended, easiest)

### Step 1 — Push code to GitHub

In PowerShell:

```powershell
cd C:\Users\shaik\Projects\rasheed-portfolio
git push
```

### Step 2 — Deploy on Vercel

1. Go to [https://vercel.com/dashboard](https://vercel.com/dashboard) → **Add New Project** → import `Rasheed-Shaik-portfolio`
2. **Build and Output Settings** (IMPORTANT):
   - **Framework Preset**: `Next.js`
   - **Build Command**: Leave default (`next build`) — toggle OFF
   - **Output Directory**: Leave default (`.next`) — **DO NOT override to `out`!** (Leave toggle OFF)
3. **Environment Variables** (Optional — only if using live site editor):

| Name | Value |
| :--- | :--- |
| `NEXT_PUBLIC_EDITOR_PASSWORD_HASH` | `0a7248e4edc657db23737e9cdbf6984549a940821a4dbf9e62c8f7bd2326e4a6` |

4. Click **Deploy**

### If you already got "routes-manifest.json couldn't be found" on Vercel:
1. In Vercel, open your project → **Settings** → **General**
2. Scroll to **Build & Development Settings**
3. Under **Output Directory**, turn **OFF** the toggle (it will reset to `Next.js default`)
4. Click **Save**
5. Go to the **Deployments** tab → Click `...` on the latest deployment → **Redeploy**

### Your live URL
Something like: **[https://rasheed-portfolio.vercel.app](https://rasheed-portfolio.vercel.app)**

Add this URL to your resume, LinkedIn, and GitHub profile.

**Cost:** $0 on Vercel Hobby plan.

---

## Option B — GitHub Pages (also free)

1. Repo → **Settings** → **Pages**
2. Source: **GitHub Actions**
3. Push is already on `main` — workflow runs automatically
4. Live at: **[https://RASHEEDSHAIK25.github.io/Rasheed-Shaik-portfolio/](https://RASHEEDSHAIK25.github.io/Rasheed-Shaik-portfolio/)**

---

## After deploy checklist

- Open live URL on phone  
- Test resume PDF downloads  
- Test role switcher (DS / Analyst / AI·ML)  
- LinkedIn → Featured → add portfolio link  
- Resume header → add portfolio URL
