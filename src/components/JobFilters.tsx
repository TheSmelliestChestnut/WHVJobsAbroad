"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";
import type { CountryCode, JobCategory } from "@/lib/types";
import { COUNTRIES, CATEGORY_LABELS } from "@/lib/types";

interface JobFiltersProps {
  basePath?: string;
}

export function JobFilters({ basePath = "/jobs" }: JobFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const query = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "all";
  const category = searchParams.get("category") ?? "all";

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (!value || value === "all") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }
      const qs = params.toString();
      startTransition(() => {
        router.push(qs ? `${basePath}?${qs}` : basePath);
      });
    },
    [basePath, router, searchParams],
  );

  return (
    <div
      className={`rounded-2xl border border-stone-200 bg-white p-4 shadow-sm ${isPending ? "opacity-70" : ""}`}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block sm:col-span-2 lg:col-span-2">
          <span className="mb-1 block text-xs font-medium text-stone-600">Search</span>
          <input
            type="search"
            defaultValue={query}
            placeholder="Role, company, location, visa keyword…"
            className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none ring-emerald-500/0 transition focus:border-emerald-400 focus:ring-2"
            onChange={(e) => updateParams({ q: e.target.value })}
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-medium text-stone-600">Country</span>
          <select
            value={country}
            onChange={(e) => updateParams({ country: e.target.value })}
            className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="all">All countries</option>
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-medium text-stone-600">Category</span>
          <select
            value={category}
            onChange={(e) => updateParams({ category: e.target.value })}
            className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="all">All categories</option>
            {(Object.entries(CATEGORY_LABELS) as [JobCategory, string][]).map(
              ([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ),
            )}
          </select>
        </label>
      </div>
    </div>
  );
}
