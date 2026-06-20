import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplyButton } from "@/components/ApplyButton";
import { allJobs } from "@/lib/all-jobs";
import { formatDate, getCountry, getJobBySlug } from "@/lib/jobs";
import { CATEGORY_LABELS } from "@/lib/types";

interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allJobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const job = getJobBySlug(allJobs, slug);
  if (!job) return { title: "Job not found" };
  return {
    title: `${job.title} at ${job.company}`,
    description: job.description,
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const job = getJobBySlug(allJobs, slug);
  if (!job) notFound();

  const country = getCountry(job.country);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/jobs"
        className="text-sm font-medium text-emerald-700 hover:underline"
      >
        ← Back to jobs
      </Link>

      <article className="mt-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              {CATEGORY_LABELS[job.category]}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
              {job.title}
            </h1>
            <p className="mt-1 text-lg text-stone-600">{job.company}</p>
          </div>
          {job.featured && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
              Featured
            </span>
          )}
        </div>

        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-600">
          <div>
            <dt className="sr-only">Location</dt>
            <dd>
              {country?.flag} {job.location}, {country?.name}
            </dd>
          </div>
          <div>
            <dt className="sr-only">Posted</dt>
            <dd>Posted {formatDate(job.postedAt)}</dd>
          </div>
          <div>
            <dt className="sr-only">Visa program</dt>
            <dd>{country?.visaName}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {job.visaKeywords.map((kw) => (
            <span
              key={kw}
              className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
            >
              {kw}
            </span>
          ))}
        </div>

        <div className="mt-8 border-t border-stone-100 pt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
            About this role
          </h2>
          <p className="mt-3 leading-relaxed text-stone-700">{job.description}</p>
        </div>

        <div className="mt-8 rounded-2xl bg-stone-50 p-5">
          <p className="text-sm text-stone-600">
            Next step: we&apos;ll show you a confirmation screen, then you can open{" "}
            <strong>{job.company}</strong>&apos;s application page in a new tab. WHV Jobs
            does not process applications directly.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <ApplyButton jobId={job.id} />
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-400"
            >
              ← Back to all jobs
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
