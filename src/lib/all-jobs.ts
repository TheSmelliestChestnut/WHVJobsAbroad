import { aggregatedJobs } from "@/data/aggregated-jobs";
import { jobs as manualJobs } from "@/data/jobs";
import type { Job } from "@/lib/types";

function dedupeByUrl(jobList: Job[]): Job[] {
  const seen = new Set<string>();
  const out: Job[] = [];
  for (const job of jobList) {
    if (seen.has(job.externalUrl)) continue;
    seen.add(job.externalUrl);
    out.push(job);
  }
  return out;
}

/** Manual seed jobs + auto-aggregated ATS listings */
export const allJobs: Job[] = dedupeByUrl([...manualJobs, ...aggregatedJobs]);

export { manualJobs, aggregatedJobs };
