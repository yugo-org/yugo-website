import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import adminDashboard from "@/assets/admin-dashboard.jpg";
import liveTrackingPhone from "@/assets/phone-live-tracking.png";
import phoneScreen from "@/assets/phone-screen.png";
import phoneScreenAndroid from "@/assets/phone-screen-android.png";
import phonePlanner from "@/assets/route-planner.png";
import qrNfcPhone from "@/assets/qr-nfc-screen.png";
import { RippleButton } from "@/components/ui/ripple-button";
import {
  downloadActions,
  featureItems,
  footerColumns,
  heroWords,
  journeyPoints,
  operatorBullets,
} from "@/content/landing";
import { BrandLogo } from "./BrandLogo";
import { RouteGeoJsonMap } from "./RouteGeoJsonMap";
import { TransitMapStory } from "./TransitMapStory";

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => io.observe(element));
    return () => io.disconnect();
  }, []);
}

function useCountUp(target: number, trigger: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, target, trigger]);

  return value;
}

export function PhoneStackShowcase({ variant = "trio" }: { variant?: "trio" | "quad" }) {
  return (
    <div
      className={`relative w-full ${
        variant === "quad" ? "h-108 max-w-210 sm:h-130 lg:h-145" : "h-100 max-w-190 sm:h-125 lg:h-140"
      }`}
    >
      <div className="absolute inset-x-0 bottom-[10%] h-28 bg-[radial-gradient(ellipse_at_center,rgba(91,33,182,0.14),transparent_72%)]" />

      {variant === "quad" ? (
        <div className="absolute inset-x-0 top-[3%] bottom-0 flex items-start justify-center gap-0">
          <img
            src={liveTrackingPhone}
            alt="Yugo live tracking screen"
            width={480}
            height={960}
            className="z-10 mt-4 w-[40%] max-w-88 translate-x-5 rotate-[-7deg] opacity-95 drop-shadow-[0_28px_48px_rgba(15,15,15,0.15)]"
          />

          <img
            src={phoneScreen}
            alt="Yugo home screen"
            width={540}
            height={1100}
            className="z-20 w-[43%] max-w-92 -translate-x-5 rotate-[2deg] drop-shadow-[0_34px_58px_rgba(15,15,15,0.19)]"
          />
        </div>
      ) : (
        <div className="absolute inset-x-0 top-[6%] bottom-0">
        <img
          src={qrNfcPhone}
          alt="Yugo tap to ride screen"
          width={480}
          height={960}
          className="absolute left-[12%] top-[20%] hidden w-[35%] rotate-[-18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)] md:block"
        />

        <img
          src={phonePlanner}
          alt="Yugo live tracking screen"
          width={580}
          height={1130}
          className="absolute left-1/2 top-[1%] z-10 w-[51%] -translate-x-1/2 drop-shadow-[0_28px_42px_rgba(15,15,15,0.16)]"
        />

        <img
          src={liveTrackingPhone}
          alt="Yugo route planner screen"
          width={480}
          height={960}
          className="absolute right-[12%] top-[20%] hidden w-[35%] rotate-[18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)] md:block"
        />
        </div>
      )}
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-border bg-background pt-36 pb-24 md:pt-44 md:pb-28"
    >
      <div className="container-x grid items-bottom gap-14 px-6 md:px-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h1 className="word-stagger font-display text-5xl font-bold text-slate-950 sm:text-6xl lg:text-7xl">
            {heroWords.map((word, index) => (
              <span
                key={word}
                className="mr-3 block last:mr-0"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                {word}
              </span>
            ))}
          </h1>
          <p
            className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 opacity-0"
            style={{ animation: "word-fade 0.7s 0.5s ease-out forwards" }}
          >
            Yugo replaces cash fares with a phone-based tap system that stays dependable in real
            transport conditions, from offline operation to live route planning.
          </p>
          <div
            className="mt-10 flex flex-wrap gap-4 opacity-0"
            style={{ animation: "word-fade 0.7s 0.65s ease-out forwards" }}
          >
            <RippleButton
              rippleColor="rgba(255,255,255,0.35)"
              className="min-w-55 bg-primary px-6 py-3 text-base text-white shadow-[0_16px_34px_-20px_rgba(91,33,182,0.72)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_20px_42px_-20px_rgba(91,33,182,0.86)]"
              onClick={() => {
                window.location.hash = "download";
              }}
            >
              Download App
            </RippleButton>

            <a href="/how-it-works" className="btn-secondary">
              See How It Works
            </a>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <PhoneStackShowcase />
        </div>
      </div>
    </section>
  );
}

