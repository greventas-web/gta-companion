import Image from "next/image";
import Link from "next/link";

import Breadcrumb from "@/components/Breadcrumb";
import FaqSection, { faqPageJsonLd, type FaqItem } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { NotConfirmed, ProseSection, UpdatedLine } from "@/components/simple/AnchorList";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero } from "@/components/simple/SimpleCard";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import { pageMetadata } from "@/lib/launch";
import TrailerStrip from "@/components/media/TrailerStrip";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { radioLogoSize, stationPages } from "@/lib/simple/radio";

/**
 * One radio-stations guide (batch 5, Nov 28 2026). The 22 one-line
 * /radio/<station> pages now 308 here, to /radio#<station>.
 * Hosts and voices: Rockstar's radio Newswire (Oct 8 2026) and launch
 * credits, cross-checked with VGC, Pitchfork, GameSpot, The Games Wiki and
 * News About GTA 6. Album and score: Rockstar Newswire (Sep 17, Oct 29),
 * Radio Times, NME and Justice's Bandcamp. Checked Nov 28 2026.
 */
const TITLE = "GTA 6 radio stations: every station, host and genre";
const DESCRIPTION =
  "All 22 GTA 6 radio stations with their hosts, the real people who voice them and the music they play, plus how to change station, listen on foot and unlock the two hidden playlists. Unofficial.";

export const metadata = pageMetadata("GTA 6 Radio Stations: All 22 Stations and Hosts", DESCRIPTION);

/** Real people behind each on-air name, from the launch credits. */
const VOICES: Record<string, string> = {
  "afrobank-fm": "Burna Boy and Palms Trax (Jay Donaldson)",
  "back-country-radio": "Morgan Wallen and Lana Del Rey",
  "the-chamber-106-6": "Kerry King and Tom Araya, with Brian Posehn",
  "circoloco-records-radio": "Seth Troxler and Antonio Carbonaro",
  "cocoteo-fm": "Bad Bunny and RaiNao",
  "dirty-south-classics": "Trick Daddy and Trina, as themselves",
  "emotion-98-3": "Doug Stanhope",
  "flash-fm": "Robyn and Alex Consani, as themselves",
  "gloriana-blues-radio": "Buddy Guy and Keith Richards",
  "honey-fm": "Chilli and T-Boz of TLC",
  "kaleidoscope-fm": "Jeremy Irons",
  "leonida-jazz-radio": "Randy Brecker and Stanley Clarke",
  "radio-la-ola": "Gloria and Emilio Estefan",
  "radio-on-u": "Adrian Sherwood",
  "stockyard-fm": "PinkPantheress and The Dare",
  "symphony-fm": "Yuja Wang",
  "v-rock": "Lindsey Buckingham and Michael McDonald",
  "vice-city-fm": "\"Weird Al\" Yankovic and Brigitte Nielsen",
  "vice-city-rap-radio": "JT and DJ Stevie J",
  "worldwide-fm": "Gilles Peterson",
  wktt: "Jason Sudeikis and Stavros Halkias",
  "the-wipe": "Anitta, with John Leguizamo and Janelle James",
};

const faqs: FaqItem[] = [
  {
    question: "How many radio stations are in GTA 6?",
    answer:
      "22 at launch: 20 music stations and two talk stations, WKTT and The Wipe. Some lists say 24 because they also count the two hidden playlists, The Vault Radio and The Sniper of La Perle.",
  },
  {
    question: "How do you change the radio station in GTA 6?",
    answer:
      "In a vehicle, hold D-pad Left to open the radio wheel, then pick a station with the right stick or L1 and R1. Cross or A turns the radio on and off.",
  },
  {
    question: "Can you listen to the radio on foot?",
    answer:
      "Yes, with headphones. Zeke's Gadgets in Hamlet sells them for $119. Equip them from the items tab and open the same radio menu with a held D-pad Left.",
  },
  {
    question: "Who hosts the stations?",
    answer:
      "Real musicians and actors play the DJs. Bad Bunny is El Martillo on Cocoteo FM, Morgan Wallen and Lana Del Rey host Back Country Radio, and Jason Sudeikis hosts a show on WKTT.",
  },
];

