"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Map,
  Search,
} from "lucide-react";
import { YoutubeIcon } from "./Icons";
import {
  CHANNEL_HANDLE,
  CHANNEL_NAME,
  CHANNEL_URL,
  type ClassLevel,
  type Material,
} from "@/types/study";
import { MaterialCard } from "./MaterialCard";
import { PdfPreviewDialog } from "./PdfPreviewDialog";

interface HomeClientProps {
  materials: Material[];
}

export function HomeClient({ materials }: HomeClientProps) {
  const [search, setSearch] = useState("");
  const [activeClass, setActiveClass] = useState<ClassLevel>(9);
  const [previewItem, setPreviewItem] = useState<Material | null>(null);

  const displayedMaterials = useMemo(() => {
    const classItems = materials.filter((m) => m.class_level === activeClass);
    const q = search.trim().toLowerCase();
    if (!q) return classItems.slice(0, 6);
    return classItems.filter((m) => {
      const hay = `${m.title} ${m.chapter_name ?? ""} ${m.year ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [materials, activeClass, search]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-teal-500/25 bg-gradient-to-br from-teal-950/70 via-[var(--bg-surface)] to-[var(--bg-surface)] p-6 sm:p-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-400">
            <span>{CHANNEL_HANDLE}</span>
            <span>•</span>
            <span>Free Class 9 &amp; 10 Maths</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {CHANNEL_NAME}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Your dedicated Mathematics study hub for Class 9 and Class 10. Download
            chapter-wise Maths notes, formula sheets, sample &amp; school question
            papers, board PYQs, and step-by-step Maths roadmaps — 100% free.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-950/40 transition hover:bg-teal-500"
            >
              <YoutubeIcon className="h-4 w-4" />
              Subscribe on YouTube
            </a>
            <Link
              href="/roadmaps"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-teal-400/60 hover:text-teal-400"
            >
              <Map className="h-4 w-4" />
              Explore Roadmaps
            </Link>
          </div>
        </div>
      </section>

      {/* Separate Class 9 & Class 10 Sections */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Separate Class Sections">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
              <BookOpen className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-teal-400">
              Class 9 Section
            </span>
          </div>
          <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
            Class 9th Maths
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            All 14 Part 1 &amp; Part 2 chapters, unit test papers, PYQs, and Class 9 roadmap.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/notes?class=9"
              className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-500"
            >
              Notes <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/question-papers?class=9"
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium hover:border-teal-400/50 hover:text-teal-400"
            >
              Papers
            </Link>
            <Link
              href="/pyqs?class=9"
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium hover:border-teal-400/50 hover:text-teal-400"
            >
              PYQs
            </Link>
            <Link
              href="/roadmaps?class=9"
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium hover:border-teal-400/50 hover:text-teal-400"
            >
              Roadmap
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-teal-400">
              Class 10 Section
            </span>
          </div>
          <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
            Class 10th Maths
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            All 14 Board chapters, sample papers, previous year questions, and Class 10 roadmap.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/notes?class=10"
              className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-500"
            >
              Notes <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/question-papers?class=10"
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium hover:border-teal-400/50 hover:text-teal-400"
            >
              Papers
            </Link>
            <Link
              href="/pyqs?class=10"
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium hover:border-teal-400/50 hover:text-teal-400"
            >
              PYQs
            </Link>
            <Link
              href="/roadmaps?class=10"
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium hover:border-teal-400/50 hover:text-teal-400"
            >
              Roadmap
            </Link>
          </div>
        </div>
      </section>

      {/* Separate Class 9 & Class 10 Latest Uploads */}
      <section className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold tracking-tight">
              {search.trim() ? `Class ${activeClass} Search` : `Class ${activeClass} Latest Uploads`}
            </h2>
            <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
              {([9, 10] as ClassLevel[]).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setActiveClass(cls)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    activeClass === cls
                      ? "bg-teal-600 text-white"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Class {cls}
                </button>
              ))}
            </div>
          </div>

          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search Class {activeClass} Maths materials</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search Class ${activeClass} Maths...`}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-teal-500 focus:outline-none"
            />
          </label>
        </div>

        {displayedMaterials.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-subtle)] p-8 text-center text-sm text-[var(--text-muted)]">
            {search.trim()
              ? `No Class ${activeClass} Maths materials matched "${search}".`
              : `No Class ${activeClass} Maths materials uploaded yet.`}
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayedMaterials.map((item) => (
              <MaterialCard
                key={item.id}
                material={item}
                onPreview={(mat) => setPreviewItem(mat)}
              />
            ))}
          </div>
        )}
      </section>

      <PdfPreviewDialog
        open={Boolean(previewItem)}
        title={previewItem?.title ?? ""}
        fileUrl={previewItem?.file_url ?? ""}
        onClose={() => setPreviewItem(null)}
      />

      {/* Direct Links */}
      <section className="mt-12" aria-label="Direct Links">
        <div>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            Direct Links
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
            Official NCERT and CBSE portals plus helpful study links.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              badge: "Official NCERT",
              title: "NCERT Textbooks (Class IX Maths)",
              description: "Official NCERT textbook portal for Ganita Manjari.",
              href: "https://ncert.nic.in/textbook.php",
            },
            {
              badge: "Official NCERT",
              title: "NCERT Textbooks (Class X Maths)",
              description: "Official NCERT textbook portal for Class X Mathematics.",
              href: "https://ncert.nic.in/textbook.php",
            },
            {
              badge: "Official CBSE",
              title: "CBSE Class 10 Sample Papers (2026–27)",
              description:
                "Official Class X sample question papers & marking schemes for English, Hindi, Science, Social Science & Maths.",
              href: "/cbse-sample-papers",
              internal: true,
            },
          ].map((link) => (
            <article
              key={link.title}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition hover:border-teal-500/45"
            >
              <div>
                <span className="inline-block rounded-full bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-semibold text-[var(--text-muted)]">
                  {link.badge}
                </span>
                <h3 className="mt-3 text-base font-bold leading-snug text-[var(--text-primary)]">
                  {link.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {link.description}
                </p>
              </div>
              <div className="mt-5">
                {"internal" in link && link.internal ? (
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-500"
                  >
                    Open link
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-500"
                  >
                    Open link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
