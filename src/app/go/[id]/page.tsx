import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalApplyLink } from "@/components/ExternalApplyLink";
import { allJobs } from "@/lib/all-jobs";
import { getJobById } from "@/lib/jobs";

interface GoPageProps {
  params: Promise<{ id: string }>;
}

function externalHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "external site";
  }
}

export default async function GoPage({ params }: GoPageProps) {
  const { id } = await params;
  const job = getJobById(allJobs, id);
  if (!job) notFound();

  const host = externalHost(job.externalUrl);

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <Link
        href={`/jobs/${job.slug}`}
        className="text-sm font-medium text-emerald-700 hover:underline"
      >
        ← Back to job
      </Link>

      <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          You&apos;re leaving WHV Jobs
        </p>
        <h1 className="mt-2 text-2xl font-bold text-stone-900">{job.title}</h1>
        <p className="mt-1 text-stone-600">{job.company}</p>

        <p className="mt-6 text-sm leading-relaxed text-stone-600">
          Applications happen on the employer&apos;s website ({host}), not on WHV Jobs.
          That site may show its own ads or pop-ups — this is normal for third-party job
          boards like Remote OK.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ExternalApplyLink url={job.externalUrl} company={job.company} />
          <Link
            href="/jobs"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-400"
          >
            Stay on WHV Jobs
          </Link>
        </div>

        <p className="mt-6 text-xs text-stone-400">
          Opens in a new tab so you can return here anytime.
        </p>
      </div>
    </div>
  );
}
