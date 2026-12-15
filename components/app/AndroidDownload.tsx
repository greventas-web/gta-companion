import { Download } from "lucide-react";

import { ANDROID_APK_FILENAME, ANDROID_APK_HREF, ANDROID_APP_VERSION } from "@/lib/androidApp";

/** A real file link, so the tap downloads in whichever browser is already open. */
export default function AndroidDownload({ placement }: { placement: "home" | "page" }) {
  return (
    <section
      id="android-app"
      aria-labelledby="android-app-title"
      className={placement === "home" ? "mx-auto max-w-[1600px] px-6 pt-10 sm:px-10 lg:px-14" : "mt-8"}
    >
      <div className="rounded-[28px] border border-pink-400/30 bg-gradient-to-br from-pink-500/15 via-[#140818] to-violet-600/15 p-6 sm:p-8">
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">Unofficial Android app</p>
        <h2 id="android-app-title" className="mt-2 text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">
          Get the Android app
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-100">
          Version {ANDROID_APP_VERSION}. Tap the button to download it in the browser already open on your phone.
          Android may ask you to allow installs from the browser.
        </p>
        <a
          href={ANDROID_APK_HREF}
          download={ANDROID_APK_FILENAME}
          className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-4 text-base font-black text-white shadow-[0_12px_40px_rgba(236,72,153,.45)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200 active:scale-[0.98] sm:w-auto"
        >
          <Download size={20} aria-hidden />
          Download the Android app
        </a>
      </div>
    </section>
  );
}
