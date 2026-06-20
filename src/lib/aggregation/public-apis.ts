import { fetchArbeitnowJobs } from "./fetchers/arbeitnow";
import { fetchRemotiveJobs } from "./fetchers/remotive";
import { fetchRemoteOkJobs } from "./fetchers/remoteok";
import { rawToJob } from "./infer";
import type { PublicApiSource, PublicApiFetchResult } from "./public-api-types";
import type { Job } from "../types";

async function fetchPublicApi(source: PublicApiSource): Promise<PublicApiFetchResult> {
  try {
    let postings;
    switch (source.platform) {
      case "remotive":
        postings = await fetchRemotiveJobs(source.id);
        break;
      case "remoteok":
        postings = await fetchRemoteOkJobs(source.id);
        break;
      case "arbeitnow":
        postings = await fetchArbeitnowJobs(source.id);
        break;
    }
    return { source, jobs: postings };
  } catch (err) {
    return {
      source,
      jobs: [],
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function aggregatePublicApis(sources: PublicApiSource[]): Promise<{
  jobs: Job[];
  results: PublicApiFetchResult[];
}> {
  const enabled = sources.filter((s) => s.enabled !== false);
  const results = await Promise.all(enabled.map(fetchPublicApi));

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
