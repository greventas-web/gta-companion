import Link from "next/link";

import Breadcrumb from "@/components/Breadcrumb";
import { faqPageJsonLd, type FaqItem } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { UpdatedLine } from "@/components/simple/AnchorList";
import { SimpleHero } from "@/components/simple/SimpleCard";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import { pageMetadata } from "@/lib/launch";

const TITLE = "GTA 6 FAQ: quick answers";
const DESCRIPTION =
  "Unofficial GTA 6 quick answers: price, platforms and 30 fps, chapters and replays, switching between Jason and Lucia, fast travel, money, cheats and 100% completion.";

export const metadata = pageMetadata("GTA 6 FAQ: Quick Answers", DESCRIPTION);

/**
 * Batch 5 (Nov 28 2026): each answer is the one already fact-checked on the
 * linked guide (two sources or our own playthrough), shortened.
 */
const groups: { id: string; heading: string; guide: { href: string; label: string }; faqs: FaqItem[] }[] = [
  {
    id: "buying",
    heading: "Price, platforms and performance",
    guide: { href: "/guides/editions-price-and-pc", label: "Editions, price and PC" },
    faqs: [
      { question: "How much is GTA 6?", answer: "$79.99 for Standard and $99.99 for Ultimate in the US. In the UK it's £69.99 and £89.99." },
      { question: "Is GTA 6 on PC?", answer: "Not yet. Rockstar hasn't announced a PC version or a date." },
      { question: "Does GTA 6 have a 60 fps mode?", answer: "No. It targets 30 fps on every console, including PS5 Pro, and Rockstar has said a performance mode isn't planned." },
      { question: "Is GTA 6 online at launch?", answer: "No. It's single player only, with no online mode or co-op and no announced date." },
      { question: "Does the GTA 6 box have a disc?", answer: "No. The box holds a download code for the Standard Edition." },
    ],
  },
  {
    id: "story",
    heading: "Story and saves",
    guide: { href: "/guides/story-walkthrough", label: "Story walkthrough (Chapters 1 to 3)" },
    faqs: [
      { question: "How many chapters are in GTA 6?", answer: "Five, plus a short prologue. Published lists count about 91 to 93 story missions." },
      { question: "Can you replay missions in GTA 6?", answer: "No. There is no replay menu. Load a manual save from before the mission, or use Retry Checkpoint and Restart Mission while you're still in it." },
      { question: "Does GTA 6 have New Game Plus?", answer: "No. A new game starts again at the prologue without your money, cars or upgrades." },
      { question: "How do you skip cutscenes?", answer: "Hold Cross on PS5 or A on Xbox while the cutscene plays. Tapping doesn't skip." },
    ],
  },
  {
    id: "jason-and-lucia",
    heading: "Jason and Lucia",
    guide: { href: "/guides/jason-and-lucia", label: "Jason and Lucia guide" },
    faqs: [
      { question: "How do you switch characters in GTA 6?", answer: "Hold Right on the D-pad and press R1 on PS5 or RB on Xbox. It works after the Chapter 2 mission Coffee Break." },
      { question: "When can you play as Lucia?", answer: "Briefly in a few Chapter 1 missions, ending with Discharge Time. You explore the open world as her from the start of Chapter 2." },
      { question: "Do Jason and Lucia share stats?", answer: "No. Each has their own health, stamina and Focus levels in the Fitness app." },
    ],
  },
  {
    id: "getting-around",
    heading: "Controls, phone and getting around",
    guide: { href: "/guides/phone-and-apps", label: "Phone and apps guide" },
    faqs: [
      { question: "Is there first person in GTA 6?", answer: "No full mode. Standing still, hold L2 or LT and press R3 for an eye-level look; moving ends it. Guns with an optic can aim down the sight." },
      { question: "Is there fast travel in GTA 6?", answer: "Yes. Order a RydeMe from the phone after the Chapter 1 mission Buck Me, and skip the ride for $100 extra." },
      { question: "How do you call your car?", answer: "Open Scooter Bros, pick a registered car and choose Request. The app unlocks after the Chapter 2 mission Moses. Before that, call Joey." },
      { question: "How do you lose the cops in GTA 6?", answer: "Break line of sight, leave the red search area on the map, then change whatever the icons under your stars show: car, outfit, hat or glasses, or a visible gun." },
    ],
  },
  {
    id: "money",
    heading: "Money and property",
    guide: { href: "/guides/make-money-fast", label: "Make money fast guide" },
    faqs: [
      { question: "What is the fastest way to make money in GTA 6?", answer: "It depends on the chapter. In Chapter 2 sell untracked cars to Moses and rob Port Gellhorn safes. In Chapter 3 rob jewelry stores and sell to Yasmani, then sell high-end cars to Randy once you have the key cloner." },
      { question: "Can you buy a house in GTA 6?", answer: "No. Safehouses come with the story: Jason's house in Key Lento, the Starlet Motel in Port Gellhorn and an apartment in Bayside in Chapter 3." },
      { question: "Can you sell guns in GTA 6?", answer: "No. Neither Ammu-Nation nor fences buy weapons. Store spare long guns in your car's trunk or an Ammu-Nation locker." },
    ],
  },
  {
    id: "completion",
    heading: "Cheats, trophies and 100%",
    guide: { href: "/guides/100-percent-completion", label: "100% completion guide" },
    faqs: [
      { question: "When do cheats unlock?", answer: "After you finish the story. Using one turns off trophies and saving for that session." },
      { question: "How many trophies are in GTA 6?", answer: "55 including the platinum, and 28 of them are hidden." },
      { question: "Can you miss anything for 100%?", answer: "No. Everything on the checklist can still be done after the story." },
      { question: "How many challenges are in GTA 6?", answer: "80, in 8 groups of 10. Any 50 unlock One Last Thing, and 70 count for 100%." },
    ],
  },
];

const allFaqs = groups.flatMap((group) => group.faqs);

export default function FAQPage() {
  return (
    <PageShell>
      <JsonLd data={hubArticleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/faq" })} />
      <JsonLd data={faqPageJsonLd(allFaqs)} />
      <JsonLd data={hubBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <div className="mt-6">
        <SimpleHero title="Quick answers" kind="guide" image="/images/official/media/screenshots-places-vice-city-vice-city-03.webp" imageAlt="Vice City in daylight. Image: Rockstar Games" credit="Image: Rockstar Games" />
      </div>
      <UpdatedLine />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        The questions people ask us most, answered in a line or two. Each group links to the full guide where we explain the answer properly,
        with our own screenshots and the sources we checked.
      </p>

      <nav aria-label="On this page" className="mt-8 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <ol className="grid gap-2 text-[15px] font-semibold sm:grid-cols-2">
          {groups.map((group) => (
            <li key={group.id}>
              <a href={`#${group.id}`} className="text-zinc-200 underline-offset-4 hover:text-pink-200 hover:underline">
                {group.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {groups.map((group) => (
        <section key={group.id} id={group.id} className="mt-12 max-w-3xl scroll-mt-24">
          <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">{group.heading}</h2>
          <dl className="mt-5 space-y-4">
            {group.faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <dt className="text-base font-black text-white">{faq.question}</dt>
                <dd className="mt-2 text-[15px] leading-7 text-zinc-300">{faq.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm font-semibold">
            <Link href={group.guide.href} className="text-violet-200 underline underline-offset-4">
              More in the {group.guide.label}
            </Link>
          </p>
        </section>
      ))}
    </PageShell>
  );
}
