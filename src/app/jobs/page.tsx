import { Suspense } from "react";
import { JobCard } from "@/components/JobCard";
import { JobFilters } from "@/components/JobFilters";
import { allJobs } from "@/lib/all-jobs";
import { filterJobs, sortJobsByDate } from "@/lib/jobs";
import type { CountryCode, JobCategory } from "@/lib/types";

export const metadata = {
  title: "Browse jobs",
};

interface JobsPageProps {
  searchParams: Promise<{
    q?: string;
    country?: string;
    category?: string;
  }>;
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const params = await searchParams;
  const query = params.q ?? "";
  const country = (params.country ?? "all") as CountryCode | "all";
  const category = (params.category ?? "all") as JobCategory | "all";

  const filtered = sortJobsByDate(
    filterJobs(allJobs, { query, country, category }),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Browse jobs</h1>
        <p className="mt-2 text-stone-600">
          {filtered.length} {filtered.length === 1 ? "listing" : "listings"} for working
          holiday visa holders
        </p>
      </div>

      <div className="mt-8">
        <Suspense fallback={<div className="h-24 animate-pulse rounded-2xl bg-stone-200" />}>
          <JobFilters />
        </Suspense>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="font-medium text-stone-900">No jobs match your filters</p>
          <p className="mt-1 text-sm text-stone-600">
            Try broadening your search or clearing filters.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
