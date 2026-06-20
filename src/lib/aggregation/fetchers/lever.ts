import type { EmployerSource, RawJobPosting } from "../types";

interface LeverJob {
  id: string;
  text: string;
  descriptionPlain?: string;
  hostedUrl: string;
  createdAt: number;
  categories?: {
    location?: string;
    team?: string;
    commitment?: string;
  };
}

export async function fetchLeverJobs(source: EmployerSource): Promise<RawJobPosting[]> {
  const url = `https://api.lever.co/v0/postings/${source.boardId}?mode=json`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Lever ${source.boardId}: HTTP ${res.status}`);
  }

  const data = (await res.json()) as LeverJob[];

  return data.map((job) => ({
    externalId: job.id,
    title: job.text,
    description: job.descriptionPlain ?? "",
    location: job.categories?.location ?? "",
    externalUrl: job.hostedUrl,
    postedAt: new Date(job.createdAt).toISOString(),
    sourceId: source.id,
    company: source.company,
    defaultCountry: source.defaultCountry,
    defaultCategory: source.defaultCategory,
  }));
}
