import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

const CBSE_SQP_PORTAL = "https://cbseacademic.nic.in/samplequestionpaper.html";

const CBSE_CLASS_10_PAPERS = [
  { code: "Code 184", subject: "English (Language & Literature)" },
  { code: "Code 101", subject: "English (Communicative)" },
  { code: "Code 002", subject: "Hindi Course A" },
  { code: "Code 085", subject: "Hindi Course B" },
  { code: "Code 086", subject: "Science" },
  { code: "Code 087", subject: "Social Science" },
  { code: "Code 241", subject: "Mathematics (Basic)" },
  { code: "Code 041", subject: "Mathematics (Standard)" },
];

export default function CbseSamplePapersPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>

      <div className="mt-4">
        <span className="inline-block rounded-full bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-400">
          Official CBSE
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          CBSE Class 10 Sample Papers (2026–27)
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Official Class X sample question papers &amp; marking schemes from CBSE Academic.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CBSE_CLASS_10_PAPERS.map((item) => (
          <article
            key={item.code}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition hover:border-teal-500/45"
          >
            <div>
              <span className="inline-block rounded-full bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-semibold text-[var(--text-muted)]">
                {item.code}
              </span>
              <h2 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                {item.subject}
              </h2>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={CBSE_SQP_PORTAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-500"
              >
                Sample Paper
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={CBSE_SQP_PORTAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-teal-500/40 px-4 py-2 text-xs font-semibold text-teal-400 transition hover:bg-teal-500/10"
              >
                Marking Scheme
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
