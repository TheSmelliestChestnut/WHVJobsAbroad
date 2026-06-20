import type { RawJobPosting } from "../types";
import { stripHtml } from "../infer";

interface RemoteOkJob {
  id?: string;
  slug?: string;
  position?: string;
  company?: string;
  description?: string;
  location?: string;
  url?: string;
  apply_url?: string;
  date?: string;
}

export async function fetchRemoteOkJobs(sourceId: string): Promise<RawJobPosting[]> {
  const res = await fetch("https://remoteok.com/api", {
    headers: {
      Accept: "application/json",
      "User-Agent": "whv-marketplace/0.1 (job aggregator; +https://github.com)",
    },
  });
  if (!res.ok) throw new Error(`Remote OK: HTTP ${res.status}`);

  const data = (await res.json()) as RemoteOkJob[];

  return data
    .filter((job) => job.id && job.position && job.company)
    .map((job) => ({
      externalId: job.id!,
      title: job.position!,
      description: stripHtml(job.description ?? "").slice(0, 500),
      location: (job.location ?? "Remote").trim(),
      externalUrl: job.apply_url || job.url || `https://remoteok.com/${job.slug}`,
      postedAt: (job.date ?? new Date().toISOString()).slice(0, 10),
      sourceId,
      company: job.company!,
      defaultCountry: "AU",
      defaultCategory: "office",
    }));
}