export function HowItWorksPageHero() {
  return (
    <section className="border-b border-border bg-background pt-32 pb-18 md:pt-40 md:pb-24">
      <div className="container-x px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mt-4 font-display text-4xl font-bold text-slate-950 md:text-6xl">
            The rider flow, operator view, and core product details in one place.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            This page gathers the detailed product story so the landing page can stay focused while
            the actual system flow remains fully explained.
          </p>
        </div>
        <div className="mt-12 flex justify-center">
          <PhoneStackShowcase />
        </div>
      </div>
    </section>
  );
}

export function ProblemStripSection() {
  return (
    <section className="border-b border-border bg-[#f4f0ea] py-16">
      <div className="container-x grid gap-8 px-6 md:px-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div data-reveal className="reveal">
          <p className="overline">Why it matters</p>
          <div className="mt-4 flex items-end gap-4">
            <div className="font-display text-6xl font-bold text-slate-950 md:text-7xl">1</div>
            <div>
              <div className="text-2xl font-semibold text-slate-950 md:text-3xl">
                one fare flow across the trip
              </div>
              <div className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-500">
                rider, conductor, operator
              </div>
            </div>
          </div>
        </div>
        <p data-reveal className="reveal max-w-2xl text-lg leading-8 text-slate-600">
          Remove the clutter. The product should read like a transport system, not a dashboard
          demo: clear boarding, predictable routing, and a single place where the trip makes
          sense.
        </p>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how" className="section-pad border-b border-border bg-surface">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <p className="overline">How it works</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            You board. We charge. You leave.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            The sequence should feel obvious at a glance. Use one visual center and let the story
            do the work instead of numbering each step like a spec sheet.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="space-y-10">
            <article data-reveal className="reveal max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Boarding
              </p>
              <h3 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">You board.</h3>
              <p className="mt-4 text-[15px] leading-7 text-slate-600">
                The tap happens on the conductor device. No extra screens, no guessing, no long
                checkout flow at the door.
              </p>
            </article>

            <article data-reveal className="reveal max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Fare
              </p>
              <h3 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">We charge.</h3>
              <p className="mt-4 text-[15px] leading-7 text-slate-600">
                The fare is signed, calculated, and settled from the trip context instead of from
                a static ticket assumption.
              </p>
            </article>
          </div>

          <div className="order-first flex justify-center lg:order-0">
            <div data-reveal className="reveal">
              <PhoneStackShowcase />
            </div>
          </div>

          <div className="space-y-10 lg:text-right">
            <article data-reveal className="reveal ml-auto max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Exit
              </p>
              <h3 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">You leave.</h3>
              <p className="mt-4 text-[15px] leading-7 text-slate-600">
                The receipt stays in the app. The trip closes cleanly and the next ride starts
                without repeating the same friction.
              </p>
            </article>

            <div
              data-reveal
              className="reveal ml-auto max-w-md rounded-3xl border border-border bg-[#f4f0ea] p-6 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Story arc
              </p>
              <p className="mt-3 text-lg leading-8 text-slate-700">
                One center piece, three moments, and no numbered boxes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="section-pad border-b border-border bg-[#f4f0ea]">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            Built for the actual transit workflow.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            The product needs to be trustworthy, readable, and operationally useful. The design
            should communicate that directly.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {featureItems.map((feature, index) => (
            <div
              key={feature.title}
              data-reveal
              className="reveal rounded-2xl border border-border bg-surface p-8 shadow-sm"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" strokeWidth={1.7} />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-950">{feature.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-600">{feature.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JourneySpotlightSection() {
  return (
    <section className="section-pad border-b border-border bg-background">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            Make the journey planner the part people remember.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            This is the clearest trust signal on the page. Put the route model in front of the
            rider and let the app explain the trip before they commit.
          </p>
        </div>

        <div data-reveal className="reveal mt-14">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <ul className="space-y-4 pt-2">
              {journeyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 text-accent">✓</span>
                  <span className="text-slate-700">{point}</span>
                </li>
              ))}
            </ul>
            <RouteGeoJsonMap />
          </div>
        </div>
      </div>
    </section>
  );
}

export function OperatorsSection() {
  return (
    <section id="operators" className="section-pad border-b border-border bg-[#f4f0ea]">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div data-reveal className="reveal">
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            A quieter, clearer operational dashboard.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Operators need visibility, not visual noise. The system should surface route activity,
            fleet status, fare control, and audit information with minimal friction.
          </p>
          <ul className="mt-8 space-y-3">
            {operatorBullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-slate-700">
                <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                {bullet}
              </li>
            ))}
          </ul>
          <a href="#download" className="btn-secondary mt-10">
            Request a Demo <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div data-reveal className="reveal">
          <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
            <img
              src={adminDashboard}
              alt="Yugo admin dashboard with live fleet map and revenue charts"
              width={1600}
              height={900}
              loading="lazy"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setTrigger(true)),
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const latency = useCountUp(800, trigger);
  const sync = useCountUp(99, trigger);

  return (
    <section ref={ref} className="section-pad border-b border-border bg-surface">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            Reliability before theater.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            Signed fare flows, offline verification, and a narrow operational surface. That is the
            whole story here.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          <div data-reveal className="reveal rounded-3xl border border-border bg-[#f4f0ea] p-10">
            <div className="font-display text-5xl font-bold text-slate-950">
              {"<="} <span className="font-mono">{latency}</span>
              <span className="ml-1 text-2xl align-top">ms</span>
            </div>
            <div className="mt-4 text-slate-600">NFC tap end-to-end latency (p95)</div>
          </div>
          <div data-reveal className="reveal rounded-3xl border border-accent/20 bg-accent/12 p-10">
            <div className="font-display text-5xl font-bold text-slate-950">
              {">="} <span className="font-mono">{sync}</span>
              <span className="ml-1 text-2xl align-top">%</span>
            </div>
            <div className="mt-4 text-slate-700">Offline sync success rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer id="download" className="bg-[#f2ede6] px-6 pt-18 pb-10 text-slate-600 md:px-12">
      <div className="container-x border-b border-border pb-16">
        <div className="grid items-center gap-10 text-center lg:grid-cols-[1fr_auto] lg:text-left">
          <div>
            <h2 className="font-display text-4xl font-bold text-slate-950 md:text-6xl">
              Your city. Your ride.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 lg:mx-0">
              Available for Android. Built for Kathmandu Valley&apos;s pilot transit workflow with a
              cleaner rider and operator experience.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
              {downloadActions.map((action) =>
                action.variant === "primary" ? (
                  <RippleButton
                    key={action.label}
                    rippleColor="rgba(255,255,255,0.35)"
                    className="min-w-70 bg-primary px-7 py-4 text-base text-white shadow-[0_18px_38px_-22px_rgba(91,33,182,0.74)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_22px_44px_-20px_rgba(91,33,182,0.88)]"
                    onClick={() => {
                      window.location.href = action.href;
                    }}
                  >
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </RippleButton>
                ) : (
                  <a key={action.label} href={action.href} className="btn-secondary">
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </a>
                ),
              )}
            </div>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div className="relative h-95 w-105 xl:h-112 xl:w-125">
              <img
                src={phoneScreenAndroid}
                alt="Yugo Android home screen"
                width={540}
                height={1100}
                loading="lazy"
                className="absolute bottom-2 left-[18%] w-[42%] rotate-[-13deg] opacity-72 drop-shadow-[0_22px_44px_rgba(15,15,15,0.14)]"
              />
              <img
                src={phoneScreen}
                alt="Yugo iOS home screen"
                width={540}
                height={1100}
                loading="lazy"
                className="absolute bottom-0 right-[12%] z-10 w-[55%] rotate-[4deg] drop-shadow-[0_30px_64px_rgba(15,15,15,0.2)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-x mt-12 grid gap-10 md:grid-cols-4">
        <div>
          <BrandLogo className="h-9 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
            Smart fare collection and journey planning for Kathmandu Valley public transport.
          </p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.heading}>
            <div className="mb-4 text-sm font-semibold text-slate-900">{column.heading}</div>
            <ul className="space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link} className="text-slate-500">
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x mt-14 flex flex-col justify-between gap-3 border-t border-[#ddd5ea] pt-8 text-xs text-slate-500 sm:flex-row">
        <p>© 2025 Yugo · Kathmandu, Nepal</p>
        <p className="font-mono">yugoo.online</p>
      </div>
    </footer>
  );
}

export function LandingPageSections() {
  useReveal();

  return (
    <main className="bg-background">
      <style>{`
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      `}</style>
      <HeroSection />
      <ProblemStripSection />
      <SiteFooter />
    </main>
  );
}

export function HowItWorksPageSections() {
  useReveal();

  return (
    <main className="bg-background">
      <style>{`
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      `}</style>
      <HowItWorksPageHero />
      <JourneySpotlightSection />
      <TransitMapStory />
      <HowItWorksSection />
      <FeaturesSection />
      <OperatorsSection />
      <TrustSection />
      <SiteFooter />
    </main>
  );
}
