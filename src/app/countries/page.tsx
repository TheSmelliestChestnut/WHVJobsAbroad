import { CountryCard } from "@/components/CountryCard";
import { allJobs } from "@/lib/all-jobs";
import { countJobsByCountry } from "@/lib/jobs";
import { COUNTRIES } from "@/lib/types";

export const metadata = {
  title: "Countries & visa programs",
};

export default function CountriesPage() {
  const counts = countJobsByCountry(allJobs);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">
          Countries & visa programs
        </h1>
        <p className="mt-2 text-stone-600">
          Working holiday and youth mobility visas let you work while travelling.
          Browse jobs by destination — always confirm eligibility with official
          immigration sources.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COUNTRIES.map((country) => (
          <CountryCard
            key={country.code}
            country={country}
            jobCount={counts[country.code] ?? 0}
          />
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
        <p className="font-semibold">Important</p>
        <p className="mt-1 leading-relaxed">
          Visa rules change frequently and depend on your nationality, age, and
          existing visa history. Job listings on this site are not immigration advice.
          Check{" "}
          <a
            href="https://immi.homeaffairs.gov.au/"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Home Affairs (Australia)
          </a>{" "}
          and equivalent authorities for your destination before applying.
        </p>
      </div>
    </div>
  );
}
