import { createFileRoute } from "@tanstack/react-router";

import { HowItWorksPageSections } from "@/components/landing/Sections";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SITE_TITLE } from "@/lib/brand";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: `How It Works | ${SITE_TITLE}` },
      {
        name: "description",
        content:
          "Detailed overview of the Yugo rider flow, journey planning, live tracking, and operator workflow.",
      },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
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
