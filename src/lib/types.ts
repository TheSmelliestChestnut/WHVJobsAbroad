export type CountryCode =
  | "AU"
  | "NZ"
  | "CA"
  | "GB"
  | "IE"
  | "JP"
  | "KR"
  | "FR"
  | "DE"
  | "IT"
  | "ES"
  | "PT"
  | "NL"
  | "US";

export type JobCategory =
  | "hospitality"
  | "farm"
  | "retail"
  | "tourism"
  | "office"
  | "construction"
  | "other";

export type JobSource = "manual" | "aggregated";

export interface Job {
  id: string;
  slug: string;
  title: string;
  company: string;
  description: string;
  location: string;
  country: CountryCode;
  category: JobCategory;
  visaKeywords: string[];
  externalUrl: string;
  source: JobSource;
  postedAt: string;
  featured?: boolean;
}

export interface Country {
  code: CountryCode;
  name: string;
  visaName: string;
  flag: string;
}

export const COUNTRIES: Country[] = [
  { code: "AU", name: "Australia", visaName: "Working Holiday (subclass 417/462)", flag: "🇦🇺" },
  { code: "NZ", name: "New Zealand", visaName: "Working Holiday", flag: "🇳🇿" },
  { code: "CA", name: "Canada", visaName: "International Experience Canada", flag: "🇨🇦" },
  { code: "GB", name: "United Kingdom", visaName: "Youth Mobility Scheme", flag: "🇬🇧" },
  { code: "IE", name: "Ireland", visaName: "Working Holiday Authorisation", flag: "🇮🇪" },
  { code: "JP", name: "Japan", visaName: "Working Holiday", flag: "🇯🇵" },
  { code: "KR", name: "South Korea", visaName: "Working Holiday (H-1)", flag: "🇰🇷" },
  { code: "FR", name: "France", visaName: "Working Holiday (PVT)", flag: "🇫🇷" },
  { code: "DE", name: "Germany", visaName: "Working Holiday", flag: "🇩🇪" },
  { code: "IT", name: "Italy", visaName: "Working Holiday", flag: "🇮🇹" },
  { code: "ES", name: "Spain", visaName: "Working Holiday", flag: "🇪🇸" },
  { code: "PT", name: "Portugal", visaName: "Working Holiday", flag: "🇵🇹" },
  { code: "NL", name: "Netherlands", visaName: "Working Holiday", flag: "🇳🇱" },
  { code: "US", name: "United States", visaName: "J-1 Work & Travel", flag: "🇺🇸" },
];

export const CATEGORY_LABELS: Record<JobCategory, string> = {
  hospitality: "Hospitality",
  farm: "Farm & Regional",
  retail: "Retail",
  tourism: "Tourism",
  office: "Office & Admin",
  construction: "Construction & Trades",
  other: "Other",
};

export const WHV_KEYWORDS = [
  "working holiday",
  "whv",
  "417 visa",
  "462 visa",
  "backpacker",
  "seasonal worker",
  "regional work",
  "farm work",
  "88 days",
  "second year visa",
  "holiday visa",
  "youth mobility",
  "iec",
  "j-1",
  "work and travel",
  "pvt",
  "gap year",
];
