"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

function subscribe(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === "studysetu-theme" &&
      (e.newValue === "light" || e.newValue === "dark")
    ) {
      document.documentElement.setAttribute("data-theme", e.newValue);
      document
        .querySelector('meta[name="color-scheme"]')
        ?.setAttribute("content", e.newValue);
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener("studysetu-theme-change", callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("studysetu-theme-change", callback);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", next);
    try {
      localStorage.setItem("studysetu-theme", next);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    window.dispatchEvent(new Event("studysetu-theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-teal-500/25 bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-teal-400/60 hover:text-teal-400"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
