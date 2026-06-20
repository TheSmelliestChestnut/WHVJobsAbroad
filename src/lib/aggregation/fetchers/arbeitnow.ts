import type { RawJobPosting } from "../types";
import { stripHtml } from "../infer";

interface ArbeitnowJob {
  slug: string;
  title: string;
  company_name: string;
  description: string;
  location: string;
  remote: boolean;
  url: string;
  created_at: number;
  visa_sponsorship?: boolean;
}

interface ArbeitnowResponse {
  data: ArbeitnowJob[];
}

export async function fetchArbeitnowJobs(sourceId: string): Promise<RawJobPosting[]> {
  const res = await fetch("https://www.arbeitnow.com/api/job-board-api", {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Arbeitnow: HTTP ${res.status}`);

  const data = (await res.json()) as ArbeitnowResponse;

  return (data.data ?? []).map((job) => ({
    externalId: job.slug,
    title: job.title,
    description: stripHtml(job.description).slice(0, 500),
    location: job.remote ? `${job.location} (Remote)` : job.location,
    externalUrl: job.url,
    postedAt: new Date(job.created_at * 1000).toISOString().slice(0, 10),
    sourceId,
    company: job.company_name,
    defaultCountry: "AU",
    defaultCategory: "office",
  }));
}
