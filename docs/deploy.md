# Deploy WHV Jobs to the web

Your project **is** the website — a Next.js app. To go live, push it to GitHub and deploy on **Vercel** (free, built for Next.js).

## Step 1 — Push to GitHub

In a terminal:

```bash
cd ~/whv-marketplace
git add .
git commit -m "Initial WHV job marketplace"
```

Create a new repo on [github.com/new](https://github.com/new) (e.g. `whv-marketplace`), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/whv-marketplace.git
git branch -M main
git push -u origin main
```

## Step 2 — Deploy on Vercel (free)

1. Go to [vercel.com](https://vercel.com) and sign up (GitHub login is easiest).
2. Click **Add New → Project**.
3. Import your `whv-marketplace` repo.
4. Leave settings as default — Vercel detects Next.js automatically.
5. Click **Deploy**.

In ~2 minutes you get a live URL like `https://whv-marketplace.vercel.app`.

Each deploy runs `npm run aggregate` then `next build`, so job listings are refreshed from the 3 public APIs.

## Step 3 — Custom domain (optional)

In the Vercel project:

1. **Settings → Domains**
2. Add your domain (e.g. `whvjobs.com.au`)
3. Follow DNS instructions at your registrar (Crazy Domains, GoDaddy, Cloudflare, etc.)

## Other hosts

| Host | Notes |
|------|--------|
| **Vercel** | Easiest for Next.js — recommended |
| **Netlify** | Works; connect GitHub repo, build command `npm run build` |
| **Cloudflare Pages** | Free; set build command to `npm run build`, output is automatic |

## Refreshing jobs on a schedule

Jobs refresh automatically on every deploy. For daily updates without redeploying code:

1. Vercel **Cron Jobs** (Pro plan), or
2. GitHub Action on a schedule that runs `npm run aggregate`, commits, and pushes (triggers redeploy)

For launch, redeploying manually or pushing a small change is enough.

## Local vs live

| | Local | Live |
|---|--------|------|
| URL | `http://localhost:3000` | `https://your-app.vercel.app` |
| Start | `npm run dev` | Automatic on git push |
| Jobs | `npm run aggregate` | Runs during `npm run build` on deploy |
