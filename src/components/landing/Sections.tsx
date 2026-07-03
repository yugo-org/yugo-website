import { lazy, Suspense, useEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import liveTrackingPhone from "@/assets/phone-live-tracking.webp";
import phoneScreen from "@/assets/phone-screen.webp";
import phoneScreenAndroid from "@/assets/phone-screen-android.webp";
import phonePlanner from "@/assets/route-planner.webp";
import qrNfcPhone from "@/assets/qr-nfc-screen.webp";
import { RippleButton } from "@/components/ui/ripple-button";
import { SiteFooter } from "./SiteFooter";
import {
  DASHBOARD_URL,
  downloadActions,
  faqItems,
  featureItems,
  heroWords,
  journeyPoints,
  operatorBullets,
} from "@/content/landing";
import { HowItWorksHero } from "./HowItWorksHero";
import { TransitMapStory } from "./TransitMapStory";

gsap.registerPlugin(ScrollTrigger);

// Leaflet is heavy; keep it out of the critical path. The map chunk loads
// only when the section approaches the viewport, with a skeleton until then.
const RouteGeoJsonMap = lazy(() =>
  import("./RouteGeoJsonMap").then((m) => ({ default: m.RouteGeoJsonMap })),
);

function MapSkeleton() {
  return (
    <div className="h-full min-h-110 animate-pulse rounded-4xl border border-border bg-[#f4f0ea] sm:min-h-140 lg:min-h-160" />
  );
}

function LazyRouteMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full">
      {inView ? (
        <Suspense fallback={<MapSkeleton />}>
          <RouteGeoJsonMap />
        </Suspense>
      ) : (
        <MapSkeleton />
      )}
    </div>
  );
}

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
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Depth on scroll: the center (foreground) phone drifts a little faster
    // than the sides. No pinning, no hijacking.
    const sides = root.querySelectorAll<HTMLElement>('[data-parallax="side"]');
    const center = root.querySelectorAll<HTMLElement>('[data-parallax="center"]');
    if (!sides.length && !center.length) return;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: "top 85%",
        end: "bottom top",
        scrub: 1,
      },
    });
    tl.to(sides, { y: -16 }, 0).to(center, { y: -44 }, 0);

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative w-full ${
        variant === "quad"
          ? "h-108 max-w-210 sm:h-130 lg:h-145"
          : "h-100 max-w-190 sm:h-125 lg:h-140"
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
            className="z-20 w-[43%] max-w-92 -translate-x-5 rotate-2 drop-shadow-[0_34px_58px_rgba(15,15,15,0.19)]"
          />
        </div>
      ) : (
        <div className="absolute inset-x-0 top-[6%] bottom-0">
          <div className="absolute left-[2%] top-[27%] w-[38%] rotate-[-16deg] opacity-92 sm:left-[7%] sm:w-[36%] md:left-[12%] md:top-[20%] md:w-[35%] md:rotate-[-18deg] md:opacity-95">
            <img
              src={qrNfcPhone}
              alt="Yugo tap to ride screen"
              width={480}
              height={960}
              data-parallax="side"
              className="w-full drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
            />
          </div>

          <div className="absolute left-1/2 top-[6%] z-10 w-[58%] -translate-x-1/2 sm:top-[3%] sm:w-[54%] md:top-[1%] md:w-[51%]">
            <img
              src={phonePlanner}
              alt="Yugo route planner screen"
              width={580}
              height={1130}
              data-parallax="center"
              className="w-full drop-shadow-[0_24px_38px_rgba(15,15,15,0.15)] md:drop-shadow-[0_28px_42px_rgba(15,15,15,0.16)]"
            />
          </div>

          <div className="absolute top-[27%] right-[2%] w-[38%] rotate-16 opacity-92 sm:right-[7%] sm:w-[36%] md:top-[20%] md:right-[12%] md:w-[35%] md:rotate-18 md:opacity-95">
            <img
              src={liveTrackingPhone}
              alt="Yugo live tracking screen"
              width={480}
              height={960}
              data-parallax="side"
              className="w-full drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
            />
          </div>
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
          <h1
            className="font-display text-5xl font-bold text-slate-950 opacity-0 sm:text-6xl lg:text-7xl"
            style={{ animation: "word-fade 0.6s 0.05s ease-out forwards" }}
          >
            {heroWords.map((word) => (
              <span key={word} className="mr-3 block last:mr-0">
                {word}
              </span>
            ))}
          </h1>
          <p
            className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 opacity-0"
            style={{ animation: "word-fade 0.6s 0.18s ease-out forwards" }}
          >
            Yugo replaces cash fares with a phone-based tap system that stays dependable in real
            transport conditions, from offline operation to live route planning.
          </p>
          <div
            className="mt-10 flex flex-wrap gap-4 opacity-0"
            style={{ animation: "word-fade 0.6s 0.3s ease-out forwards" }}
          >
            <RippleButton
              rippleColor="rgba(255,255,255,0.35)"
              className="min-w-55 bg-primary px-6 py-3 text-base text-white shadow-[0_16px_34px_-20px_rgba(91,33,182,0.72)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_20px_42px_-20px_rgba(91,33,182,0.86)]"
              onClick={() => {
                window.location.href = downloadActions[0].href;
              }}
            >
              Get Started
            </RippleButton>

            <a href="/how-it-works" className="btn-secondary">
              See How It Works
            </a>
          </div>
        </div>

        <div
          className="relative flex justify-center opacity-0 lg:justify-end"
          style={{ animation: "word-fade 0.7s 0.25s ease-out forwards" }}
        >
          <PhoneStackShowcase />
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
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div data-reveal className="reveal max-w-3xl">
            <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
              Plan the whole trip before you board.
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Pick where you are and where you're going. The planner searches real bus routes across
              the valley and shows fare and arrival time up front.
            </p>
            <ul className="mt-12 space-y-4">
              {journeyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 text-accent">✓</span>
                  <span className="text-slate-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="reveal lg:w-full lg:max-w-215 lg:justify-self-center">
            <LazyRouteMap />
          </div>
        </div>
      </div>
    </section>
  );
}

export function OperatorsSection() {
  return (
    <section id="operators" className="section-pad border-b border-border bg-background">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div data-reveal className="reveal max-w-xl">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              For bus companies
            </p>
            <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
              Run the fleet from one dashboard.
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              Everything operational lives at the operator dashboard — no spreadsheets, no phone
              calls to find a bus.
            </p>
            <a
              href={DASHBOARD_URL}
              className="btn-primary mt-8 inline-flex w-fit items-center gap-2"
            >
              Open Dashboard
            </a>
          </div>

          <ul data-reveal className="reveal space-y-4">
            {operatorBullets.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-2 text-accent">✓</span>
                <span className="text-slate-700">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section-pad border-b border-border bg-[#f4f0ea]">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">Common questions.</h2>
        </div>

        <dl className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {faqItems.map((item) => (
            <div key={item.question} data-reveal className="reveal">
              <dt className="text-lg font-semibold text-slate-950">{item.question}</dt>
              <dd className="mt-2 leading-7 text-slate-600">{item.answer}</dd>
            </div>
          ))}
        </dl>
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
          <div data-reveal className="reveal rounded-3xl border border-none bg-[#f4f0ea] p-10">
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

export function LandingPageSections() {
  useReveal();

  return (
    <main className="bg-background">
      <style>{`
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      `}</style>
      <HeroSection />
      <JourneySpotlightSection />
      <FeaturesSection />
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
      <HowItWorksHero />
      <TransitMapStory />
      <OperatorsSection />
      <FaqSection />
      <TrustSection />
      <SiteFooter />
    </main>
  );
}
