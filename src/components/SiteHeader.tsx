import Link from "next/link";
import type { ReactNode } from "react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white shadow-sm">
            WH
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight text-stone-900 group-hover:text-emerald-700">
              WHV Jobs
            </p>
            <p className="text-xs text-stone-500">Working holiday marketplace</p>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink href="/jobs">Browse jobs</NavLink>
          <NavLink href="/countries">Countries</NavLink>
          <Link
            href="/jobs"
            className="ml-1 rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
          >
            Find work
          </Link>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900"
    >
      {children}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-semibold text-stone-900">WHV Jobs</p>
            <p className="mt-1 max-w-sm text-sm text-stone-600">
              Connecting working holiday visa holders with employers who welcome
              international travellers — in Australia and around the world.
            </p>
          </div>
          <div className="flex gap-8 text-sm">
            <div>
              <p className="font-medium text-stone-900">Explore</p>
              <ul className="mt-2 space-y-1 text-stone-600">
                <li>
                  <Link href="/jobs" className="hover:text-emerald-700">
                    All jobs
                  </Link>
                </li>
                <li>
                  <Link href="/countries" className="hover:text-emerald-700">
                    Countries & visas
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-stone-900">For employers</p>
              <ul className="mt-2 space-y-1 text-stone-600">
                <li>
                  <a href="mailto:hello@whvjobs.example" className="hover:text-emerald-700">
                    List a job
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-stone-400">
          Job listings link to external employer sites. Always verify visa eligibility
          with the employer and official immigration sources. Remote job data includes{" "}
          <a
            href="https://remoteok.com"
            className="underline hover:text-stone-600"
            target="_blank"
            rel="noopener noreferrer"
          >
            Remote OK
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
