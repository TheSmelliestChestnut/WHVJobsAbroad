import Link from "next/link";

interface ApplyButtonProps {
  jobId: string;
  label?: string;
  className?: string;
}

export function ApplyButton({
  jobId,
  label = "View application options",
  className = "",
}: ApplyButtonProps) {
  return (
    <Link
      href={`/go/${jobId}`}
      className={`inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 ${className}`}
    >
      {label}
      <span aria-hidden className="ml-2">
        →
      </span>
    </Link>
  );
}
