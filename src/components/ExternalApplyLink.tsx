"use client";

interface ExternalApplyLinkProps {
  url: string;
  company: string;
}

export function ExternalApplyLink({ url, company }: ExternalApplyLinkProps) {
  return (
    <button
      type="button"
      onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
      className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
    >
      Continue to {company}&apos;s site
      <span aria-hidden className="ml-2">
        ↗
      </span>
    </button>
  );
}
