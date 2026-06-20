import Link from "next/link";
import { JobCard } from "@/components/JobCard";
import { CountryCard } from "@/components/CountryCard";
import { allJobs } from "@/lib/all-jobs";
import { countJobsByCountry, getFeaturedJobs, sortJobsByDate } from "@/lib/jobs";
import { COUNTRIES } from "@/lib/types";

export default function HomePage() {
  const featured = getFeaturedJobs(allJobs);
  const latest = sortJobsByDate(allJobs).slice(0, 6);
  const preview = featured.length > 0 ? featured : latest;
  const counts = countJobsByCountry(allJobs);
  const topCountries = COUNTRIES.filter((c) => (counts[c.code] ?? 0) > 0).slice(0, 6);

  return (
    <>
      <section className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
              Working holiday job marketplace
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
              Find work that fits your working holiday visa
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">
              Jobs curated for WHV holders in Australia and working holiday programs
              worldwide. Search by country, category, or visa keyword — then apply
              directly on the employer&apos;s site.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/jobs"
                className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Browse all jobs
              </Link>
              <Link
                href="/countries"
                className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-400"
              >
                Explore countries
              </Link>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Active listings", value: allJobs.length },
              { label: "Live job sources", value: 3 },
              { label: "WHV keywords tracked", value: "18+" },
              { label: "Apply on employer site", value: "100%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/80 bg-white/70 p-4 backdrop-blur-sm"
              >
                <dt className="text-xs font-medium text-stone-500">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-bold text-stone-900">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Latest jobs</h2>
            <p className="mt-1 text-stone-600">
              Live listings from Remotive, Remote OK, and Arbeitnow
            </p>
          </div>
          <Link href="/jobs" className="text-sm font-medium text-emerald-700 hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-stone-900">Browse by country</h2>
          <p className="mt-1 text-stone-600">
            Working holiday programs across Australia and the world
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topCountries.map((country) => (
              <CountryCard
                key={country.code}
                country={country}
                jobCount={counts[country.code] ?? 0}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl bg-stone-900 px-6 py-10 text-white sm:px-10">
          <h2 className="text-2xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "We curate WHV-friendly jobs",
                body: "Listings are tagged with visa keywords like “417 visa”, “88 days”, or “working holiday”.",
              },
              {
                step: "2",
                title: "You search and compare",
                body: "Filter by country, category, or keyword to find roles that match your visa and plans.",
              },
              {
                step: "3",
                title: "Apply on the employer's site",
                body: "Click through to the company's careers page or ATS — we don't sit in the middle of your application.",
              },
            ].map((item) => (
              <li key={item.step}>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold">
                  {item.step}
                </span>
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-300">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
