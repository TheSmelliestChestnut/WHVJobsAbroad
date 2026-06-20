import type { CountryCode, Job, JobCategory } from "./types";
import { COUNTRIES, WHV_KEYWORDS } from "./types";

export function getCountry(code: CountryCode) {
  return COUNTRIES.find((c) => c.code === code);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function matchesKeyword(text: string, keyword: string): boolean {
  return text.toLowerCase().includes(keyword.toLowerCase());
}

export function jobMatchesQuery(job: Job, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const haystack = [
    job.title,
    job.company,
    job.description,
    job.location,
    ...job.visaKeywords,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(q);
}

export function filterJobs(
  jobs: Job[],
  {
    query = "",
    country,
    category,
  }: {
    query?: string;
    country?: CountryCode | "all";
    category?: JobCategory | "all";
  },
): Job[] {
  return jobs.filter((job) => {
    if (country && country !== "all" && job.country !== country) return false;
    if (category && category !== "all" && job.category !== category) return false;
    return jobMatchesQuery(job, query);
  });
}

export function detectWhvKeywords(text: string): string[] {
  const lower = text.toLowerCase();
  return WHV_KEYWORDS.filter((kw) => lower.includes(kw));
}

export function sortJobsByDate(jobs: Job[]): Job[] {
  return [...jobs].sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime(),
  );
}

export function getFeaturedJobs(jobs: Job[]): Job[] {
  return sortJobsByDate(jobs.filter((j) => j.featured));
}

export function getJobBySlug(jobs: Job[], slug: string): Job | undefined {
  return jobs.find((j) => j.slug === slug);
}

export function getJobById(jobs: Job[], id: string): Job | undefined {
  return jobs.find((j) => j.id === id);
}

export function getJobsByCountry(jobs: Job[], country: CountryCode): Job[] {
  return sortJobsByDate(jobs.filter((j) => j.country === country));
}

export function countJobsByCountry(jobs: Job[]): Record<CountryCode, number> {
  const counts = {} as Record<CountryCode, number>;
  for (const job of jobs) {
    counts[job.country] = (counts[job.country] ?? 0) + 1;
  }
  return counts;
}
