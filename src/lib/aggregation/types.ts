import type { CountryCode, JobCategory } from "../types";

export type AtsPlatform = "greenhouse" | "lever" | "smartrecruiters" | "ashby";

export interface EmployerSource {
  /** Unique key, e.g. "sunbelt-greenhouse" */
  id: string;
  company: string;
  platform: AtsPlatform;
  /**
   * Platform-specific board identifier:
   * - Greenhouse: token from jobs.greenhouse.io/{token}
   * - Lever: site name from jobs.lever.co/{site}
   * - SmartRecruiters: company slug from jobs.smartrecruiters.com/{slug}
   */
  boardId: string;
  defaultCountry: CountryCode;
  defaultCategory?: JobCategory;
  /**
   * Import every job from this employer — use for labour-hire firms,
   * farm contractors, hostel groups, etc. that you know hire WHV holders.
   */
  whvFriendly?: boolean;
  /**
   * Also import jobs in these countries (matched from location text).
   * Combined with keyword filter: job passes if WHV keyword OR location matches.
   */
  locationCountries?: CountryCode[];
  extraKeywords?: string[];
  enabled?: boolean;
}

export interface RawJobPosting {
  externalId: string;
  title: string;
  description: string;
  location: string;
  externalUrl: string;
  postedAt: string;
  sourceId: string;
  company: string;
  defaultCountry: CountryCode;
  defaultCategory?: JobCategory;
}

export interface FetchResult {
  source: EmployerSource;
  jobs: RawJobPosting[];
  error?: string;
}
