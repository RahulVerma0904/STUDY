"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import type {
  Chapter,
  ClassLevel,
  Material,
  MaterialCategory,
  PaperType,
  Subject,
} from "@/types/study";
import { PAPER_TYPE_LABELS } from "@/types/study";
import { MaterialCard } from "./MaterialCard";
import { PdfPreviewDialog } from "./PdfPreviewDialog";

interface MaterialsBrowserProps {
  title: string;
  subtitle: string;
  category: MaterialCategory;
  materials: Material[];
  subjects: Subject[];
  chapters: Chapter[];
  initialClass?: ClassLevel | "all";
  usingSampleData: boolean;
}

export function MaterialsBrowser({
  title,
  subtitle,
  category,
  materials,
  subjects,
  chapters,
  initialClass = "all",
  usingSampleData,
}: MaterialsBrowserProps) {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState<ClassLevel | "all">(initialClass);
  const [chapterFilter, setChapterFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<PaperType | "all">("all");
  const [previewItem, setPreviewItem] = useState<Material | null>(null);

  const categoryMaterials = useMemo(
    () => materials.filter((m) => m.category === category),
    [materials, category]
  );

  const subjectClassMap = useMemo(() => {
    const map = new Map<string, ClassLevel>();
    subjects.forEach((s) => map.set(s.id, s.class_level));
    return map;
  }, [subjects]);

  const availableChapters = useMemo(() => {
    if (classFilter === "all") return chapters;
    return chapters.filter((c) => subjectClassMap.get(c.subject_id) === classFilter);
  }, [chapters, classFilter, subjectClassMap]);

  const availableYears = useMemo(() => {
    const years = new Set<number>();
    categoryMaterials.forEach((m) => {
      if (m.year) years.add(m.year);
    });
    return Array.from(years).sort((a, b) => b - a);
  }, [categoryMaterials]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categoryMaterials.filter((m) => {
      if (classFilter !== "all" && m.class_level !== classFilter) return false;
      if (category === "note" && chapterFilter !== "all" && m.chapter_id !== chapterFilter) {
        return false;
      }
      if (
        (category === "question_paper" || category === "pyq") &&
        yearFilter !== "all" &&
        String(m.year) !== yearFilter
      ) {
        return false;
      }
      if (
        category === "question_paper" &&
        typeFilter !== "all" &&
        m.paper_type !== typeFilter
      ) {
        return false;
      }
      if (q) {
        const hay = `${m.title} ${m.chapter_name ?? ""} ${m.year ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    categoryMaterials,
    classFilter,
    chapterFilter,
    yearFilter,
    typeFilter,
    search,
    category,
  ]);

  const resetFilters = () => {
    setSearch("");
    setClassFilter("all");
    setChapterFilter("all");
    setYearFilter("all");
    setTypeFilter("all");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p>
        </div>
        {usingSampleData && (
          <span className="inline-flex w-fit items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
            Showing sample data
          </span>
        )}
      </div>

      {/* Filter Bar */}
      <section
        aria-label="Filters"
        className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-400">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Search &amp; Filter Maths Materials
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Search */}
          <label className="relative block sm:col-span-2 lg:col-span-1">
            <span className="sr-only">Search Maths materials</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chapter, formula, topic..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-teal-500 focus:outline-none"
            />
          </label>

          {/* Class */}
          <select
            aria-label="Filter by Class"
            value={classFilter}
            onChange={(e) => {
              const val = e.target.value === "all" ? "all" : (Number(e.target.value) as ClassLevel);
              setClassFilter(val);
              setChapterFilter("all");
            }}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
          >
            <option value="all">All Classes (9th &amp; 10th)</option>
            <option value="9">Class 9 Maths</option>
            <option value="10">Class 10 Maths</option>
          </select>

          {/* Chapter (Notes only) */}
          {category === "note" && (
            <select
              aria-label="Filter by Chapter"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            >
              <option value="all">All Maths Chapters</option>
              {availableChapters.map((c) => {
                const cls = subjectClassMap.get(c.subject_id);
                return (
                  <option key={c.id} value={c.id}>
                    {classFilter === "all" && cls ? `[C${cls}] ` : ""}
                    Ch {c.chapter_number}: {c.name}
                  </option>
                );
              })}
            </select>
          )}

          {/* Year (Question Papers & PYQs) */}
          {(category === "question_paper" || category === "pyq") && (
            <select
              aria-label="Filter by Year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            >
              <option value="all">All Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>
          )}

          {/* Paper Type (Question Papers only) */}
          {category === "question_paper" && (
            <select
              aria-label="Filter by Paper Type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as PaperType | "all")}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            >
              <option value="all">All Paper Types</option>
              {Object.entries(PAPER_TYPE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          )}
        </div>
      </section>

      {/* Results */}
      <div className="mt-6 flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>
          Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "file" : "files"}
        </span>
        {(search ||
          classFilter !== "all" ||
          chapterFilter !== "all" ||
          yearFilter !== "all" ||
          typeFilter !== "all") && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-medium text-teal-400 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 p-10 text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            No matching Maths materials found.
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Try clearing a filter or searching with another keyword.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <MaterialCard
              key={item.id}
              material={item}
              onPreview={(mat) => setPreviewItem(mat)}
            />
          ))}
        </div>
      )}

      <PdfPreviewDialog
        open={Boolean(previewItem)}
        title={previewItem?.title ?? ""}
        fileUrl={previewItem?.file_url ?? ""}
        onClose={() => setPreviewItem(null)}
      />
    </div>
  );
}
