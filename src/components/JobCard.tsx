import Link from "next/link";
import type { Job } from "@/lib/types";
import { CATEGORY_LABELS } from "@/lib/types";
import { formatDate, getCountry } from "@/lib/jobs";

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const country = getCountry(job.country);

  return (
    <article className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
            {CATEGORY_LABELS[job.category]}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-stone-900">
            <Link href={`/jobs/${job.slug}`} className="hover:text-emerald-800">
              {job.title}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-stone-600">{job.company}</p>
        </div>
        {job.featured && (
          <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            Featured
          </span>
        )}
      </div>

      <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-stone-600">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-500">
        <span>
          {country?.flag} {job.location}
        </span>
        <span aria-hidden>·</span>
        <span>{formatDate(job.postedAt)}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {job.visaKeywords.slice(0, 3).map((kw) => (
          <span
            key={kw}
            className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800"
          >
            {kw}
          </span>
        ))}
      </div>

      <Link
        href={`/jobs/${job.slug}`}
        className="mt-4 text-sm font-medium text-emerald-700 hover:underline"
      >
        View details →
      </Link>
    </article>
  );
}
