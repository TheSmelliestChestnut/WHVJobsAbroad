# Free public job APIs

Plug in APIs here — **no API keys, no signup**. Set `enabled: true`, then run `npm run aggregate`.

| Platform | Docs / endpoint | Notes |
|----------|-----------------|-------|
| **Remotive** | https://remotive.com/api/remote-jobs | Remote jobs feed |
| **Remote OK** | https://remoteok.com/api | Must link back to Remote OK as source |
| **Arbeitnow** | https://www.arbeitnow.com/api/job-board-api | EU/international jobs |

## Add a feed

Edit `src/data/public-apis.ts`:

```ts
{
  id: "remotive",
  name: "Remotive",
  platform: "remotive",
  enabled: true,
}
```

Supported `platform` values: `remotive`, `remoteok`, `arbeitnow`.

## Refresh listings

```bash
npm run aggregate
```

Listings are written to `src/data/aggregated-jobs.ts` and appear on the site automatically.

## Employer ATS feeds (optional)

For individual company careers pages on Greenhouse/Lever/Ashby, see `src/data/sources.ts`.
