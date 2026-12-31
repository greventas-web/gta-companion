"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { X } from "lucide-react";

import { useInstallPrompt } from "@/hooks/useInstallPrompt";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300";

export default function InstallPrompt() {
  const pathname = usePathname();
  const { ready, installed, ios, dismissed, canPrompt, dismiss, promptInstall } =
    useInstallPrompt();

  const visible =
    ready &&
    !installed &&
    !dismissed &&
    pathname !== "/app" &&
    !pathname.startsWith("/map") &&
    !pathname.startsWith("/community/admin");

  useEffect(() => {
    if (!visible) {
      delete document.documentElement.dataset.gtaInstallPrompt;
      return;
    }
    document.documentElement.dataset.gtaInstallPrompt = "1";
    return () => {
      delete document.documentElement.dataset.gtaInstallPrompt;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[90] flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] print:hidden">
      <section
        aria-label="Install the app"
        data-testid="install-prompt"
        className="pointer-events-auto w-full max-w-xl rounded-[24px] border border-pink-300/25 bg-[#140812]/95 p-3 text-white shadow-[0_18px_50px_rgba(0,0,0,.55)] sm:p-4"
      >
        <div className="flex items-start gap-3">
          <Image
            src="/logo/logo-night.jpg"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-white/20"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold text-white">
              {ios ? "Add to Home Screen" : "Install the app"}
            </h2>
            <p className="mt-1 text-sm leading-6 text-zinc-300">
              {ios
                ? "In Safari, tap Share, then Add to Home Screen, then Add."
                : "Add GTA Companion to your home screen or desktop. Unofficial fan app for GTA 6, not affiliated with Rockstar Games."}
            </p>
          </div>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss install prompt"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 pl-[3.75rem]">
          {ios ? (
            <Link href="/app" className={buttonClass}>
              How to add it
            </Link>
          ) : canPrompt ? (
            <button type="button" className={buttonClass} onClick={() => void promptInstall()}>
              Install
            </button>
          ) : (
            <Link href="/app" className={buttonClass}>
              Install the app
            </Link>
          )}
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex min-h-11 items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:text-white"
          >
            Not now
          </button>
        </div>
      </section>
    </div>
  );
}
