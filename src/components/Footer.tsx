import Link from "next/link";
import { CHANNEL_HANDLE, CHANNEL_NAME, CHANNEL_URL } from "@/types/study";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {CHANNEL_NAME}{" "}
            <span className="font-normal text-teal-400">({CHANNEL_HANDLE})</span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Free NCERT &amp; Board study material for Class 9 and Class 10 students.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
          <Link href="/notes" className="hover:text-teal-400">
            Notes
          </Link>
          <Link href="/question-papers" className="hover:text-teal-400">
            Question Papers
          </Link>
          <Link href="/pyqs" className="hover:text-teal-400">
            PYQs
          </Link>
          <Link href="/roadmaps" className="hover:text-teal-400">
            Roadmaps
          </Link>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:underline"
          >
            YouTube Channel
          </a>
          <Link href="/admin" className="opacity-70 hover:opacity-100 hover:text-teal-400">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
