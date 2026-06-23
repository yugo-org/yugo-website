import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

import adminDashboard from "@/assets/admin-dashboard.jpg";
import liveTrackingPhone from "@/assets/phone-live-tracking.png";
import phonePlanner from "@/assets/route-planner.png";
import qrNfcPhone from "@/assets/qr-nfc-screen.png";
import valleyMap from "@/assets/valley-map.jpg";
import { RippleButton } from "@/components/ui/ripple-button";
import {
  downloadActions,
  featureItems,
  featureStats,
  footerColumns,
  heroWords,
  howItWorksSteps,
  journeyPoints,
  operatorBullets,
  trustBadges,
} from "@/content/landing";
import ScrollShowcase from "@/components/ScrollShowcase";
import { BrandLogo } from "./BrandLogo";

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

export function PhoneStackShowcase() {
  return (
    <div className="relative h-100 w-full max-w-190 sm:h-125 lg:h-140">
      <div className="absolute inset-x-0 bottom-[10%] h-28 bg-[radial-gradient(ellipse_at_center,rgba(109,74,255,0.14),transparent_72%)]" />

      <div className="absolute inset-x-0 top-[6%] bottom-0">
        <img
          src={qrNfcPhone}
          alt="Yugo tap to ride screen"
          width={480}
          height={960}
          className="absolute left-[12%] top-[20%] hidden w-[35%] rotate-[-18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(31,22,51,0.14)] md:block"
        />

        <img
          src={phonePlanner}
          alt="Yugo live tracking screen"
          width={580}
          height={1130}
          className="absolute left-1/2 top-[1%] z-10 w-[51%] -translate-x-1/2 drop-shadow-[0_28px_42px_rgba(31,22,51,0.18)]"
        />

        <img
          src={liveTrackingPhone}
          alt="Yugo route planner screen"
          width={480}
          height={960}
          className="absolute right-[12%] top-[20%] hidden w-[35%] rotate-[18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(31,22,51,0.14)] md:block"
        />
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-[#ddd5ea] bg-[#f7f4fb] pt-36 pb-24 md:pt-44 md:pb-28"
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
              className="min-w-[220px] bg-primary px-6 py-3 text-base text-white shadow-[0_16px_34px_-20px_rgba(109,74,255,0.72)] hover:-translate-y-0.5 hover:bg-[#5f3df1] hover:shadow-[0_20px_42px_-20px_rgba(109,74,255,0.86)]"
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
          <div
            className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500 opacity-0"
            style={{ animation: "word-fade 0.7s 0.8s ease-out forwards" }}
          >
            <span className="inline-flex items-center gap-2">
              <span className="status-dot bg-accent" />
              Live GPS tracking
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="status-dot bg-primary/70" />
              Offline-ready fares
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="status-dot bg-amber-500" />
              Wallet top-up support
            </span>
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
    <section className="border-b border-[#ddd5ea] bg-[#f7f4fb] pt-32 pb-18 md:pt-40 md:pb-24">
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
    <section className="border-b border-[#ddd5ea] bg-[#efebf7] py-14">
      <div className="container-x grid grid-cols-1 gap-10 px-6 md:grid-cols-3 md:gap-0 md:px-12">
        {featureStats.map((stat, index) => (
          <div
            key={stat.label}
            className={`px-6 ${index > 0 ? "md:border-l md:border-[#d8d0e6]" : ""}`}
          >
            <div className="font-display text-4xl font-bold text-slate-950 md:text-5xl">
              {stat.num}
            </div>
            <div className="mt-3 text-base font-semibold text-slate-900">{stat.label}</div>
            <div className="mt-1 text-sm text-slate-500">{stat.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how" className="section-pad border-b border-[#ddd5ea] bg-[#fcfbfe]">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            Three taps. Clear flow.
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {howItWorksSteps.map((step, index) => (
            <div
              key={step.n}
              data-reveal
              className="reveal rounded-2xl border border-[#ddd5ea] bg-[#f5f2fa] p-8"
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 font-mono text-lg font-semibold text-primary">
                {step.n}
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-slate-600">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="section-pad border-b border-[#ddd5ea] bg-[#f5f2fa]">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <p className="overline">The product</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            Built for the actual transit workflow.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            The product needs to be trustworthy, readable, and operationally useful. The design
            should communicate that directly.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featureItems.map((feature, index) => (
            <div
              key={feature.title}
              data-reveal
              className="reveal rounded-2xl border border-[#ddd5ea] bg-[#fcfbfe] p-7 shadow-sm"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" strokeWidth={1.7} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{feature.title}</h3>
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
    <section className="section-pad border-b border-[#ddd5ea] bg-[#fcfbfe]">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div data-reveal className="reveal order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-3xl border border-[#ddd5ea] bg-[#f5f2fa] shadow-sm">
            <img
              src={valleyMap}
              alt="Stylized map of Kathmandu Valley bus routes"
              width={1400}
              height={1000}
              loading="lazy"
              className="w-full"
            />
            <img
              src={phonePlanner}
              alt="Yugo journey planner showing multi-bus legs"
              width={300}
              height={620}
              loading="lazy"
              className="absolute -bottom-10 right-6 hidden w-40 drop-shadow-xl sm:block md:w-52"
            />
          </div>
        </div>

        <div data-reveal className="reveal order-1 lg:order-2">
          <p className="overline">Smart routing</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            Know the trip before you start moving.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Journey planning is one of the clearest places to build trust. Show the route, the
            transfers, the expected arrival logic, and the total fare before the rider commits.
          </p>
          <ul className="mt-8 space-y-4">
            {journeyPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <span className="text-slate-700">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function OperatorsSection() {
  return (
    <section id="operators" className="section-pad border-b border-[#ddd5ea] bg-[#f5f2fa]">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div data-reveal className="reveal">
          <p className="overline">For operators</p>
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
          <div className="overflow-hidden rounded-3xl border border-[#ddd5ea] bg-[#fcfbfe] shadow-sm">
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
    <section ref={ref} className="section-pad border-b border-[#ddd5ea] bg-[#fcfbfe]">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <p className="overline">Engineering</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            Reliability before theater.
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {trustBadges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-[#ddd5ea] bg-[#f5f2fa] px-4 py-2 text-xs font-medium text-slate-700"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          <div data-reveal className="reveal rounded-3xl border border-[#ddd5ea] bg-[#f5f2fa] p-10">
            <div className="font-display text-5xl font-bold text-slate-950">
              {"<="} <span className="font-mono">{latency}</span>
              <span className="ml-1 text-2xl align-top">ms</span>
            </div>
            <div className="mt-4 text-slate-600">NFC tap end-to-end latency (p95)</div>
          </div>
          <div data-reveal className="reveal rounded-3xl border border-accent/20 bg-accent/[0.08] p-10">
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
    <footer id="download" className="bg-[#efebf7] px-6 pt-18 pb-10 text-slate-600 md:px-12">
      <div className="container-x border-b border-[#ddd5ea] pb-16 text-center">
        <h2 className="font-display text-4xl font-bold text-slate-950 md:text-6xl">
          Your city. Your ride.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Available for Android. Built for Kathmandu Valley&apos;s pilot transit workflow with a
          cleaner rider and operator experience.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {downloadActions.map((action) => (
            action.variant === "primary" ? (
              <RippleButton
                key={action.label}
                rippleColor="rgba(255,255,255,0.35)"
                className="min-w-[280px] bg-primary px-7 py-4 text-base text-white shadow-[0_18px_38px_-22px_rgba(109,74,255,0.74)] hover:-translate-y-0.5 hover:bg-[#5f3df1] hover:shadow-[0_22px_44px_-20px_rgba(109,74,255,0.88)]"
                onClick={() => {
                  window.location.href = action.href;
                }}
              >
                <action.icon className="h-4 w-4" />
                {action.label}
              </RippleButton>
            ) : (
              <a
                key={action.label}
                href={action.href}
                className="btn-secondary"
              >
                <action.icon className="h-4 w-4" />
                {action.label}
              </a>
            )
          ))}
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
      <ScrollShowcase />
      <HowItWorksSection />
      <FeaturesSection />
      <JourneySpotlightSection />
      <OperatorsSection />
      <TrustSection />
      <SiteFooter />
    </main>
  );
}
