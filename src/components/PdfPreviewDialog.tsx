"use client";

import { useEffect, useRef } from "react";
import { Download, ExternalLink, X } from "lucide-react";

interface PdfPreviewDialogProps {
  open: boolean;
  title: string;
  fileUrl: string;
  onClose: () => void;
}

export function PdfPreviewDialog({
  open,
  title,
  fileUrl,
  onClose,
}: PdfPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="pdf-preview-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[96vw] max-w-4xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
        <h2
          id="pdf-preview-title"
          className="line-clamp-1 flex-1 text-sm font-semibold sm:text-base"
        >
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-teal-400/50 hover:text-teal-400"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open
          </a>
          <a
            href={fileUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-500"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="h-[72vh] w-full bg-black/20">
        {open && (
          <iframe
            src={fileUrl}
            title={title}
            className="h-full w-full border-0"
          />
        )}
      </div>

      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-2 text-center text-xs text-[var(--text-muted)]">
        On mobile? If the preview doesn&apos;t load inline, tap <strong>Open</strong> or{" "}
        <strong>Download</strong> above.
      </div>
    </dialog>
  );
}
