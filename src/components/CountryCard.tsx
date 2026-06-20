import Link from "next/link";
import type { Country } from "@/lib/types";

interface CountryCardProps {
  country: Country;
  jobCount: number;
}

export function CountryCard({ country, jobCount }: CountryCardProps) {
  return (
    <Link
      href={`/jobs?country=${country.code}`}
      className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <span className="text-3xl">{country.flag}</span>
        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600 group-hover:bg-emerald-50 group-hover:text-emerald-800">
          {jobCount} {jobCount === 1 ? "job" : "jobs"}
        </span>
      </div>
      <h3 className="mt-3 font-semibold text-stone-900 group-hover:text-emerald-800">
        {country.name}
      </h3>
      <p className="mt-1 text-sm text-stone-600">{country.visaName}</p>
    </Link>
  );
}
