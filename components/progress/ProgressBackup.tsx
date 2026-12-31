"use client";

import { useRef, useState } from "react";

import { downloadProgressBackup, importProgressBackup } from "@/lib/progress/backup";

export default function ProgressBackup({ compact = false }: { compact?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState("");

  async function onFile(file: File | undefined) {
    if (!file) return;
    try {
      const text = await file.text();
      const result = importProgressBackup(text);
      setNote(`Imported ${result.mapAdded} map finds and ${result.checklistAdded} checklist rows.`);
    } catch (error) {
      setNote(error instanceof Error ? error.message : "Could not read that backup.");
    }
  }

  return (
    <div className={compact ? "space-y-2" : "mt-6 space-y-3 rounded-[24px] border border-white/10 bg-[#08080A] p-5"}>
      {compact ? null : (
        <div>
          <h2 className="text-lg font-black text-white">Move progress to another device</h2>
          <p className="mt-1 text-sm leading-6 text-zinc-400">
            Export saves map finds and checklist ticks in a file on this device. Import merges that file into this browser.
          </p>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            downloadProgressBackup();
            setNote("Backup downloaded.");
          }}
          className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100"
        >
          Export progress
        </button>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100"
        >
          Import progress
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(event) => {
            void onFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>
      {note ? <p className="text-xs leading-5 text-pink-100">{note}</p> : null}
    </div>
  );
}
