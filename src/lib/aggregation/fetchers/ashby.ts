import { stripHtml } from "../infer";
import type { EmployerSource, RawJobPosting } from "../types";

interface AshbyJob {
  id: string;
  title: string;
  location: string;
  publishedAt: string;
  applyUrl: string;
  jobUrl?: string;
  descriptionPlain?: string;
  descriptionHtml?: string;
  isListed?: boolean;
}

interface AshbyResponse {
  jobs: AshbyJob[];
}

export async function fetchAshbyJobs(source: EmployerSource): Promise<RawJobPosting[]> {
  const url = `https://api.ashbyhq.com/posting-api/job-board/${source.boardId}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Ashby ${source.boardId}: HTTP ${res.status}`);
  }

  const data = (await res.json()) as AshbyResponse;

  return (data.jobs ?? [])
    .filter((job) => job.isListed !== false)
    .map((job) => ({
      externalId: job.id,
      title: job.title,
      description: job.descriptionPlain ?? stripHtml(job.descriptionHtml ?? ""),
      location: job.location,
      externalUrl: job.applyUrl || job.jobUrl || "",
      postedAt: job.publishedAt,
      sourceId: source.id,
      company: source.company,
      defaultCountry: source.defaultCountry,
      defaultCategory: source.defaultCategory,
    }))
    .filter((job) => job.externalUrl);
}
