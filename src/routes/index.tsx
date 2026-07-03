import { createFileRoute } from "@tanstack/react-router";

import { LandingPageSections } from "@/components/landing/Sections";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Landing,
});

function Landing() {
  return (
    <>
      <SiteHeader />
      <LandingPageSections />
    </>
  );
}
