import { createFileRoute } from "@tanstack/react-router";

import { HowItWorksPageSections } from "@/components/landing/Sections";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { faqItems } from "@/content/landing";
import { SITE_TITLE, SITE_URL } from "@/lib/brand";

const PAGE_TITLE = `How It Works | ${SITE_TITLE}`;
const PAGE_DESCRIPTION =
  "Detailed overview of the Yugo rider flow, journey planning, live tracking, and operator workflow.";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/how-it-works` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/how-it-works` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }),
      },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <>
      <SiteHeader />
      <HowItWorksPageSections />
    </>
  );
}
