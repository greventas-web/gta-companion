import AndroidDownload from "@/components/app/AndroidDownload";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import InstallCallout from "@/components/pwa/InstallCallout";
import { pageMetadata } from "@/lib/launch";
import { withThinRobots } from "@/lib/thin-content";
import { IMAGE_CREDIT, SITE, UNOFFICIAL_DISCLAIMER } from "@/lib/site";

const title = "GTA 6 Companion App";
const description =
  "Download the unofficial GTA Companion Android app, or add the site to your home screen on iPhone, Android, and PC. Not affiliated with Rockstar Games or Take-Two.";

export const metadata = withThinRobots(pageMetadata(title, description));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE.name,
  alternateName: title,
  url: `${SITE.url}/app`,
  applicationCategory: "ReferenceApplication",
  operatingSystem: "Android, iOS, Windows, macOS, ChromeOS",
  description,
  browserRequirements: "Any browser already open on the phone. The Android app is a file download on this page.",
};

const platforms = [
  {
    id: "iphone",
    title: "iPhone and iPad",
    steps: [
      "Open www.gta-companion.com in Safari.",
      "Tap the Share button.",
      "Tap Add to Home Screen.",
      "Tap Add. The icon is the night-skyline logo.",
    ],
  },
  {
    id: "android",
    title: "Android home screen",
    steps: [
      "This adds the website to your home screen. It is not the Android app.",
      "Stay in the browser you already have open.",
      "Open that browser's menu and choose Add to Home screen, or Install, if it offers one.",
      "Confirm. The icon opens the site.",
    ],
  },
  {
    id: "pc",
    title: "PC and Mac",
    steps: [
      "Open the site in Chrome or Edge.",
      "Click Install the app, or the install icon in the address bar.",
      "Confirm. The app opens in its own window.",
      "On Mac Safari, use the Share menu, then Add to Dock.",
    ],
  },
];

export default function AppInstallPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        badge="Unofficial fan app"
        title={title}
        description="Download the unofficial Android app on this page, or add the site to your home screen. Grand Theft Auto VI is out on PlayStation 5 and Xbox Series X|S."
      >
        <InstallCallout />
      </PageHero>

      <AndroidDownload placement="page" />

      <h2 className="mt-10 text-2xl font-black tracking-[-0.03em] text-white sm:text-3xl">Add the site to your home screen</h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">
        These steps save the website on a phone or computer. They are separate from the Android app download.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {platforms.map((platform) => (
          <section
            key={platform.id}
            aria-labelledby={`${platform.id}-install`}
            className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6"
          >
            <h2 id={`${platform.id}-install`} className="text-xl font-black text-white">
              {platform.title}
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
              {platform.steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#6d28d9] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <section className="mt-8 rounded-[28px] border border-violet-300/20 bg-[#1a0a2e]/80 p-6 sm:p-8">
        <h2 className="text-xl font-black text-white">What stays on your device</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300">
          After you open a page, you can read it again without a connection.
          Home and this install page are saved with the app. The live map, the
          launch notes, and vehicles are also home-screen shortcuts. New pages
          still load from the network when you have one, so the database stays
          current. Map submissions and admin tools are never saved for
          offline use.
        </p>
      </section>

      <p className="mt-8 max-w-3xl text-sm leading-6 text-zinc-500">
        {UNOFFICIAL_DISCLAIMER} {IMAGE_CREDIT}.
      </p>
    </PageShell>
  );
}
