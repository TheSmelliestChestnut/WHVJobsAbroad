import type { PublicApiSource } from "@/lib/aggregation/public-api-types";

/**
 * Free public job APIs — no API keys, no signup.
 * Set `enabled: true` to pull listings. Run `npm run aggregate` to refresh.
 */
export const publicApiSources: PublicApiSource[] = [
  {
    id: "remotive",
    name: "Remotive",
    platform: "remotive",
    enabled: true,
  },
  {
    id: "remoteok",
    name: "Remote OK",
    platform: "remoteok",
    enabled: true,
  },
  {
    id: "arbeitnow",
    name: "Arbeitnow",
    platform: "arbeitnow",
    enabled: true,
  },
];
