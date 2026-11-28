import {
  Badge,
  Card,
  Container,
  Section,
} from "@/components/ui";

import PageTitle from "@/components/PageTitle";
import { pageMetadata } from "@/lib/launch";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  `Contact GTA Companion at ${SITE.email}. ${SITE.slogan}. Unofficial fan site, not affiliated with Rockstar Games or Take-Two.`
);

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-white">
      <Section>
        <Container>
          <Badge>Contact</Badge>

          <PageTitle
            title="Get In Touch"
            description="Questions, partnership opportunities, bug reports or general feedback? We'd love to hear from you."
          />

          <div className="mt-16 grid gap-6">
            <Card className="rounded-[40px] border-white/10 bg-gradient-to-br from-[#121216] via-[#0B0B0D] to-black p-10 shadow-[0_30px_90px_rgba(0,0,0,.35)]">
              <h2 className="text-3xl font-black">
                Contact Us
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                GTA Companion is an unofficial fan site for Grand Theft Auto VI, written from our own playthrough. It is not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two Interactive. We cannot help with the game itself, a Rockstar or Take-Two account, a console or store refund, or a pre-order. For those, use the company or store you bought the game from.
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                The best way to reach us is email:
              </p>

              <a
                href="mailto:contact@gta-companion.com"
                className="mt-4 inline-block text-2xl font-bold text-pink-400 hover:text-pink-300"
              >
                contact@gta-companion.com
              </a>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                We do not publish a phone number and we do not take support by social media direct message. We read every message and usually reply within a few days. If your note is a correction we can check in the game, we may add the fix to the site and list it on the Updates page.
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                Please tell us which page you mean, and what you saw in the game, if the question is about a guide, a map pin, a price, a safe code, or a location. A screenshot or a short clip helps, but it is not required. Useful things to write in about include:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-6 text-lg leading-8 text-zinc-400">
                <li>A mistake or a missing fact on a guide or a map pin.</li>
                <li>A bug on the site, such as a broken page, a map pin that will not load, or a sign-in problem.</li>
                <li>A question about a guide, a checklist, or how a page is meant to work.</li>
                <li>An account or GTA Companion Pro question, including a receipt or a payment that did not unlock Pro. Do not send card numbers; Stripe already has the payment details.</li>
                <li>Press, partnership, or collaboration ideas. Say who you are and what you have in mind. We cannot promise a reply to every pitch, but we do read them.</li>
                <li>A request to correct or remove something you posted in the community, or a report of spam or abuse there.</li>
              </ul>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                If you are writing about the community, include the post title or a link if you have one. If you are writing about Pro, include the email on the account.
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                We cannot give spoilers on request beyond what is already published on the site, and we cannot share raw footage or unpublished work. We also cannot take legal notices at this address on behalf of Rockstar Games or Take-Two.
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                If you emailed us and have not heard back after a week, you are welcome to send a short follow-up to the same address. Please do not send the same message to several inboxes.
              </p>
            </Card>
          </div>
        </Container>
      </Section>
    </main>
  );
}
