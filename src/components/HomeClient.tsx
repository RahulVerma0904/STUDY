"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Map,
  Search,
} from "lucide-react";
import { YoutubeIcon } from "./Icons";
import {
  CHANNEL_HANDLE,
  CHANNEL_NAME,
  CHANNEL_URL,
  type Material,
} from "@/types/study";
import { MaterialCard } from "./MaterialCard";
import { PdfPreviewDialog } from "./PdfPreviewDialog";

interface HomeClientProps {
  materials: Material[];
  usingSampleData: boolean;
}

export function HomeClient({ materials, usingSampleData }: HomeClientProps) {
  const [search, setSearch] = useState("");
  const [previewItem, setPreviewItem] = useState<Material | null>(null);

  const displayedMaterials = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return materials.slice(0, 6);
    return materials.filter((m) => {
      const hay = `${m.title} ${m.subject_name ?? ""} ${m.chapter_name ?? ""} class ${m.class_level}`.toLowerCase();
      return hay.includes(q);
    });
  }, [materials, search]);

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

      {/* Class 9 & Class 10 Cards */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Choose your class">
        <Link
          href="/notes?class=9"
          className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition hover:border-teal-500/60"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
              <BookOpen className="h-5 w-5" />
            </span>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-1 group-hover:text-teal-400" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">Class 9th Maths</h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Chapter-wise Maths notes, formula sheets, unit test papers, and roadmaps for Class 9.
          </p>
        </Link>

        <Link
          href="/notes?class=10"
          className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition hover:border-teal-500/60"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
              <GraduationCap className="h-5 w-5" />
            </span>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-1 group-hover:text-teal-400" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">Class 10th Maths</h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Board-focused Maths notes, previous year questions (PYQs), sample papers, and revision roadmaps.
          </p>
        </Link>
      </section>

      {/* Quick Category Pills */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Link
          href="/notes"
          className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold hover:border-teal-500/50 hover:text-teal-400"
        >
          <BookOpen className="h-4 w-4 text-teal-400" />
          Chapter Notes
        </Link>
        <Link
          href="/question-papers"
          className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold hover:border-teal-500/50 hover:text-teal-400"
        >
          <FileCheck2 className="h-4 w-4 text-teal-400" />
          Question Papers
        </Link>
        <Link
          href="/pyqs"
          className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold hover:border-teal-500/50 hover:text-teal-400"
        >
          <GraduationCap className="h-4 w-4 text-teal-400" />
          Board PYQs
        </Link>
        <Link
          href="/roadmaps"
          className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold hover:border-teal-500/50 hover:text-teal-400"
        >
          <Map className="h-4 w-4 text-teal-400" />
          Study Roadmaps
        </Link>
      </section>

      {/* Global Search + Latest Uploads */}
      <section className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              {search.trim() ? "Search Results" : "Latest Uploads"}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {usingSampleData
                ? "Sample materials are shown below until you upload your own PDFs in /admin."
                : "Recently added notes, question papers, and PYQs."}
            </p>
          </div>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search all study materials</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes, PYQs, class 10..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-teal-500 focus:outline-none"
            />
          </label>
        </div>

        {displayedMaterials.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-subtle)] p-8 text-center text-sm text-[var(--text-muted)]">
            No study materials matched &ldquo;{search}&rdquo;.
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
    </div>
  );
}
