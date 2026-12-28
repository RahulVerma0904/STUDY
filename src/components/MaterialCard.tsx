"use client";

import { Download, Eye, FileText } from "lucide-react";
import {
  CATEGORY_LABELS,
  LANGUAGE_LABELS,
  PAPER_TYPE_LABELS,
  type Material,
} from "@/types/study";
import { formatBytes } from "@/lib/format";

interface MaterialCardProps {
  material: Material;
  onPreview: (material: Material) => void;
}

export function MaterialCard({ material, onPreview }: MaterialCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition hover:border-teal-500/45">
      <div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
          <span className="rounded-md bg-teal-500/15 px-2 py-0.5 text-teal-400">
            Class {material.class_level}
          </span>
          <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--text-muted)]">
            {CATEGORY_LABELS[material.category]}
          </span>
          {material.paper_type && (
            <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--text-muted)]">
              {PAPER_TYPE_LABELS[material.paper_type]}
            </span>
          )}
          {material.year && (
            <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--text-muted)]">
              {material.year}
            </span>
          )}
          {material.is_sample && (
            <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-amber-400">
              Sample
            </span>
          )}
        </div>

        <div className="mt-3 flex items-start gap-2.5">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
            <FileText className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-base">
              {material.title}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {material.subject_name || "Subject"}
              {material.chapter_name ? ` • ${material.chapter_name}` : ""}
              {` • ${LANGUAGE_LABELS[material.language]}`}
              {` • ${formatBytes(material.file_size)}`}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
        <button
          type="button"
          onClick={() => onPreview(material)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-teal-400/60 hover:text-teal-400"
        >
          <Eye className="h-3.5 w-3.5" />
          Preview
        </button>
        <a
          href={material.file_url}
          download
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-500"
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </a>
      </div>
    </article>
  );
}
