import PageTitle from "@/components/PageTitle";
import { pageMetadata } from "@/lib/launch";
import {
  Badge,
  Card,
  Container,
  Section,
} from "@/components/ui";

export const metadata = pageMetadata(
  "Terms of use",
  "Terms for using GTA Companion, including the Android app GTA Companion (Unofficial). Unofficial fan site, not affiliated with Rockstar Games or Take-Two."
);

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-white">
      <Section>
        <Container>
          <Badge>Legal</Badge>

          <PageTitle
            title="Terms of Service"
            description="The terms and conditions governing the use of GTA Companion."
          />

          <Card className="mt-16 rounded-[40px] border-zinc-800 bg-zinc-900 p-6 sm:p-12">
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl font-black">
                  Acceptance of Terms
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  By using GTA Companion you agree to these terms and to all laws that apply to you. If you do not agree, do not use the site or the Android app. These terms apply to the website, the map, the community, and any related tools we publish, including GTA Companion Pro. They also cover the Android app GTA Companion (Unofficial), package com.gtacompanion.unofficial, which shows this website in a WebView with native tabs.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  Unofficial fan site
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  GTA Companion is an independent fan project. It is not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two Interactive. The Android app GTA Companion (Unofficial) is the same unofficial fan project. Grand Theft Auto, Grand Theft Auto VI, GTA, GTA 6, and related names and artwork are trademarks of their owners. We use those names only to describe the game we are writing about.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  Content
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  The site offers unofficial guides, maps, checklists, and community features based on our own playthrough and on information we can confirm. We work to keep pages accurate, but the game can change and we can make mistakes. Use the site as a helper, not as a guarantee. If something on a page does not match what you see in the game, email us and we will check it.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  Your use of the site
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  You may browse the public pages for your own, personal use. You may not scrape the site in a way that harms it, attempt to break into accounts or systems, post malware, or use the community to spam, harass, or advertise unrelated sites. You may not copy our guides or map data to run a competing site. You remain responsible for how you use the information here and for how you play the game.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  Accounts
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  If you create an account, you are responsible for keeping it secure and for activity under that account. We may close or limit an account that breaks these terms or that is used to abuse the community or the map. You can ask for the account to be deleted. The steps, what is deleted, and what may be kept are on the{" "}
                  <a href="/delete-account" className="text-pink-400 hover:text-pink-300">
                    Delete account
                  </a>{" "}
                  page.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  GTA Companion Pro and payments
                </h2>
                <div className="mt-4 space-y-4 text-lg leading-8 text-zinc-400">
                  <p>
                    GTA Companion Pro is an optional one-time purchase of tools on this unofficial fan site: no ads, cloud sync of marks across devices, progress percentages, and a what&apos;s-left-near-me map filter. Guides, pins, and checklists stay available to everyone. Marking items done on this device has no cap. Pro is not a subscription and it is not a Rockstar Games or Take-Two product.
                  </p>
                  <p>
                    The price is shown on the Pro page before you pay: €4.99, $4.99, or £4.49, depending on the currency you select. Seller details are available on request at{" "}
                    <a href="mailto:contact@gta-companion.com" className="text-pink-400 hover:text-pink-300">
                      contact@gta-companion.com
                    </a>
                    .
                  </p>
                  <p>
                    You sign in, confirm that you want immediate delivery, and pay once through Stripe Checkout. Stripe processes the payment and emails the receipt. We do not receive or store your card number. Pro unlocks on the signed-in account when Stripe confirms the payment.
                  </p>
                  <p>
                    Pro is digital content delivered immediately after payment. Before paying, you must tick the box requesting that delivery and acknowledging that you lose the 14-day right of withdrawal once delivery starts. The withdrawal terms are on the{" "}
                    <a href="/refunds" className="text-pink-400 hover:text-pink-300">
                      Refunds
                    </a>{" "}
                    page.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  Disclaimer
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  GTA Companion is provided as is. We do not warrant that the site will always be available, error-free, or complete. To the extent the law allows, we are not liable for losses that come from using or relying on the site, including missed progress in the game or a payment dispute that Stripe or your bank must handle. Some places do not allow certain limitations; in those places, our liability is limited to what the law permits.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  Changes
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  We may update these terms from time to time. The updated terms will be posted on this page. If you keep using the site after a change, you are agreeing to the new terms. Questions about these terms can be sent to{" "}
                  <a href="mailto:contact@gta-companion.com" className="text-pink-400 hover:text-pink-300">
                    contact@gta-companion.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </main>
  );
}
