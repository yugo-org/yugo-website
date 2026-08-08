import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/landing/LegalPage";
import { SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/brand";

const PAGE_TITLE = `Terms of Service | ${SITE_TITLE}`;
const PAGE_DESCRIPTION = `The terms you agree to when using ${SITE_NAME} to pay for and plan bus travel.`;
const SUPPORT_EMAIL = "support@yugoo.online";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/terms` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/terms` }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="8 August 2026">
      <p>
        These terms apply when you use {SITE_NAME} to pay for bus travel in Kathmandu. Using the app
        means you accept them.
      </p>

      <LegalSection heading="Your account">
        <p>
          You need a valid phone number to register, and you are responsible for what happens under
          your account. Do not share your fare code with anyone else — it is what pays your fare.
        </p>
      </LegalSection>

      <LegalSection heading="Wallet and fares">
        <ul className="list-disc space-y-2 pl-5">
          <li>Money you add to your wallet can be spent on fares. It is not a bank deposit and earns no interest.</li>
          <li>The fare is worked out from where you boarded and where you got off, and your concession if you have one.</li>
          <li>
            If you board and never tap out, we close the trip after a set time and charge the fare
            to the end of the route. Tap out to avoid this.
          </li>
          <li>A daily cap applies, and one transfer within the transfer window is free.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Travel tickets">
        <p>
          A ticket locks part of your wallet balance so you can ride without an internet connection.
          Fares are taken from the ticket until it runs out. Whatever is left returns to your wallet
          when the ticket expires or you cancel it.
        </p>
      </LegalSection>

      <LegalSection heading="Concessions">
        <p>
          Student, senior, and disability fares require verification. Claiming a concession you are
          not entitled to may mean we recover the difference and suspend the account.
        </p>
      </LegalSection>

      <LegalSection heading="Refunds">
        <p>
          If you are charged in error, contact us and we will investigate and refund where the
          charge was wrong. Unused wallet balance can be refunded on request when you close your
          account.
        </p>
      </LegalSection>

      <LegalSection heading="Service availability">
        <p>
          Bus positions, arrival estimates, and journey suggestions are estimates and depend on
          equipment and network conditions. We work to keep the service running but cannot promise
          it is uninterrupted or error-free.
        </p>
      </LegalSection>

      <LegalSection heading="Acceptable use">
        <p>
          Do not attempt to forge fare credentials, interfere with the service, or use another
          person's account. We may suspend accounts used this way.
        </p>
      </LegalSection>

      <LegalSection heading="Changes and contact">
        <p>
          We may update these terms; material changes will be announced in the app. Questions:{" "}
          <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
