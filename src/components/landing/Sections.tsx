import { useEffect, useRef, useState } from "react";

import liveTrackingPhone from "@/assets/phone-live-tracking.png";
import phoneScreen from "@/assets/phone-screen.png";
import phoneScreenAndroid from "@/assets/phone-screen-android.png";
import phonePlanner from "@/assets/route-planner.png";
import qrNfcPhone from "@/assets/qr-nfc-screen.png";
import { RippleButton } from "@/components/ui/ripple-button";
import { SiteFooter } from "./SiteFooter";
import { downloadActions, featureItems, heroWords, journeyPoints } from "@/content/landing";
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
          <img
            src={qrNfcPhone}
            alt="Yugo tap to ride screen"
            width={480}
            height={960}
            className="absolute left-[2%] top-[27%] block w-[38%] rotate-[-16deg] opacity-92 drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] sm:left-[7%] sm:w-[36%] md:left-[12%] md:top-[20%] md:w-[35%] md:rotate-[-18deg] md:opacity-95 md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
          />

          <img
            src={phonePlanner}
            alt="Yugo live tracking screen"
            width={580}
            height={1130}
            className="absolute left-1/2 top-[6%] z-10 w-[58%] -translate-x-1/2 drop-shadow-[0_24px_38px_rgba(15,15,15,0.15)] sm:top-[3%] sm:w-[54%] md:top-[1%] md:w-[51%] md:drop-shadow-[0_28px_42px_rgba(15,15,15,0.16)]"
          />

          <img
            src={liveTrackingPhone}
            alt="Yugo route planner screen"
            width={480}
            height={960}
            className="absolute top-[27%] right-[2%] block w-[38%] rotate-16 opacity-92 drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] sm:right-[7%] sm:w-[36%] md:top-[20%] md:right-[12%] md:w-[35%] md:rotate-18 md:opacity-95 md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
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
                window.location.href = downloadActions[0].href;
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
              Make the journey planner the part people remember.
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              This is the clearest trust signal on the page. Put the route model in front of the
              rider and let the app explain the trip before they commit.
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
            <RouteGeoJsonMap />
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
      <FeaturesSection />
      {/* <OperatorsSection /> */}
      <TrustSection />
      <SiteFooter />
    </main>
  );
}
