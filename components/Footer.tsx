import Link from "next/link";

import SiteLogo from "@/components/SiteLogo";
import SocialLinks from "@/components/SocialLinks";
import SubscribeForm from "@/components/SubscribeForm";
import SupportLink from "@/components/SupportLink";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import { IMAGE_CREDIT, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <Link href="/" aria-label="GTA Companion" className="inline-flex items-center">
              <SiteLogo large />
            </Link>

            <p className="mt-5 max-w-[360px] text-base leading-7 text-zinc-300">
              {SITE.slogan}. An unofficial fan site, not affiliated with
              Rockstar Games or Take-Two.
            </p>

            <p className="mt-3 max-w-[360px] text-sm leading-6 text-zinc-500">
              Tips help keep it running.
            </p>

            <SupportLink className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-pink-300 transition hover:text-pink-200" />

            <SocialLinks className="mt-8 flex max-w-[360px] flex-wrap gap-x-5 gap-y-3" />
          </div>

          <div>
            <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-pink-200">
              Quick Links
            </h3>

            <div className="space-y-2">
              <Link href="/" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Home
              </Link>

              <Link href="/news" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                News
              </Link>

              <Link href="/community" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Community
              </Link>

              <Link href="/timeline" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Timeline
              </Link>

              <Link href="/guides/editions-price-and-pc" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Editions and price
              </Link>

              <Link href="/about" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                About
              </Link>

              <Link href="/editorial" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Editorial
              </Link>

              <Link href="/app#android-app" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Download the Android app
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-pink-200">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              <Link href="/vehicles" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Vehicles
              </Link>

              <Link href="/compare" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Compare
              </Link>

              <Link href="/weapons/tier-list" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Weapon tier list
              </Link>

              <Link href="/characters" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Characters
              </Link>

              <Link href="/locations" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Locations
              </Link>

              <Link href="/stores" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Stores
              </Link>

              <Link href="/clothing" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Clothing
              </Link>

              <Link href="/checklist" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Checklist
              </Link>
              <Link href="/map" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Map
              </Link>

              <Link href="/guides" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Guides
              </Link>

              <Link href="/patch-notes" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Patch notes
              </Link>

              <Link href="/guides/make-money-fast" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Money
              </Link>

              <Link href="/fastest-cars" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Fastest Cars
              </Link>

              <Link href="/missions" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Missions
              </Link>

              <Link href="/trophies" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Trophies
              </Link>

              <Link href="/challenges" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Challenges
              </Link>

              <Link href="/cheats" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Cheats
              </Link>

              <Link href="/radio" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Radio
              </Link>

              <Link href="/properties" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Properties
              </Link>

              <Link href="/collectibles" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Collectibles
              </Link>

              <Link href="/shooting-ranges" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Shooting ranges
              </Link>

              <Link href="/where-to-find" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Where to find
              </Link>

              <Link href="/faq" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                FAQ
              </Link>

              <Link href="/partners" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Partners
              </Link>

              <Link href="/contact" className="block rounded-md text-sm text-zinc-300 transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-pink-200">
              Stay Updated
            </h3>

            <p className="mb-4 text-sm leading-6 text-zinc-300">
              Get fan-site updates. This is not a Rockstar mailing list.
            </p>

            <SubscribeForm />
          </div>
        </div>

        <nav aria-label="Popular" className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
          {[
            ["/map", "Map"],
            ["/guides", "Guides"],
            ["/checklist", "Checklist"],
            ["/missions", "Missions"],
            ["/collectibles", "Collectibles"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-bold text-white transition hover:border-pink-400/50 active:scale-[0.98]">
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm leading-6 text-zinc-400 lg:flex-row lg:items-center">
          <div>
            © 2026 GTA Companion. Unofficial fan project. Not affiliated with, endorsed, or connected to Rockstar Games or Take-Two Interactive. {IMAGE_CREDIT}.
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/image-credits" className="rounded-md transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
              Image credits
            </Link>

            <Link href="/privacy" className="rounded-md transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
              Privacy Policy
            </Link>

            <Link href="/delete-account" className="rounded-md transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
              Delete account
            </Link>

            <Link href="/cookies" className="rounded-md transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
              Cookie Policy
            </Link>

            <CookieSettingsButton />

            <Link href="/terms" className="rounded-md transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
              Terms of Use
            </Link>

            <Link href="/refunds" className="rounded-md transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
              Refunds
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
