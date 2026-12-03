"use client";

import { useEffect } from "react";

import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";
import { useSearch } from "./useSearch";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SearchDialog({
  open,
  onClose,
}: Props) {
  const {
    query,
    setQuery,
    results,
  } = useSearch();

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-black/80 px-3 pt-24 sm:px-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-search-title"
        className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c10] shadow-[0_40px_120px_rgba(0,0,0,.7)]"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="site-search-title" className="sr-only">
          Search GTA Companion
        </h2>

        <div className="relative border-b border-white/10 p-4 sm:p-6">
          <SearchInput
            value={query}
            onChange={setQuery}
          />
        </div>

        <div className="relative max-h-[70vh] overflow-y-auto p-4 sm:p-6">
          <SearchResults
            query={query}
            results={results}
          />
        </div>
      </div>
    </div>
  );
}