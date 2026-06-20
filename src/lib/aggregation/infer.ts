import type { CountryCode, Job, JobCategory } from "../types";
import { detectWhvKeywords } from "../jobs";
import type { RawJobPosting } from "./types";

const AU_STATES = [
  "nsw",
  "vic",
  "qld",
  "wa",
  "sa",
  "tas",
  "nt",
  "act",
  "new south wales",
  "victoria",
  "queensland",
  "western australia",
  "south australia",
  "tasmania",
  "northern territory",
  "australian capital territory",
];

const CATEGORY_HINTS: [JobCategory, string[]][] = [
  ["farm", ["farm", "harvest", "picker", "orchard", "agriculture", "regional"]],
  ["hospitality", ["barista", "hospitality", "chef", "kitchen", "hotel", "pub", "cafe"]],
  ["tourism", ["tourism", "resort", "ski", "guide", "travel"]],
  ["retail", ["retail", "store", "shop", "sales assistant"]],
  ["construction", ["construction", "labour", "labor", "trades", "builder"]],
  ["office", ["admin", "office", "reception", "coordinator"]],
];

export function detectCountryFromLocation(location: string): CountryCode | null {
  const loc = location.toLowerCase();
  if (!loc.trim()) return null;

  if (
    loc.includes("australia") ||
    AU_STATES.some((s) => loc.includes(s)) ||
    /\b(sydney|melbourne|brisbane|perth|adelaide|hobart|darwin|canberra)\b/.test(loc)
  ) {
    return "AU";
  }
  if (
    loc.includes("new zealand") ||
    /\b(auckland|wellington|christchurch|queenstown|dunedin)\b/.test(loc)
  ) {
    return "NZ";
  }
  if (loc.includes("canada") || loc.includes("toronto") || loc.includes("vancouver")) {
    return "CA";
  }
  if (loc.includes("united kingdom") || loc.includes("london") || loc.includes("england")) {
    return "GB";
  }
  if (loc.includes("japan") || loc.includes("tokyo")) {
    return "JP";
  }

  return null;
}

export function inferCountry(
  location: string,
  fallback: CountryCode,
): CountryCode {
  return detectCountryFromLocation(location) ?? fallback;
}

export function inferCategory(
  title: string,
  description: string,
  fallback: JobCategory = "other",
): JobCategory {
  const text = `${title} ${description}`.toLowerCase();
  for (const [category, hints] of CATEGORY_HINTS) {
    if (hints.some((h) => text.includes(h))) return category;
  }
  return fallback;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function rawToJob(posting: RawJobPosting): Job {
  const country = inferCountry(posting.location, posting.defaultCountry);
  const category = inferCategory(
    posting.title,
    posting.description,
    posting.defaultCategory ?? "other",
  );
  const slug = `${slugify(posting.company)}-${slugify(posting.title)}-${posting.externalId}`;

  return {
    id: `${posting.sourceId}-${posting.externalId}`,
    slug,
    title: posting.title,
    company: posting.company,
    description: posting.description.slice(0, 500),
    location: posting.location || "Location not specified",
    country,
    category,
    visaKeywords: detectWhvKeywords(
      [posting.title, posting.description, posting.location].join(" "),
    ),
    externalUrl: posting.externalUrl,
    source: "aggregated",
    postedAt: posting.postedAt.slice(0, 10),
  };
}
