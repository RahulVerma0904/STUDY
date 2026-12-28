import { BookOpen, Mail, MessageCircle } from "lucide-react";
import { YoutubeIcon } from "@/components/Icons";
import { CHANNEL_HANDLE, CHANNEL_NAME, CHANNEL_URL } from "@/types/study";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-400">
          <BookOpen className="h-3.5 w-3.5" />
          About {CHANNEL_NAME}
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Built to make Class 9 &amp; 10 Maths simple and free.
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Welcome to the official Mathematics study hub of{" "}
          <strong className="text-[var(--text-primary)]">{CHANNEL_NAME}</strong> (
          {CHANNEL_HANDLE}). Everything here — chapter-wise Maths notes, formula
          sheets, sample papers, unit tests, PYQs, and Maths roadmaps — is
          completely free for students, with no sign-up or paywall.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-5">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <YoutubeIcon className="h-5 w-5 text-teal-400" />
              Watch &amp; Learn on YouTube
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              Subscribe to {CHANNEL_HANDLE} for chapter explanations, important
              board questions, and exam strategy videos in Hindi and English.
            </p>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
            >
              Visit YouTube Channel
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-5">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <MessageCircle className="h-5 w-5 text-teal-400" />
              Contact &amp; Requests
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              Need notes for a specific chapter or spotted a broken PDF? Leave a
              comment on our latest YouTube video or reach out directly.
            </p>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-teal-400/50 hover:text-teal-400"
            >
              <Mail className="h-3.5 w-3.5" />
              Message via YouTube
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
