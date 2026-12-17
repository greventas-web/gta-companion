import PageTitle from "@/components/PageTitle";

import {
  Badge,
  Card,
  Container,
  Section,
} from "@/components/ui";
import { pageMetadata } from "@/lib/launch";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "Delete account",
  `How to delete a GTA Companion account on the website or in the Android app GTA Companion (Unofficial). ${SITE.slogan}. Unofficial fan site, not affiliated with Rockstar Games or Take-Two.`
);

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen bg-background text-white">

      <Section>

        <Container>

          <Badge>Legal</Badge>

          <PageTitle
            title="Delete account"
            description="How to delete a GTA Companion account, what we remove, and what may be kept."
          />

          <Card className="mt-16 rounded-[40px] border-zinc-800 bg-zinc-900 p-6 sm:p-12">

            <div className="space-y-10">

              <div>
                <h2 className="text-3xl font-black">
                  This page
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  GTA Companion is an unofficial fan site, not affiliated
                  with Rockstar Games or Take-Two. The same account is used
                  on the website and in the Android app GTA Companion
                  (Unofficial), package com.gtacompanion.unofficial. This
                  page is the public way to ask for that account to be
                  deleted. Questions can be sent to{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-pink-400 hover:text-pink-300"
                  >
                    {SITE.email}
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  How to delete an account
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  You can start from the app, from the website, or by email.
                  The request we act on is an email from the address on the
                  account, so we can tell the request is yours.
                </p>
                <ul className="mt-4 list-disc space-y-3 pl-6 text-lg leading-8 text-zinc-400">
                  <li>
                    In the Android app, open the Account tab, then the
                    profile or settings link, then choose Delete account.
                    That link opens this page.
                  </li>
                  <li>
                    On the website, open your{" "}
                    <a href="/profile" className="text-pink-400 hover:text-pink-300">
                      profile
                    </a>{" "}
                    or{" "}
                    <a href="/settings" className="text-pink-400 hover:text-pink-300">
                      settings
                    </a>
                    , then choose Delete account.
                  </li>
                  <li>
                    Email{" "}
                    <a
                      href={`mailto:${SITE.email}?subject=Delete%20my%20GTA%20Companion%20account`}
                      className="text-pink-400 hover:text-pink-300"
                    >
                      {SITE.email}
                    </a>{" "}
                    from the email address on the account and ask for the
                    account to be deleted. If you cannot open the app or the
                    website, that email alone is enough.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  What is deleted
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  After we confirm the request, we delete:
                </p>
                <ul className="mt-4 list-disc space-y-3 pl-6 text-lg leading-8 text-zinc-400">
                  <li>The Firebase Authentication sign-in for the account.</li>
                  <li>The email address stored for the account.</li>
                  <li>The name on the account.</li>
                  <li>
                    Saved items on the account, including favorites, saved
                    guides, and settings stored for that account.
                  </li>
                </ul>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  Deleting the account does not remove the Android app from
                  your device. You can uninstall GTA Companion (Unofficial)
                  from Android settings separately.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  What may be retained
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  Payment records held by Stripe may be kept where the law
                  requires those records to be kept. We do not receive or
                  store your card number. Stripe describes its handling of
                  payment data in the{" "}
                  <a
                    href="https://stripe.com/privacy"
                    className="text-pink-400 hover:text-pink-300"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Stripe privacy policy
                  </a>
                  . Analytics and advertising data already sent to Google or
                  Vercel stay under their policies, which are linked from the{" "}
                  <a href="/privacy" className="text-pink-400 hover:text-pink-300">
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  What deletion does not do
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  Deleting the account does not delete marks stored only in
                  this browser, and it does not change your game. It also
                  does not cancel a Rockstar or console account. Those are
                  not ours. Last updated December 16, 2026. Write to{" "}
                  <a href={`mailto:${SITE.email}`} className="text-pink-400 hover:text-pink-300">
                    {SITE.email}
                  </a>{" "}
                  from the address on the account if you want the request
                  started by email instead of the button.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  How long it takes
                </h2>
                <p className="mt-4 text-lg leading-8 text-zinc-400">
                  We aim to delete the account data listed above within 30
                  days of a request sent from the email address on the
                  account.
                </p>
              </div>

            </div>

          </Card>

        </Container>

      </Section>

    </main>
  );
}
