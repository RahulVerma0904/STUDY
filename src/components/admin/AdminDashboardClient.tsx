"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  FileText,
  FolderPlus,
  LogOut,
  Map,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { SAMPLE_CHAPTERS } from "@/data/sample-data";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import {
  CATEGORY_LABELS,
  LANGUAGE_LABELS,
  PAPER_TYPE_LABELS,
  type Chapter,
  type ClassLevel,
  type LanguageCode,
  type Material,
  type MaterialCategory,
  type PaperType,
  type RoadmapStep,
  type Subject,
} from "@/types/study";

interface AdminDashboardClientProps {
  adminEmail: string;
  initialSubjects: Subject[];
  initialChapters: Chapter[];
  initialMaterials: Material[];
  initialRoadmaps: RoadmapStep[];
}

type AdminTab = "upload" | "materials" | "roadmaps" | "taxonomy";

type PendingDelete =
  | { type: "material"; item: Material }
  | { type: "roadmap"; item: RoadmapStep }
  | { type: "subject"; item: Subject }
  | { type: "chapter"; item: Chapter }
  | null;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminDashboardClient({
  adminEmail,
  initialSubjects,
  initialChapters,
  initialMaterials,
  initialRoadmaps,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [tab, setTab] = useState<AdminTab>("upload");
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [chapters, setChapters] = useState<Chapter[]>(initialChapters);
  const [materials, setMaterials] = useState<Material[]>(initialMaterials);
  const [roadmaps, setRoadmaps] = useState<RoadmapStep[]>(initialRoadmaps);

  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  // Upload Form State
  const [uploadMode, setUploadMode] = useState<"single" | "bulk" | "link">("single");
  const [upTitle, setUpTitle] = useState("");
  const [upExternalUrl, setUpExternalUrl] = useState("");
  const [upCategory, setUpCategory] = useState<MaterialCategory>("note");
  const [upClass, setUpClass] = useState<ClassLevel>(10);
  const upSubjectId = useMemo(
    () => subjects.find((s) => s.class_level === upClass)?.id ?? "",
    [subjects, upClass]
  );
  const [upChapterId, setUpChapterId] = useState<string>("");
  const [upYear, setUpYear] = useState<string>(String(new Date().getFullYear()));
  const [upPaperType, setUpPaperType] = useState<PaperType>("sample");
  const [upLanguage, setUpLanguage] = useState<LanguageCode>("en");
  const [upFile, setUpFile] = useState<File | null>(null);
  const [bulkItems, setBulkItems] = useState<
    Array<{ file: File; title: string; chapterId: string }>
  >([]);

  // Edit Material State
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
  const [matSearch, setMatSearch] = useState("");

  // Roadmap State
  const [rmClass, setRmClass] = useState<ClassLevel>(10);
  const rmSubjectId = useMemo(
    () => subjects.find((s) => s.class_level === rmClass)?.id ?? "",
    [subjects, rmClass]
  );
  const [rmTitle, setRmTitle] = useState("");
  const [rmDesc, setRmDesc] = useState("");
  const [rmNoteId, setRmNoteId] = useState("");
  const [rmVideoUrl, setRmVideoUrl] = useState("");
  const [editingStep, setEditingStep] = useState<RoadmapStep | null>(null);

  // Taxonomy State
  const [newSubName, setNewSubName] = useState("");
  const [newSubClass, setNewSubClass] = useState<ClassLevel>(10);
  const [newChSubjectId, setNewChSubjectId] = useState<string>(
    initialSubjects[0]?.id ?? ""
  );
  const [newChNumber, setNewChNumber] = useState("1");
  const [newChName, setNewChName] = useState("");

  // Delete Confirmation
  const [pendingDelete, setPendingDelete] = useState<PendingDelete>(null);

  const notify = (type: "ok" | "err", text: string) => {
    setStatusMsg({ type, text });
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const upChapters = useMemo(
    () => chapters.filter((c) => c.subject_id === upSubjectId),
    [chapters, upSubjectId]
  );

  const rmSteps = useMemo(
    () =>
      roadmaps
        .filter((r) => r.class_level === rmClass && r.subject_id === rmSubjectId)
        .sort((a, b) => a.step_order - b.step_order),
    [roadmaps, rmClass, rmSubjectId]
  );
  const rmAvailableNotes = useMemo(
    () =>
      materials.filter(
        (m) => m.class_level === rmClass && m.subject_id === rmSubjectId
      ),
    [materials, rmClass, rmSubjectId]
  );

  // Upload PDF handler
  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (uploadMode === "link") {
      if (!upExternalUrl.trim()) {
        notify("err", "Please enter a valid PDF or Google Drive link.");
        return;
      }
      if (!upSubjectId) {
        notify("err", "Click 'Setup Maths & Chapters' above first.");
        return;
      }
      setBusy(true);
      setStatusMsg(null);
      try {
        const { data: inserted, error: insertErr } = await supabase
          .from("materials")
          .insert({
            title: upTitle.trim(),
            category: upCategory,
            class_level: upClass,
            subject_id: upSubjectId,
            chapter_id: upCategory === "note" && upChapterId ? upChapterId : null,
            year:
              upCategory === "question_paper" || upCategory === "pyq"
                ? Number(upYear) || null
                : null,
            paper_type: upCategory === "question_paper" ? upPaperType : null,
            language: upLanguage,
            file_path: "external-link",
            file_url: upExternalUrl.trim(),
            file_size: null,
            is_sample: false,
          })
          .select("*")
          .single();
        if (insertErr) throw insertErr;
        setMaterials((prev) => [inserted as Material, ...prev]);
        setUpTitle("");
        setUpExternalUrl("");
        notify("ok", "Study link published successfully!");
      } catch (err) {
        notify("err", err instanceof Error ? err.message : "Failed to save link.");
      } finally {
        setBusy(false);
      }
      return;
    }

    if (!upFile) {
      notify("err", "Please choose a file to upload.");
      return;
    }
    if (!upSubjectId) {
      notify("err", "Click 'Setup Maths & Chapters' above first.");
      return;
    }

    setBusy(true);
    setStatusMsg(null);

    try {
      const safeName = upFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `class-${upClass}/${upCategory}/${Date.now()}-${safeName}`;

      const { error: uploadErr } = await supabase.storage
        .from("study-materials")
        .upload(storagePath, upFile, {
          contentType: upFile.type || "application/octet-stream",
          upsert: false,
        });

      if (uploadErr) throw uploadErr;

      const { data: urlData } = supabase.storage
        .from("study-materials")
        .getPublicUrl(storagePath);

      const payload = {
        title: upTitle.trim(),
        category: upCategory,
        class_level: upClass,
        subject_id: upSubjectId,
        chapter_id: upCategory === "note" && upChapterId ? upChapterId : null,
        year:
          upCategory === "question_paper" || upCategory === "pyq"
            ? Number(upYear) || null
            : null,
        paper_type: upCategory === "question_paper" ? upPaperType : null,
        language: upLanguage,
        file_path: storagePath,
        file_url: urlData.publicUrl,
        file_size: upFile.size,
        is_sample: false,
      };

      const { data: inserted, error: insertErr } = await supabase
        .from("materials")
        .insert(payload)
        .select("*")
        .single();

      if (insertErr) {
        // Clean up orphaned file if DB insert fails
        await supabase.storage.from("study-materials").remove([storagePath]);
        throw insertErr;
      }

      setMaterials((prev) => [inserted as Material, ...prev]);
      setUpTitle("");
      setUpFile(null);
      notify("ok", "PDF uploaded and published successfully!");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  // Bulk Upload multiple PDFs handler
  const handleBulkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (bulkItems.length === 0) {
      notify("err", "Please select at least one PDF file.");
      return;
    }
    if (!upSubjectId) {
      notify("err", "Click 'Setup Class 9 & 10 Maths Chapters' above first.");
      return;
    }

    setBusy(true);
    setStatusMsg(null);
    let uploadedCount = 0;

    try {
      const newlyAdded: Material[] = [];
      for (const item of bulkItems) {
        const safeName = item.file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const storagePath = `class-${upClass}/${upCategory}/${Date.now()}-${uploadedCount}-${safeName}`;

        const { error: uploadErr } = await supabase.storage
          .from("study-materials")
          .upload(storagePath, item.file, {
            contentType: item.file.type || "application/octet-stream",
            upsert: false,
          });
        if (uploadErr) throw uploadErr;

        const { data: urlData } = supabase.storage
          .from("study-materials")
          .getPublicUrl(storagePath);

        const payload = {
          title: item.title.trim() || item.file.name.replace(/\.pdf$/i, ""),
          category: upCategory,
          class_level: upClass,
          subject_id: upSubjectId,
          chapter_id: upCategory === "note" && item.chapterId ? item.chapterId : null,
          year:
            upCategory === "question_paper" || upCategory === "pyq"
              ? Number(upYear) || null
              : null,
          paper_type: upCategory === "question_paper" ? upPaperType : null,
          language: upLanguage,
          file_path: storagePath,
          file_url: urlData.publicUrl,
          file_size: item.file.size,
          is_sample: false,
        };

        const { data: inserted, error: insertErr } = await supabase
          .from("materials")
          .insert(payload)
          .select("*")
          .single();

        if (insertErr) {
          await supabase.storage.from("study-materials").remove([storagePath]);
          throw insertErr;
        }
        newlyAdded.push(inserted as Material);
        uploadedCount += 1;
      }

      setMaterials((prev) => [...newlyAdded.reverse(), ...prev]);
      setBulkItems([]);
      notify("ok", `Uploaded and published ${uploadedCount} PDF(s) successfully!`);
    } catch (err) {
      notify(
        "err",
        err instanceof Error
          ? `${err.message} (${uploadedCount} uploaded before error)`
          : "Bulk upload failed."
      );
    } finally {
      setBusy(false);
    }
  };

  // One-click setup for Class 9 & 10 Mathematics + all 28 chapters
  const handleSetupMathsTaxonomy = async () => {
    if (!supabase) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const updatedSubjects = [...subjects];
      for (const cls of [9, 10] as ClassLevel[]) {
        if (!updatedSubjects.some((s) => s.class_level === cls)) {
          const { data, error } = await supabase
            .from("subjects")
            .insert({
              name: "Mathematics",
              class_level: cls,
              slug: "mathematics",
              sort_order: 1,
            })
            .select("*")
            .single();
          if (error) throw error;
          updatedSubjects.push(data as Subject);
        }
      }
      setSubjects(updatedSubjects);

      const sub9 = updatedSubjects.find((s) => s.class_level === 9);
      const sub10 = updatedSubjects.find((s) => s.class_level === 10);
      const toInsert: Array<{ subject_id: string; name: string; chapter_number: number }> = [];

      for (const ch of SAMPLE_CHAPTERS) {
        const targetSubId = ch.subject_id === "sub-9-math" ? sub9?.id : sub10?.id;
        if (!targetSubId) continue;
        const exists = chapters.some(
          (existing) =>
            existing.subject_id === targetSubId &&
            existing.chapter_number === ch.chapter_number
        );
        if (!exists) {
          toInsert.push({
            subject_id: targetSubId,
            name: ch.name,
            chapter_number: ch.chapter_number,
          });
        }
      }

      if (toInsert.length > 0) {
        const { data: insertedCh, error: chErr } = await supabase
          .from("chapters")
          .insert(toInsert)
          .select("*");
        if (chErr) throw chErr;
        setChapters((prev) => [...prev, ...((insertedCh ?? []) as Chapter[])]);
      }

      notify("ok", "Class 9 & 10 Mathematics and all chapters are ready!");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Setup failed.");
    } finally {
      setBusy(false);
    }
  };

  // Save Material Edit
  const handleSaveMaterialEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !editingMaterial) return;
    setBusy(true);
    try {
      const { data, error } = await supabase
        .from("materials")
        .update({
          title: editingMaterial.title.trim(),
          category: editingMaterial.category,
          class_level: editingMaterial.class_level,
          subject_id: editingMaterial.subject_id,
          chapter_id:
            editingMaterial.category === "note" ? editingMaterial.chapter_id : null,
          year:
            editingMaterial.category === "question_paper" ||
            editingMaterial.category === "pyq"
              ? editingMaterial.year
              : null,
          paper_type:
            editingMaterial.category === "question_paper"
              ? editingMaterial.paper_type
              : null,
          language: editingMaterial.language,
        })
        .eq("id", editingMaterial.id)
        .select("*")
        .single();

      if (error) throw error;
      setMaterials((prev) =>
        prev.map((m) => (m.id === editingMaterial.id ? (data as Material) : m))
      );
      setEditingMaterial(null);
      notify("ok", "Material updated.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  };

  // Add or Update Roadmap Step
  const handleSaveRoadmapStep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !rmSubjectId) return;
    setBusy(true);
    try {
      if (editingStep) {
        const { data, error } = await supabase
          .from("roadmap_steps")
          .update({
            title: rmTitle.trim(),
            description: rmDesc.trim() || null,
            note_id: rmNoteId || null,
            video_url: rmVideoUrl.trim() || null,
          })
          .eq("id", editingStep.id)
          .select("*")
          .single();

        if (error) throw error;
        setRoadmaps((prev) =>
          prev.map((r) => (r.id === editingStep.id ? (data as RoadmapStep) : r))
        );
        setEditingStep(null);
        notify("ok", "Roadmap step updated.");
      } else {
        const nextOrder =
          rmSteps.length > 0
            ? Math.max(...rmSteps.map((s) => s.step_order)) + 1
            : 1;
        const { data, error } = await supabase
          .from("roadmap_steps")
          .insert({
            class_level: rmClass,
            subject_id: rmSubjectId,
            step_order: nextOrder,
            title: rmTitle.trim(),
            description: rmDesc.trim() || null,
            note_id: rmNoteId || null,
            video_url: rmVideoUrl.trim() || null,
          })
          .select("*")
          .single();

        if (error) throw error;
        setRoadmaps((prev) => [...prev, data as RoadmapStep]);
        notify("ok", "Roadmap step added.");
      }
      setRmTitle("");
      setRmDesc("");
      setRmNoteId("");
      setRmVideoUrl("");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Failed to save step.");
    } finally {
      setBusy(false);
    }
  };

  // Reorder Roadmap Steps
  const handleMoveStep = async (index: number, direction: -1 | 1) => {
    if (!supabase) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= rmSteps.length) return;

    const current = rmSteps[index];
    const swapWith = rmSteps[targetIndex];
    setBusy(true);
    try {
      const [res1, res2] = await Promise.all([
        supabase
          .from("roadmap_steps")
          .update({ step_order: swapWith.step_order })
          .eq("id", current.id),
        supabase
          .from("roadmap_steps")
          .update({ step_order: current.step_order })
          .eq("id", swapWith.id),
      ]);
      if (res1.error) throw res1.error;
      if (res2.error) throw res2.error;

      setRoadmaps((prev) =>
        prev.map((r) => {
          if (r.id === current.id) return { ...r, step_order: swapWith.step_order };
          if (r.id === swapWith.id) return { ...r, step_order: current.step_order };
          return r;
        })
      );
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Reorder failed.");
    } finally {
      setBusy(false);
    }
  };

  // Add Subject
  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !newSubName.trim()) return;
    setBusy(true);
    try {
      const { data, error } = await supabase
        .from("subjects")
        .insert({
          name: newSubName.trim(),
          class_level: newSubClass,
          slug: slugify(newSubName),
          sort_order: subjects.filter((s) => s.class_level === newSubClass).length + 1,
        })
        .select("*")
        .single();
      if (error) throw error;
      setSubjects((prev) => [...prev, data as Subject]);
      setNewSubName("");
      notify("ok", "Subject added.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not add subject.");
    } finally {
      setBusy(false);
    }
  };

  // Add Chapter
  const handleAddChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !newChSubjectId || !newChName.trim()) return;
    setBusy(true);
    try {
      const { data, error } = await supabase
        .from("chapters")
        .insert({
          subject_id: newChSubjectId,
          chapter_number: Number(newChNumber) || 1,
          name: newChName.trim(),
        })
        .select("*")
        .single();
      if (error) throw error;
      setChapters((prev) => [...prev, data as Chapter]);
      setNewChName("");
      setNewChNumber(String((Number(newChNumber) || 1) + 1));
      notify("ok", "Chapter added.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not add chapter.");
    } finally {
      setBusy(false);
    }
  };

  // Confirm Delete Handler
  const handleConfirmDelete = async () => {
    if (!supabase || !pendingDelete) return;
    setBusy(true);
    try {
      if (pendingDelete.type === "material") {
        const mat = pendingDelete.item;
        if (mat.file_path && !mat.is_sample && mat.file_path !== "external-link") {
          await supabase.storage.from("study-materials").remove([mat.file_path]);
        }
        const { error } = await supabase.from("materials").delete().eq("id", mat.id);
        if (error) throw error;
        setMaterials((prev) => prev.filter((m) => m.id !== mat.id));
        notify("ok", "Material deleted.");
      } else if (pendingDelete.type === "roadmap") {
        const { error } = await supabase
          .from("roadmap_steps")
          .delete()
          .eq("id", pendingDelete.item.id);
        if (error) throw error;
        setRoadmaps((prev) => prev.filter((r) => r.id !== pendingDelete.item.id));
        notify("ok", "Roadmap step deleted.");
      } else if (pendingDelete.type === "subject") {
        const { error } = await supabase
          .from("subjects")
          .delete()
          .eq("id", pendingDelete.item.id);
        if (error) throw error;
        setSubjects((prev) => prev.filter((s) => s.id !== pendingDelete.item.id));
        setChapters((prev) =>
          prev.filter((c) => c.subject_id !== pendingDelete.item.id)
        );
        notify("ok", "Subject deleted.");
      } else if (pendingDelete.type === "chapter") {
        const { error } = await supabase
          .from("chapters")
          .delete()
          .eq("id", pendingDelete.item.id);
        if (error) throw error;
        setChapters((prev) => prev.filter((c) => c.id !== pendingDelete.item.id));
        notify("ok", "Chapter deleted.");
      }
      setPendingDelete(null);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusy(false);
    }
  };

  const filteredMaterials = useMemo(() => {
    const q = matSearch.trim().toLowerCase();
    if (!q) return materials;
    return materials.filter((m) => m.title.toLowerCase().includes(q));
  }, [materials, matSearch]);

  const getSubjectName = (id: string) =>
    subjects.find((s) => s.id === id)?.name ?? "Subject";

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div>
          <h1 className="text-lg font-bold sm:text-xl">Admin Dashboard</h1>
          <p className="text-xs text-[var(--text-muted)]">Signed in as {adminEmail}</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold hover:border-red-400/50 hover:text-red-400"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {/* Status Banner */}
      {statusMsg && (
        <div
          role="status"
          className={`mt-4 rounded-xl border p-3 text-xs font-medium ${
            statusMsg.type === "ok"
              ? "border-teal-500/40 bg-teal-500/10 text-teal-300"
              : "border-red-500/40 bg-red-500/10 text-red-400"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Mobile-friendly Tab Bar */}
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(
          [
            { id: "upload", label: "Upload PDF", icon: Upload },
            { id: "materials", label: `Materials (${materials.length})`, icon: FileText },
            { id: "roadmaps", label: "Roadmaps", icon: Map },
            { id: "taxonomy", label: "Subjects & Ch.", icon: BookOpen },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "border-teal-500 bg-teal-600 text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* One-click Class 9 & 10 Maths Setup Banner if subjects/chapters are missing */}
      {(subjects.length < 2 || chapters.length === 0) && (
        <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-teal-300">
              Quick Setup: Load Class 9 &amp; 10 Mathematics + All 28 Chapters
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Adds Mathematics for both classes and all 14 Class 9 + 14 Class 10 chapters in one click.
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={handleSetupMathsTaxonomy}
            className="shrink-0 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500 disabled:opacity-50"
          >
            {busy ? "Setting up..." : "Setup Maths & Chapters"}
          </button>
        </div>
      )}

      {/* TAB 1: UPLOAD */}
      {tab === "upload" && (
        <form
          onSubmit={uploadMode === "bulk" ? handleBulkUpload : handleUpload}
          className="mt-6 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold">Upload Study Material</h2>
            <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1">
              <button
                type="button"
                onClick={() => setUploadMode("single")}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  uploadMode === "single"
                    ? "bg-teal-600 text-white"
                    : "text-[var(--text-muted)]"
                }`}
              >
                Single File
              </button>
              <button
                type="button"
                onClick={() => setUploadMode("bulk")}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  uploadMode === "bulk"
                    ? "bg-teal-600 text-white"
                    : "text-[var(--text-muted)]"
                }`}
              >
                Bulk Upload
              </button>
              <button
                type="button"
                onClick={() => setUploadMode("link")}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  uploadMode === "link"
                    ? "bg-teal-600 text-white"
                    : "text-[var(--text-muted)]"
                }`}
              >
                External Link
              </button>
            </div>
          </div>

          {(uploadMode === "single" || uploadMode === "link") && (
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)]">
                Title *
              </label>
              <input
                type="text"
                required
                value={upTitle}
                onChange={(e) => setUpTitle(e.target.value)}
                placeholder="e.g. Ch 1 Real Numbers Handwritten Notes"
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
              />
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)]">
                Category *
              </label>
              <select
                value={upCategory}
                onChange={(e) => setUpCategory(e.target.value as MaterialCategory)}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)]">
                Class *
              </label>
              <select
                value={upClass}
                onChange={(e) => {
                  const cls = Number(e.target.value) as ClassLevel;
                  setUpClass(cls);
                  setUpChapterId("");
                }}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm"
              >
                <option value={9}>Class 9 Maths</option>
                <option value={10}>Class 10 Maths</option>
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-[var(--text-muted)]">
                Subject
              </span>
              <div className="mt-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-sm font-medium text-teal-400">
                {upSubjectId ? "Mathematics" : "Add Mathematics in Subjects tab"}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {upCategory === "note" && (
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)]">
                  Chapter (Optional)
                </label>
                <select
                  value={upChapterId}
                  onChange={(e) => setUpChapterId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm"
                >
                  <option value="">General / All Chapters</option>
                  {upChapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      Ch {c.chapter_number}: {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(upCategory === "question_paper" || upCategory === "pyq") && (
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)]">
                  Year
                </label>
                <input
                  type="number"
                  min={2000}
                  max={2035}
                  value={upYear}
                  onChange={(e) => setUpYear(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm"
                />
              </div>
            )}

            {upCategory === "question_paper" && (
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)]">
                  Paper Type
                </label>
                <select
                  value={upPaperType}
                  onChange={(e) => setUpPaperType(e.target.value as PaperType)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm"
                >
                  {Object.entries(PAPER_TYPE_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)]">
                Content Language
              </label>
              <select
                value={upLanguage}
                onChange={(e) => setUpLanguage(e.target.value as LanguageCode)}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm"
              >
                {Object.entries(LANGUAGE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {uploadMode === "link" ? (
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)]">
                External PDF / Google Drive URL *
              </label>
              <input
                type="url"
                required
                value={upExternalUrl}
                onChange={(e) => setUpExternalUrl(e.target.value)}
                placeholder="https://drive.google.com/..."
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
              />
            </div>
          ) : uploadMode === "single" ? (
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)]">
                File (PDF, Image, Doc, or ZIP) *
              </label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.ppt,.pptx,.zip"
                required
                onChange={(e) => setUpFile(e.target.files?.[0] ?? null)}
                className="mt-1 block w-full rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-teal-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
              />
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)]">
                  Select Multiple Files (PDF, Image, Doc, or ZIP) *
                </label>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.ppt,.pptx,.zip"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? []);
                    setBulkItems(
                      files.map((f) => ({
                        file: f,
                        title: f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
                        chapterId: "",
                      }))
                    );
                  }}
                  className="mt-1 block w-full rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-teal-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                />
              </div>

              {bulkItems.length > 0 && (
                <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
                  <p className="text-xs font-semibold text-teal-400">
                    {bulkItems.length} PDF(s) ready to upload:
                  </p>
                  {bulkItems.map((item, idx) => (
                    <div
                      key={`${item.file.name}-${idx}`}
                      className="grid grid-cols-1 gap-2 border-b border-[var(--border-subtle)] pb-2 last:border-b-0 last:pb-0 sm:grid-cols-2"
                    >
                      <input
                        type="text"
                        required
                        value={item.title}
                        onChange={(e) =>
                          setBulkItems((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, title: e.target.value } : row
                            )
                          )
                        }
                        placeholder="Title"
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs"
                      />
                      {upCategory === "note" && (
                        <select
                          value={item.chapterId}
                          onChange={(e) =>
                            setBulkItems((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, chapterId: e.target.value } : row
                              )
                            )
                          }
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs"
                        >
                          <option value="">General / All Chapters</option>
                          {upChapters.map((c) => (
                            <option key={c.id} value={c.id}>
                              Ch {c.chapter_number}: {c.name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={busy || (uploadMode === "bulk" && bulkItems.length === 0)}
            className="w-full rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white hover:bg-teal-500 disabled:opacity-50 sm:w-auto sm:px-6"
          >
            {busy
              ? "Uploading..."
              : uploadMode === "single"
              ? "Upload & Publish File"
              : uploadMode === "link"
              ? "Publish External Link"
              : `Upload All (${bulkItems.length}) Files`}
          </button>
        </form>
      )}

      {/* TAB 2: MANAGE MATERIALS */}
      {tab === "materials" && (
        <div className="mt-6 space-y-4">
          <input
            type="search"
            value={matSearch}
            onChange={(e) => setMatSearch(e.target.value)}
            placeholder="Search uploaded PDFs..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
          />

          {editingMaterial && (
            <form
              onSubmit={handleSaveMaterialEdit}
              className="space-y-3 rounded-2xl border border-teal-500/40 bg-[var(--bg-surface)] p-4"
            >
              <h3 className="text-sm font-bold text-teal-400">Edit Material</h3>
              <input
                type="text"
                required
                value={editingMaterial.title}
                onChange={(e) =>
                  setEditingMaterial({ ...editingMaterial, title: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <select
                  value={editingMaterial.class_level}
                  onChange={(e) =>
                    setEditingMaterial({
                      ...editingMaterial,
                      class_level: Number(e.target.value) as ClassLevel,
                    })
                  }
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
                >
                  <option value={9}>Class 9</option>
                  <option value={10}>Class 10</option>
                </select>
                <select
                  value={editingMaterial.language}
                  onChange={(e) =>
                    setEditingMaterial({
                      ...editingMaterial,
                      language: e.target.value as LanguageCode,
                    })
                  }
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
                >
                  {Object.entries(LANGUAGE_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
                {(editingMaterial.category === "question_paper" ||
                  editingMaterial.category === "pyq") && (
                  <input
                    type="number"
                    value={editingMaterial.year ?? ""}
                    onChange={(e) =>
                      setEditingMaterial({
                        ...editingMaterial,
                        year: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    placeholder="Year"
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
                  />
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditingMaterial(null)}
                  className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="space-y-2.5">
            {filteredMaterials.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-[var(--border-subtle)] p-8 text-center text-sm text-[var(--text-muted)]">
                No materials uploaded yet.
              </p>
            ) : (
              filteredMaterials.map((m) => (
                <div
                  key={m.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{m.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Class {m.class_level} • {getSubjectName(m.subject_id)} •{" "}
                      {CATEGORY_LABELS[m.category]}
                      {m.year ? ` • ${m.year}` : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingMaterial(m)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium hover:border-teal-400/50 hover:text-teal-400"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingDelete({ type: "material", item: m })}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: ROADMAPS */}
      {tab === "roadmaps" && (
        <div className="mt-6 space-y-5">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <span className="text-sm font-semibold">Roadmap Class</span>
            <select
              value={rmClass}
              onChange={(e) => setRmClass(Number(e.target.value) as ClassLevel)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
            >
              <option value={9}>Class 9 Maths</option>
              <option value={10}>Class 10 Maths</option>
            </select>
          </div>

          <form
            onSubmit={handleSaveRoadmapStep}
            className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
          >
            <h2 className="text-sm font-bold">
              {editingStep ? "Edit Roadmap Step" : "Add Roadmap Step"}
            </h2>
            <input
              type="text"
              required
              value={rmTitle}
              onChange={(e) => setRmTitle(e.target.value)}
              placeholder="Step title (e.g. Step 1: Real Numbers)"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              value={rmDesc}
              onChange={(e) => setRmDesc(e.target.value)}
              placeholder="Short study instructions..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select
                value={rmNoteId}
                onChange={(e) => setRmNoteId(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
              >
                <option value="">Optional: Link a Note / PYQ</option>
                {rmAvailableNotes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.title}
                  </option>
                ))}
              </select>
              <input
                type="url"
                value={rmVideoUrl}
                onChange={(e) => setRmVideoUrl(e.target.value)}
                placeholder="Optional: YouTube video URL"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
              >
                <Plus className="h-3.5 w-3.5" />
                {editingStep ? "Update Step" : "Add Step"}
              </button>
              {editingStep && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingStep(null);
                    setRmTitle("");
                    setRmDesc("");
                    setRmNoteId("");
                    setRmVideoUrl("");
                  }}
                  className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-2.5">
            {rmSteps.map((step, idx) => (
              <div
                key={step.id}
                className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold">
                    {idx + 1}. {step.title}
                  </p>
                  {step.description && (
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {step.description}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0 || busy}
                    onClick={() => handleMoveStep(idx, -1)}
                    aria-label="Move step up"
                    className="rounded-lg border border-[var(--border-subtle)] p-2 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === rmSteps.length - 1 || busy}
                    onClick={() => handleMoveStep(idx, 1)}
                    aria-label="Move step down"
                    className="rounded-lg border border-[var(--border-subtle)] p-2 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingStep(step);
                      setRmTitle(step.title);
                      setRmDesc(step.description ?? "");
                      setRmNoteId(step.note_id ?? "");
                      setRmVideoUrl(step.video_url ?? "");
                    }}
                    className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-2 text-xs font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete({ type: "roadmap", item: step })}
                    className="rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-2 text-xs font-medium text-red-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SUBJECTS & CHAPTERS */}
      {tab === "taxonomy" && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Subjects */}
          <section className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <FolderPlus className="h-4 w-4 text-teal-400" />
              Subjects
            </h2>
            <form onSubmit={handleAddSubject} className="flex flex-col gap-2">
              <div className="flex gap-2">
                <select
                  value={newSubClass}
                  onChange={(e) => setNewSubClass(Number(e.target.value) as ClassLevel)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
                >
                  <option value={9}>Class 9</option>
                  <option value={10}>Class 10</option>
                </select>
                <input
                  type="text"
                  required
                  value={newSubName}
                  onChange={(e) => setNewSubName(e.target.value)}
                  placeholder="Subject name"
                  className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="rounded-xl bg-teal-600 py-2 text-xs font-semibold text-white hover:bg-teal-500"
              >
                Add Subject
              </button>
            </form>

            <div className="space-y-2">
              {subjects.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs"
                >
                  <span>
                    <strong>Class {s.class_level}</strong> • {s.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPendingDelete({ type: "subject", item: s })}
                    className="text-red-400 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Chapters */}
          <section className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <BookOpen className="h-4 w-4 text-teal-400" />
              Chapters
            </h2>
            <form onSubmit={handleAddChapter} className="flex flex-col gap-2">
              <select
                value={newChSubjectId}
                onChange={(e) => setNewChSubjectId(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    Class {s.class_level} — {s.name}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  required
                  value={newChNumber}
                  onChange={(e) => setNewChNumber(e.target.value)}
                  placeholder="Ch #"
                  className="w-20 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  value={newChName}
                  onChange={(e) => setNewChName(e.target.value)}
                  placeholder="Chapter name"
                  className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="rounded-xl bg-teal-600 py-2 text-xs font-semibold text-white hover:bg-teal-500"
              >
                Add Chapter
              </button>
            </form>

            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {chapters.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs"
                >
                  <span className="truncate pr-2">
                    Ch {c.chapter_number}: {c.name}{" "}
                    <span className="text-[var(--text-muted)]">
                      ({getSubjectName(c.subject_id)})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setPendingDelete({ type: "chapter", item: c })}
                    className="shrink-0 text-red-400 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Confirm Delete"
        message={
          pendingDelete?.type === "material"
            ? `Are you sure you want to delete "${pendingDelete.item.title}"? This will also remove the PDF file.`
            : pendingDelete?.type === "roadmap"
            ? `Delete roadmap step "${pendingDelete.item.title}"?`
            : pendingDelete?.type === "subject"
            ? `Delete subject "${pendingDelete.item.name}" and all its chapters/materials?`
            : pendingDelete?.type === "chapter"
            ? `Delete chapter "${pendingDelete.item.name}"?`
            : ""
        }
        loading={busy}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
