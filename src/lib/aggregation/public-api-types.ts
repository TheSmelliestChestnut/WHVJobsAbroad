/** Free public job-board APIs — no API keys required */
export type PublicApiPlatform = "remotive" | "remoteok" | "arbeitnow";

export interface PublicApiSource {
  id: string;
  name: string;
  platform: PublicApiPlatform;
  enabled?: boolean;
}

export interface PublicApiFetchResult {
  source: PublicApiSource;
  jobs: import("./types").RawJobPosting[];
  error?: string;
}
