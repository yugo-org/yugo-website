import { createFileRoute } from "@tanstack/react-router";

import { LandingPageSections } from "@/components/landing/Sections";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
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
