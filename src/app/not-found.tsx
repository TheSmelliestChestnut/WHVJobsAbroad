import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="text-6xl font-bold text-stone-200">404</p>
      <h1 className="mt-4 text-2xl font-bold text-stone-900">Page not found</h1>
      <p className="mt-2 text-stone-600">
        That job or page doesn&apos;t exist. It may have been filled or removed.
      </p>
      <Link
        href="/jobs"
        className="mt-6 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        Browse jobs
      </Link>
    </div>
  );
}
