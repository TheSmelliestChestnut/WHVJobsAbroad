import type { RawJobPosting } from "../types";
import { stripHtml } from "../infer";

interface RemotiveJob {
  id: number;
  title: string;
  company_name: string;
  description: string;
  url: string;
  publication_date: string;
  candidate_required_location?: string;
}

interface RemotiveResponse {
  jobs: RemotiveJob[];
}

export async function fetchRemotiveJobs(sourceId: string): Promise<RawJobPosting[]> {
  const res = await fetch("https://remotive.com/api/remote-jobs", {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Remotive: HTTP ${res.status}`);

  const data = (await res.json()) as RemotiveResponse;

  return (data.jobs ?? []).map((job) => ({
    externalId: String(job.id),
    title: job.title,
    description: stripHtml(job.description).slice(0, 500),
    location: job.candidate_required_location || "Remote",
    externalUrl: job.url,
    postedAt: job.publication_date.slice(0, 10),
    sourceId,
    company: job.company_name,
    defaultCountry: "AU",
    defaultCategory: "office",
  }));
}
