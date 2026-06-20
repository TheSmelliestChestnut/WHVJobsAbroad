import { stripHtml } from "../infer";
import type { EmployerSource, RawJobPosting } from "../types";

interface SmartRecruitersPosting {
  id: string;
  name: string;
  releasedDate: string;
  location?: { city?: string; region?: string; country?: string };
  ref?: string;
  jobAd?: { sections?: { jobDescription?: { text?: string } } };
}

interface SmartRecruitersResponse {
  content: SmartRecruitersPosting[];
}

export async function fetchSmartRecruitersJobs(
  source: EmployerSource,
): Promise<RawJobPosting[]> {
  const url = `https://api.smartrecruiters.com/v1/companies/${source.boardId}/postings?limit=100`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`SmartRecruiters ${source.boardId}: HTTP ${res.status}`);
  }

  const data = (await res.json()) as SmartRecruitersResponse;
  const baseUrl = `https://jobs.smartrecruiters.com/${source.boardId}`;

  return (data.content ?? []).map((job) => {
    const locationParts = [
      job.location?.city,
      job.location?.region,
      job.location?.country,
    ].filter(Boolean);

    return {
      externalId: job.id,
      title: job.name,
      description: stripHtml(
        job.jobAd?.sections?.jobDescription?.text ?? "",
      ),
      location: locationParts.join(", "),
      externalUrl: `${baseUrl}/${job.id}`,
      postedAt: job.releasedDate,
      sourceId: source.id,
      company: source.company,
      defaultCountry: source.defaultCountry,
      defaultCategory: source.defaultCategory,
    };
  });
}
