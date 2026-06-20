import { aggregatePublicApis } from "./public-apis";
import { fetchAshbyJobs } from "./fetchers/ashby";
import { fetchGreenhouseJobs } from "./fetchers/greenhouse";
import { fetchLeverJobs } from "./fetchers/lever";
import { fetchSmartRecruitersJobs } from "./fetchers/smartrecruiters";
import { filterPostingsForSource } from "./filter";
import { rawToJob } from "./infer";
import type { EmployerSource, FetchResult } from "./types";
import type { Job } from "../types";

async function fetchFromSource(source: EmployerSource): Promise<FetchResult> {
  try {
    let postings;
    switch (source.platform) {
      case "greenhouse":
        postings = await fetchGreenhouseJobs(source);
        break;
      case "lever":
        postings = await fetchLeverJobs(source);
        break;
      case "smartrecruiters":
        postings = await fetchSmartRecruitersJobs(source);
        break;
      case "ashby":
        postings = await fetchAshbyJobs(source);
        break;
    }

    const filtered = filterPostingsForSource(postings, source);
    return { source, jobs: filtered };
  } catch (err) {
    return {
      source,
      jobs: [],
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function aggregateJobs(sources: EmployerSource[]): Promise<{
  jobs: Job[];
  results: FetchResult[];
}> {
  const enabled = sources.filter((s) => s.enabled !== false);
  const results = await Promise.all(enabled.map(fetchFromSource));

  const seen = new Set<string>();
  const jobs: Job[] = [];

  for (const result of results) {
    for (const posting of result.jobs) {
      if (seen.has(posting.externalUrl)) continue;
      seen.add(posting.externalUrl);
      jobs.push(rawToJob(posting));
    }
  }

  jobs.sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime(),
  );

  return { jobs, results };
}

export type { EmployerSource, FetchResult };

export async function aggregateAll({
  employerSources,
  publicApiSources,
}: {
  employerSources: EmployerSource[];
  publicApiSources: import("./public-api-types").PublicApiSource[];
}): Promise<{ jobs: Job[]; employerResults: FetchResult[]; publicApiResults: import("./public-api-types").PublicApiFetchResult[] }> {
  const [employers, apis] = await Promise.all([
    aggregateJobs(employerSources),
    aggregatePublicApis(publicApiSources),
  ]);

  const seen = new Set<string>();
  const jobs: Job[] = [];

  for (const job of [...employers.jobs, ...apis.jobs]) {
    if (seen.has(job.externalUrl)) continue;
    seen.add(job.externalUrl);
    jobs.push(job);
  }

  jobs.sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime(),
  );

  return {
    jobs,
    employerResults: employers.results,
    publicApiResults: apis.results,
  };
}
