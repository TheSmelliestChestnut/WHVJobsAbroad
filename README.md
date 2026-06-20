# WHV Jobs — Working Holiday Marketplace

Job seekers browse listings here; **Apply** sends them to the employer's site.

## Quick start

Requires [Node.js 20+](https://nodejs.org/).

```bash
cd ~/whv-marketplace
npm install
npm run aggregate   # pull ~230 live jobs from 3 free APIs
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Active feeds (no API keys)

Configured in **`src/data/public-apis.ts`**:

| API | Endpoint |
|-----|----------|
| Remotive | `remotive.com/api/remote-jobs` |
| Remote OK | `remoteok.com/api` |
| Arbeitnow | `arbeitnow.com/api/job-board-api` |

Refresh listings anytime:

```bash
npm run aggregate
```

Output goes to `src/data/aggregated-jobs.ts` (auto-generated, don't edit).

## Later

- **`src/data/sources.ts`** — add per-company ATS feeds when ready
- **`src/data/jobs.ts`** — manual one-off listings

## Deploy to the web

This project **is** your website. See **[docs/deploy.md](docs/deploy.md)** for the full guide.

**Short version:**

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com) → Deploy
3. You get a live URL like `https://whv-marketplace.vercel.app`

Optional: add a custom domain in Vercel settings.

## Remote OK attribution

Remote OK's API terms require linking back to them as a source on your live site.