const music = stationPages.filter((station) => station.genre !== "Talk");
const talk = stationPages.filter((station) => station.genre === "Talk");

function StationBlock({ station }: { station: (typeof stationPages)[number] }) {
  const size = radioLogoSize(station.image);
  return (
    <li id={station.slug} className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-start gap-4">
        <Image
          src={station.image}
          alt={`${station.name} station badge on the in-game radio wheel`}
          width={size.width}
          height={size.height}
          className="h-[60px] w-[60px] shrink-0 rounded-xl object-contain"
        />
        <div className="min-w-0">
          <h3 className="text-lg font-black leading-6 text-white">{station.name}</h3>
          <p className="mt-0.5 text-sm font-bold text-violet-200">{station.genre}</p>
        </div>
      </div>
      <dl className="mt-3 space-y-1 text-sm leading-6">
        <div>
          <dt className="inline font-bold text-zinc-400">On air: </dt>
          <dd className="inline text-zinc-200">{station.hosts}</dd>
        </div>
        {VOICES[station.slug] ? (
          <div>
            <dt className="inline font-bold text-zinc-400">Voiced by: </dt>
            <dd className="inline text-zinc-200">{VOICES[station.slug]}</dd>
          </div>
        ) : null}
      </dl>
      {station.summary ? <p className="mt-2 text-[15px] leading-6 text-zinc-300">{station.summary}</p> : null}
    </li>
  );
}

