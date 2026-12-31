"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyCodeButton({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-pink-600 px-4 text-sm font-bold text-white transition hover:bg-pink-500 active:scale-95"
      aria-label={label || `Copy code ${code}`}
    >
      {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
