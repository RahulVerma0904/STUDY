"use client";

import { useMemo, useState } from "react";
import { FileText, PlayCircle } from "lucide-react";
import type { ClassLevel, RoadmapStep, Subject } from "@/types/study";
import { PdfPreviewDialog } from "./PdfPreviewDialog";

interface RoadmapsClientProps {
  subjects: Subject[];
  steps: RoadmapStep[];
  usingSampleData: boolean;
}

export function RoadmapsClient({
  subjects,
  steps,
  usingSampleData,
}: RoadmapsClientProps) {
  const [classLevel, setClassLevel] = useState<ClassLevel>(10);

  const classSubjects = useMemo(
    () => subjects.filter((s) => s.class_level === classLevel),
    [subjects, classLevel]
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    () =>
      subjects.find((s) => s.class_level === 10 && s.slug === "science")?.id ||
      subjects.find((s) => s.class_level === 10)?.id ||
      ""
  );

  const activeSubjectId = classSubjects.some((s) => s.id === selectedSubjectId)
    ? selectedSubjectId
    : classSubjects[0]?.id ?? "";

  const activeSteps = useMemo(
    () =>
      steps
        .filter(
          (st) => st.class_level === classLevel && st.subject_id === activeSubjectId
        )
        .sort((a, b) => a.step_order - b.step_order),
    [steps, classLevel, activeSubjectId]
  );

  const [previewNote, setPreviewNote] = useState<{
    title: string;
    url: string;
  } | null>(null);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Study Roadmaps
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Follow a clear step-by-step study plan by class and subject.
          </p>
        </div>
        {usingSampleData && (
          <span className="inline-flex w-fit items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
            Showing sample data
          </span>
        )}
      </div>

      {/* Class & Subject Selector */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center">
        <div className="flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1">
          {([9, 10] as ClassLevel[]).map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => {
                setClassLevel(cls);
                const first = subjects.find((s) => s.class_level === cls);
                if (first) setSelectedSubjectId(first.id);
              }}
              className={`flex-1 rounded-lg px-4 py-1.5 text-sm font-semibold transition sm:flex-none ${
                classLevel === cls
                  ? "bg-teal-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              Class {cls}
            </button>
          ))}
        </div>

        <select
          aria-label="Select Subject"
          value={activeSubjectId}
          onChange={(e) => setSelectedSubjectId(e.target.value)}
          className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
        >
          {classSubjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Timeline */}
      {activeSteps.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 p-10 text-center">
          <p className="text-sm font-medium">
            No roadmap steps added for this subject yet.
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Check back soon or pick another subject above.
          </p>
        </div>
      ) : (
        <ol className="relative mt-8 space-y-6 border-l-2 border-teal-500/30 pl-6">
          {activeSteps.map((step, index) => (
            <li key={step.id} className="relative">
              <span className="absolute -left-[35px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-teal-500 bg-[var(--bg-primary)] text-xs font-bold text-teal-400">
                {index + 1}
              </span>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
                <h2 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                  {step.title}
                </h2>
                {step.description && (
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {step.description}
                  </p>
                )}

                {(step.note_file_url || step.video_url) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {step.note_file_url && (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewNote({
                            title: step.note_title || step.title,
                            url: step.note_file_url!,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-400 hover:bg-teal-500/20"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        {step.note_title ? `Notes: ${step.note_title}` : "Open Linked Notes"}
                      </button>
                    )}
                    {step.video_url && (
                      <a
                        href={step.video_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-500"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Watch Video
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      <PdfPreviewDialog
        open={Boolean(previewNote)}
        title={previewNote?.title ?? ""}
        fileUrl={previewNote?.url ?? ""}
        onClose={() => setPreviewNote(null)}
      />
    </div>
  );
}
