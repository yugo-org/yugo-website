import type { ReactNode } from "react";

import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

interface LegalPageProps {
  title: string;
  /** Shown under the title so a reader knows how current the terms are. */
  lastUpdated: string;
  children: ReactNode;
}

/** Shared shell for the policy pages, which are plain prose rather than marketing sections. */
export function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-neutral-500">Last updated {lastUpdated}</p>
        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{heading}</h2>
      {children}
    </section>
  );
}