export default function RadioPage() {
  return (
    <PageShell>
      <JsonLd data={hubArticleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/radio", image: "/images/footage/electronics-stores/zekes-gadgets.webp" })} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={hubBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Radio stations", path: "/radio" }])} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Radio stations" }]} />
      <div className="mt-6">
        <SimpleHero title="GTA 6 radio stations" kind="radio" image="/images/official/news/radio-stations.webp" imageAlt="GTA 6 radio stations. Image: Rockstar Games" credit="Image: Rockstar Games" />
        <TrailerStrip frames={trailerFrames("/radio")} />
      </div>
      <UpdatedLine />

      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        22 stations at launch: 20 music and two talk. Rockstar named six before release and kept the hosts quiet until the credits.
      </p>
      <details className="mt-4 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <summary className="cursor-pointer text-sm font-bold text-pink-200">What each listing includes</summary>
        <p className="mt-3 text-base leading-7 text-zinc-300">
          Every station below has its on-air DJ names, the people who voice them, the music it plays and Rockstar&apos;s own description where one exists. Further down: the radio controls, listening on foot, and the two hidden playlists you unlock with the WAiNK app. A lot of real artists play themselves, or a thinly veiled version of themselves.
        </p>
      </details>

      <QuickFacts
        facts={[
          { label: "Stations", value: "22" },
          { label: "Music", value: "20" },
          { label: "Talk", value: "2" },
          { label: "Hidden playlists", value: "2" },
          { label: "Radio wheel", value: "Hold D-pad Left" },
        ]}
      />

      <ProseSection
        id="controls"
        heading="How to change station"
        paragraphs={[
          "In any vehicle, hold D-pad Left to open the radio wheel, then pick a station with the right stick or flick through with L1 and R1. Cross or A switches the radio on and off, and a quick double tap of Left also turns it off. Just tapping Left or Right works the turn signals, so hold the button when you want the radio.",
          "The same held menu has a vehicle tab. Push the right stick up to swap from radio to vehicle and you get headlights, hazards, the engine and the windows.",
        ]}
      />

      <ProseSection
        id="on-foot"
        heading="Listening on foot and podcasts"
        paragraphs={[
          "Rockstar says radio and podcasts can be heard in vehicles and on foot, through headphones or earbuds connected to the characters' phones. In practice you need to buy headphones first. Zeke's Gadgets in Hamlet is the first electronics shop most players reach, and a pair costs $119. Equip them from the items tab and the held D-pad Left menu works while walking.",
          "Podcasts live in the On Demand tab rather than on the dial, so they don't count as stations.",
        ]}
      >
        <p className="mt-4 text-base text-zinc-300">
          More on the shops: <Link href="/where-to-find/electronics-stores" className="text-violet-200 underline underline-offset-4">electronics stores</Link>.
        </p>
      </ProseSection>

      <section id="music-stations" className="mt-12 max-w-5xl scroll-mt-24">
        <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">
          Music stations <span className="text-zinc-500">({music.length})</span>
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-300">
          On-air names are the ones Rockstar uses in game. The voices come from the launch credits. The longer descriptions follow Rockstar&apos;s October 8
          radio post, which only covered the first six stations, so the rest just get their genre.
        </p>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {music.map((station) => (
            <StationBlock key={station.slug} station={station} />
          ))}
        </ol>
      </section>

      <section id="talk-stations" className="mt-12 max-w-5xl scroll-mt-24">
        <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">Talk stations</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-300">
          On WKTT, Jason Sudeikis hosts The Richard Bastion Show and Stavros Halkias hosts Hit the Bricks. The Wipe is the newer of the
          two, with Anitta&apos;s advice show plus shows from John Leguizamo and Janelle James.
        </p>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {talk.map((station) => (
            <StationBlock key={station.slug} station={station} />
          ))}
        </ol>
      </section>

      <ProseSection
        id="hidden-playlists"
        heading="The two hidden playlists"
        paragraphs={[
          "Two more listening options are locked at the start. You unlock both by scanning posters with the WAiNK app, and both count toward 100% completion under Progress, Collections, Unique Playlists.",
          "The Vault Radio is a house and techno mix hosted by DJ Pretzel, unlocked from a poster inside The Vault nightclub in Downtown Vice City. The Sniper of La Perle is a Haitian kompa and hip-hop mixtape hosted by Kodak Black and presented by Michaël Brun. It needs four posters in La Perle and Crosstown, one of them inside the Jack of Hearts club.",
        ]}
      >
        <NotConfirmed>
          The exact poster spots for The Sniper of La Perle. Guides agree on four posters around La Perle and Crosstown, but they describe them
          differently and the game doesn&apos;t show which ones you&apos;ve already scanned.
        </NotConfirmed>
        <p className="mt-4 text-base text-zinc-300">
          Poster locations: <Link href="/collectibles/unique-playlists" className="text-violet-200 underline underline-offset-4">unique playlists</Link>.
        </p>
      </ProseSection>

      <ProseSection
        id="album-and-score"
        heading="The Album and the score by Justice"
        paragraphs={[
          "Grand Theft Auto VI: The Album is a separate soundtrack of 34 new songs, made with Atlantic Records and released with the game on November 19, 2026. Singles included Morgan Wallen's \"Last Thing You Need\", Travis Scott's \"RHYNO\" and Keith Richards' \"Bright Lights, Big City\".",
          "The French duo Justice wrote the game's adaptive score, which shifts with what you're doing. The score album has 30 tracks and comes out on December 11, 2026 on streaming, CD and vinyl. It includes \"Flower in a Hurricane\" from the launch trailer and \"Pusher\" with Gesaffelstein.",
        ]}
      />

      <FaqSection faqs={faqs} />

      <CardGrid heading="Related">
        <SimpleCard href="/guides/controls-and-settings" title="Controls and settings" small />
        <SimpleCard href="/guides/phone-and-apps" title="Phone and apps" small />
        <SimpleCard href="/collectibles/unique-playlists" title="Unique playlists" small />
        <SimpleCard href="/phone/podcasts" title="Podcasts" small />
      </CardGrid>
    </PageShell>
  );
}
