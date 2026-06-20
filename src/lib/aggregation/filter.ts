import { detectWhvKeywords } from "../jobs";
import type { CountryCode } from "../types";
import { WHV_KEYWORDS } from "../types";
import { detectCountryFromLocation } from "./infer";
import type { EmployerSource, RawJobPosting } from "./types";

function postingText(posting: RawJobPosting): string {
  return [posting.title, posting.description, posting.location].join(" ");
}

export function matchesWhvKeywords(
  posting: RawJobPosting,
  extraKeywords: string[] = [],
): boolean {
  const text = postingText(posting).toLowerCase();
  const keywords = [...WHV_KEYWORDS, ...extraKeywords];
  return keywords.some((kw) => text.includes(kw.toLowerCase()));
}

export function postingMatchesCountry(
  posting: RawJobPosting,
  countries: CountryCode[],
): boolean {
  const detected = detectCountryFromLocation(posting.location);
  return detected !== null && countries.includes(detected);
}

export function filterPostingsForSource(
  postings: RawJobPosting[],
  source: EmployerSource,
): RawJobPosting[] {
  if (source.whvFriendly) return postings;

  const extra = source.extraKeywords ?? [];
  const countries = source.locationCountries ?? [];

  return postings.filter((posting) => {
    if (matchesWhvKeywords(posting, extra)) return true;
    if (countries.length > 0 && postingMatchesCountry(posting, countries)) {
      return true;
    }
    return false;
  });
}

export function keywordsForPosting(posting: RawJobPosting): string[] {
  return detectWhvKeywords(postingText(posting));
}
