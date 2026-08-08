import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/landing/LegalPage";
import { SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/brand";

const PAGE_TITLE = `Privacy Policy | ${SITE_TITLE}`;
const PAGE_DESCRIPTION = `How ${SITE_NAME} collects, uses, and protects rider and operator data.`;
const SUPPORT_EMAIL = "support@yugoo.online";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="8 August 2026">
      <p>
        {SITE_NAME} is a public bus fare and journey platform for Kathmandu. This policy explains
        what we collect, why we collect it, and what you can ask us to do with it.
      </p>

      <LegalSection heading="What we collect">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Account details</strong> — your name, phone number, and optionally your email,
            so we can identify your wallet and your trips.
          </li>
          <li>
            <strong>Travel records</strong> — the stops you board and alight at, the route, the
            time, and the fare charged. This is what a fare receipt is made of.
          </li>
          <li>
            <strong>Location</strong> — your device location at the moment of a tap, used only to
            work out which stop you are at. We do not track your location in the background.
          </li>
          <li>
            <strong>Payments</strong> — wallet top-ups and fare deductions. Card and bank details
            are handled by our payment provider and never stored by us.
          </li>
          <li>
            <strong>Verification documents</strong> — only if you apply for a student, senior, or
            disability concession.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="How we use it">
        <p>
          To charge the correct fare, show your trip history, show live buses, plan journeys, keep
          concessions honest, and prevent fraud. We do not sell your data, and we do not use it for
          advertising.
        </p>
      </LegalSection>

      <LegalSection heading="Who we share it with">
        <p>
          Bus operators see the trips taken on their own vehicles so they can be paid for them. Our
          payment provider receives what it needs to process a top-up. We disclose data to
          authorities only where the law requires it.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p>
          Trip and payment records are kept while your account is open and afterwards only as long
          as financial record-keeping requires. Live bus positions are operational data and are not
          linked to individual riders.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <p>
          You can view your trips and transactions in the app, ask for a copy of your data, ask us
          to correct it, or ask us to delete your account. Location permission can be withdrawn in
          your device settings at any time — taps will then fall back to the route's stops rather
          than your nearest one.
        </p>
      </LegalSection>

      <LegalSection heading="Security">
        <p>
          Traffic is encrypted in transit. Passwords are stored hashed, never in plain text. Fare
          credentials are short-lived and signed so they cannot be forged or reused.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions or requests: <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
