import type { EmployerSource } from "@/lib/aggregation/types";

/**
 * Per-company ATS feeds (Greenhouse, Lever, Ashby) — disabled for now.
 * We are using the 3 free job-board APIs in `public-apis.ts` instead.
 * Re-enable entries here when you want to add specific employer careers pages.
 */
export const employerSources: EmployerSource[] = [];
