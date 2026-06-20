import { stripHtml } from "../infer";
import type { EmployerSource, RawJobPosting } from "../types";

interface GreenhouseJob {
  id: number;
  title: string;
  updated_at: string;
  absolute_url: string;
  content?: string;
  location?: { name: string };
}

interface GreenhouseResponse {
  jobs: GreenhouseJob[];
}

export async function fetchGreenhouseJobs(
  source: EmployerSource,
): Promise<RawJobPosting[]> {
  const url = `https://boards-api.greenhouse.io/v1/boards/${source.boardId}/jobs?content=true`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Greenhouse ${source.boardId}: HTTP ${res.status}`);
  }

  const data = (await res.json()) as GreenhouseResponse;

  return (data.jobs ?? []).map((job) => ({
    externalId: String(job.id),
    title: job.title,
    description: stripHtml(job.content ?? ""),
    location: job.location?.name ?? "",
    externalUrl: job.absolute_url,
    postedAt: job.updated_at,
    sourceId: source.id,
    company: source.company,
    defaultCountry: source.defaultCountry,
    defaultCategory: source.defaultCategory,
  }));
}
