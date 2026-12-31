/**
 * Device progress backup for map finds and the 100% checklist.
 * Files stay on the player's machine. Nothing is uploaded.
 */
import { TRACK_EVENT, readLocalMarks, writeLocalMarks } from "@/lib/pro/tracker";
import type { Marks } from "@/lib/pro/marks";

export const CHECKLIST_KEY = "gta-companion-100-checklist";
export const CHECKLIST_EVENT = "gta-companion-100-checklist";

export type ProgressBackup = {
  app: "gta-companion";
  version: 1;
  exportedAt: string;
  mapMarks: string[];
  checklist: Record<string, boolean>;
};

function readChecklist(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeChecklist(next: Record<string, boolean>) {
  try {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked */
  }
  window.dispatchEvent(new Event(CHECKLIST_EVENT));
}

export function readProgressBackup(): ProgressBackup {
  const marks = readLocalMarks();
  const mapMarks = Object.entries(marks)
    .filter(([, entry]) => entry[0] === 1)
    .map(([id]) => id)
    .sort();
  return {
    app: "gta-companion",
    version: 1,
    exportedAt: new Date().toISOString(),
    mapMarks,
    checklist: readChecklist(),
  };
}

export function downloadProgressBackup() {
  const backup = readProgressBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const stamp = backup.exportedAt.slice(0, 10);
  link.href = url;
  link.download = `gta-companion-progress-${stamp}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function isBackup(value: unknown): value is ProgressBackup {
  if (!value || typeof value !== "object") return false;
  const row = value as Partial<ProgressBackup>;
  return row.app === "gta-companion" && row.version === 1 && Array.isArray(row.mapMarks) && Boolean(row.checklist) && typeof row.checklist === "object";
}

/** Merge a backup into this device. Existing finds stay marked. */
export function importProgressBackup(raw: string): { mapAdded: number; checklistAdded: number } {
  const parsed = JSON.parse(raw) as unknown;
  if (!isBackup(parsed)) {
    throw new Error("That file is not a GTA Companion progress backup.");
  }
  const current = readLocalMarks();
  const now = Date.now();
  let mapAdded = 0;
  const next: Marks = { ...current };
  for (const id of parsed.mapMarks) {
    if (typeof id !== "string" || !id) continue;
    if (next[id]?.[0] === 1) continue;
    next[id] = [1, now];
    mapAdded += 1;
  }
  writeLocalMarks(next);
  window.dispatchEvent(new Event(TRACK_EVENT));

  const checklist = readChecklist();
  let checklistAdded = 0;
  for (const [task, done] of Object.entries(parsed.checklist)) {
    if (!done || checklist[task]) continue;
    checklist[task] = true;
    checklistAdded += 1;
  }
  writeChecklist(checklist);
  return { mapAdded, checklistAdded };
}
