import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  MapPin,
  Route as RouteIcon,
  Wallet,
  WifiOff,
  Users,
  Check,
  Github,
  Download,
} from "lucide-react";
import phoneHero from "@/assets/phone-hero.png";
import phonePlanner from "@/assets/phone-planner.png";
import valleyMap from "@/assets/valley-map.jpg";
import adminDashboard from "@/assets/admin-dashboard.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yugo — Smart Fare. Smarter Journeys." },
      {
        name: "description",
        content:
          "Kathmandu Valley's smart transit platform. Tap in, tap out — phone-based fare, live GPS, multi-bus journey planning.",
      },
      { property: "og:title", content: "Yugo — Smart Fare. Smarter Journeys." },
      {
        property: "og:description",
        content:
          "Phone-based tap fare for Kathmandu Valley buses. Live GPS, offline-first, Khalti wallet.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useCountUp(target: number, trigger: boolean, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, trigger, duration]);
  return val;
}

function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how" },
    { label: "For Operators", href: "#operators" },
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[#1A1A2E]/95 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between px-6 md:px-12 h-18 py-4">
        <a href="#top" className="font-display font-extrabold text-2xl tracking-tight text-primary">
          yugo<span className="text-accent">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/80 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a href="#download" className={scrolled ? "btn-primary" : "btn-ghost"}>
            Download App <ArrowRight className="w-4 h-4" />
          </a>
        </nav>
        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-[#111118] z-50 flex flex-col p-6 md:hidden">
          <div className="flex justify-between items-center">
            <span className="font-display font-extrabold text-2xl text-primary">yugo.</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
          <nav className="flex flex-col gap-6 mt-16 text-2xl font-display font-bold text-white">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#download" onClick={() => setOpen(false)} className="btn-primary w-fit mt-4">
              Download App
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const words = ["Tap In.", "Tap Out.", "Move Smarter."];
  return (
    <section
      id="top"
      className="relative bg-[#1A1A2E] grain-overlay pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden"
    >
      {/* speed lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            x2="100%"
            y1={`${(i + 1) * 7}%`}
            y2={`${(i + 1) * 7 + 2}%`}
            stroke="#E8440A"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="container-x grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-8 items-center relative">
        <div>
          <p className="overline mb-6">Kathmandu Valley's Smart Transit Platform</p>
          <h1 className="text-white font-display font-extrabold text-6xl sm:text-7xl lg:text-8xl word-stagger">
            {words.map((w, i) => (
              <span
                key={i}
                style={{ animationDelay: `${i * 0.12}s` }}
                className="mr-3 last:mr-0 block"
              >
                {w}
              </span>
            ))}
          </h1>
          <p
            className="mt-8 max-w-xl text-white/70 text-lg leading-relaxed opacity-0"
            style={{ animation: "word-fade 0.7s 0.55s ease-out forwards" }}
          >
            Yugo replaces cash fares with a phone-based tap system — cryptographically secure,
            works offline, and tells you exactly which bus to take.
          </p>
          <div
            className="mt-10 flex flex-wrap gap-4 opacity-0"
            style={{ animation: "word-fade 0.7s 0.7s ease-out forwards" }}
          >
            <a href="#download" className="btn-primary">
              <Download className="w-4 h-4" /> Download App
            </a>
            <a href="#how" className="btn-ghost">
              See How It Works
            </a>
          </div>

          <div
            className="mt-12 flex flex-wrap gap-6 text-sm text-white/55 opacity-0"
            style={{ animation: "word-fade 0.7s 0.9s ease-out forwards" }}
          >
            <span className="flex items-center gap-2">
              <span className="relative inline-flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-success animate-pulse-dot" />
                <span className="relative rounded-full w-2 h-2 bg-success" />
              </span>
              Live GPS tracking
            </span>
            <span className="flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-accent" /> Works offline
            </span>
            <span className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-accent" /> Khalti payments
            </span>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div
            className="relative"
            style={{ animation: "float 4s ease-in-out infinite" }}
          >
            <div className="absolute -inset-10 bg-primary/20 blur-3xl rounded-full" />
            <img
              src={phoneHero}
              alt="Yugo passenger app showing wallet balance and Tap to Ride button"
              width={520}
              height={780}
              className="relative w-[280px] sm:w-[360px] lg:w-[440px] drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemStrip() {
  const stats = [
    { num: "20–30%", label: "Revenue Leakage", sub: "in cash systems" },
    { num: "No", label: "Unified Journey Planner", sub: "for multi-bus routes" },
    { num: "Cash Only", label: "= Boarding Delays", sub: "every single stop" },
  ];
  return (
    <section className="bg-[#111118] py-14 border-y border-white/5">
      <div className="container-x px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`px-6 ${i > 0 ? "md:border-l md:border-white/10" : ""}`}
          >
            <div className="font-display font-bold text-primary text-5xl md:text-6xl leading-none">
              {s.num}
            </div>
            <div className="mt-3 text-white font-medium">{s.label}</div>
            <div className="text-white/50 text-sm mt-1">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Tap In",
      body: "Hold your phone to the conductor device. Token signed with ECDSA cryptography.",
    },
    {
      n: "02",
      title: "Fare Calculated",
      body: "Distance-based fare deducted instantly from your Yugo wallet. Works even offline.",
    },
    {
      n: "03",
      title: "Tap Out",
      body: "Arrive, tap out. Trip logged. Receipt waiting in the app.",
    },
  ];
  return (
    <section id="how" className="bg-surface section-pad relative">
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <p className="overline !text-primary">How it works</p>
          <h2 className="mt-4 text-4xl md:text-6xl font-extrabold">
            Three taps. Zero friction.
          </h2>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-12 md:gap-6 relative">
          {/* connector */}
          <svg
            className="hidden md:block absolute top-12 left-[16%] right-[16%] h-2 pointer-events-none"
            viewBox="0 0 100 2"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="1"
              x2="100"
              y2="1"
              stroke="#E8440A"
              strokeWidth="0.4"
              strokeDasharray="2 2"
              style={{ animation: "dash 2s linear infinite" }}
            />
          </svg>
          {steps.map((s, i) => (
            <div
              key={s.n}
              data-reveal
              className="reveal relative bg-background"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-24 h-24 rounded-full bg-ink text-primary font-display font-bold text-2xl flex items-center justify-center relative z-10 shadow-lg">
                {s.n}
              </div>
              <h3 className="mt-7 text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed max-w-xs">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Offline-First Security",
      body: "ECDSA P-256 signed tokens. Conductors verify fares without internet — no dropped connections, no failed rides.",
    },
    {
      icon: MapPin,
      title: "Live Bus Tracking",
      body: "ESP32 GPS trackers stream real-time bus positions via MQTT. See exactly where your bus is, not a guess.",
    },
    {
      icon: RouteIcon,
      title: "Multi-Bus Journey Planner",
      body: "A* routing across the full Valley network. Turn-by-turn multi-bus journeys with 3-tier ETA estimates.",
    },
    {
      icon: Wallet,
      title: "Khalti Wallet Integration",
      body: "Top up once, ride anywhere. Khalti production integration, instant deductions, full transaction history.",
    },
    {
      icon: WifiOff,
      title: "Works When Networks Don't",
      body: "Conductor app queues trips locally (SQLite), syncs the moment connectivity returns. ≥99% sync success.",
    },
    {
      icon: Users,
      title: "Role-Based Fare Discounts",
      body: "Student, senior, and staff fare classes — enforced at token generation, not at the gate.",
    },
  ];
  return (
    <section id="features" className="bg-[#1A1A2E] grain-overlay section-pad relative">
      <div className="container-x relative">
        <div data-reveal className="reveal max-w-3xl">
          <p className="overline">The product</p>
          <h2 className="mt-4 text-white text-4xl md:text-6xl font-extrabold">
            Built for Kathmandu's reality.
          </h2>
          <p className="mt-6 text-white/60 text-lg max-w-2xl">
            Not a foreign product fitted to Nepal — designed from the ground up for Valley roads,
            Valley networks, Valley riders.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((f, i) => (
            <div
              key={f.title}
              data-reveal
              className="reveal group relative p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-primary/60 transition-all duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[0_0_40px_-10px_rgba(232,68,10,0.5)]" />
              <f.icon className="w-7 h-7 text-primary" strokeWidth={1.6} />
              <h3 className="mt-5 text-white text-xl font-bold">{f.title}</h3>
              <p className="mt-3 text-white/60 text-[15px] leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneySpotlight() {
  const points = [
    "A*-based graph search across 5,000+ route nodes",
    "Confidence indicator: LIVE / HISTORICAL / STATIC",
    "Fare aggregated across all legs shown upfront",
    "Walking transfer legs between stops included",
  ];
  return (
    <section className="bg-surface section-pad">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <div data-reveal className="reveal order-2 lg:order-1 relative">
          <div className="absolute -inset-6 bg-accent/20 blur-3xl rounded-full" />
          <img
            src={valleyMap}
            alt="Stylized map of Kathmandu Valley bus routes"
            width={1400}
            height={1000}
            loading="lazy"
            className="relative rounded-2xl shadow-2xl border border-border"
          />
          <img
            src={phonePlanner}
            alt="Yugo journey planner showing multi-bus legs"
            width={300}
            height={620}
            loading="lazy"
            className="absolute -bottom-10 -right-6 w-40 md:w-56 drop-shadow-2xl hidden sm:block"
          />
        </div>
        <div data-reveal className="reveal order-1 lg:order-2">
          <p className="overline !text-primary">Smart routing</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
            Know your buses before you leave.
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            Yugo's journey planner maps every route in the Valley, calculates the best multi-bus
            path, and gives you a confidence-tiered ETA: live data, historical patterns, or static
            baseline.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-1 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Operators() {
  const bullets = [
    "Real-time fleet GPS positions",
    "Route and stop management",
    "Fare rate configuration",
    "Trip audit logs and revenue reports",
    "Field trial evaluation metrics",
  ];
  return (
    <section id="operators" className="bg-[#111118] section-pad">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <div data-reveal className="reveal">
          <p className="overline">For operators</p>
          <h2 className="mt-4 text-white text-4xl md:text-5xl font-extrabold">
            Full visibility for transit operators.
          </h2>
          <p className="mt-6 text-white/60 text-lg leading-relaxed">
            Admin Dashboard gives operators the tools to run a modern fleet — from live positions
            to revenue audits.
          </p>
          <ul className="mt-8 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-white/85">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                {b}
              </li>
            ))}
          </ul>
          <a href="#download" className="btn-outline-dark mt-10">
            Request a Demo <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div data-reveal className="reveal relative">
          <div className="absolute -inset-6 bg-primary/15 blur-3xl rounded-full" />
          <img
            src={adminDashboard}
            alt="Yugo admin dashboard with live fleet map and revenue charts"
            width={1600}
            height={900}
            loading="lazy"
            className="relative rounded-xl shadow-2xl border border-white/10"
          />
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  const badges = [
    "ECDSA P-256",
    "TLS 1.3",
    "PostGIS Routing",
    "MQTT QoS-1",
    "JWT Auth",
    "Docker Deployed",
  ];
  const ref = useRef<HTMLDivElement>(null);
  const [trigger, setTrigger] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (e) => e.forEach((x) => x.isIntersecting && setTrigger(true)),
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const latency = useCountUp(800, trigger);
  const sync = useCountUp(99, trigger);

  return (
    <section className="bg-surface section-pad" ref={ref}>
      <div className="container-x">
        <div data-reveal className="reveal max-w-3xl">
          <p className="overline !text-primary">Engineering</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
            Security and performance, not afterthoughts.
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {badges.map((b) => (
            <span
              key={b}
              className="font-mono text-xs px-4 py-2.5 rounded-full border border-border bg-white text-ink"
            >
              {b}
            </span>
          ))}
        </div>

        <div className="mt-16 grid sm:grid-cols-2 gap-8">
          <div data-reveal className="reveal p-10 rounded-2xl bg-ink text-white">
            <div className="font-display font-extrabold text-6xl text-accent">
              ≤ <span className="font-mono">{latency}</span>
              <span className="text-2xl ml-1 align-top">ms</span>
            </div>
            <div className="mt-4 text-white/70">
              NFC tap end-to-end latency (p95)
            </div>
          </div>
          <div data-reveal className="reveal p-10 rounded-2xl bg-primary text-white">
            <div className="font-display font-extrabold text-6xl">
              ≥ <span className="font-mono">{sync}</span>
              <span className="text-2xl ml-1 align-top">%</span>
            </div>
            <div className="mt-4 text-white/85">Offline sync success rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DownloadCTA() {
  return (
    <section
      id="download"
      className="relative diagonal-top text-white overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #E8440A 0%, #C43200 100%)",
        paddingTop: "10rem",
        paddingBottom: "8rem",
      }}
    >
      <svg
        className="absolute right-0 bottom-0 h-full opacity-10 pointer-events-none"
        viewBox="0 0 200 400"
        fill="white"
      >
        <rect x="40" y="20" rx="30" width="120" height="360" />
        <rect x="55" y="40" rx="6" width="90" height="320" fill="#E8440A" />
      </svg>
      <div className="container-x text-center px-6 relative">
        <h2 className="font-display font-extrabold text-5xl md:text-7xl">Your city. Your ride.</h2>
        <p className="mt-6 text-white/90 max-w-xl mx-auto text-lg">
          Available for Android. Tap-in / tap-out live in the Kathmandu Valley pilot.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-ink text-white px-7 py-4 rounded-full font-semibold hover:bg-black transition-colors"
          >
            <Download className="w-4 h-4" /> Google Play — Download
          </a>
          <a
            href="https://github.com"
            className="inline-flex items-center gap-2 bg-white text-ink px-7 py-4 rounded-full font-semibold hover:bg-accent transition-colors"
          >
            <Github className="w-4 h-4" /> View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    {
      h: "Product",
      links: ["Features", "How It Works", "Journey Planner", "Download"],
    },
    {
      h: "For Operators",
      links: ["Admin Dashboard", "GPS Tracking", "Fare Management"],
    },
    {
      h: "Project",
      links: ["NCIT / Pokhara University", "GitHub", "Team", "Supervisor: Er. Rudra Nepal"],
    },
  ];
  return (
    <footer className="bg-[#1A1A2E] text-white/70 pt-20 pb-10 px-6 md:px-12">
      <div className="container-x grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-display font-extrabold text-2xl text-primary">
            yugo<span className="text-accent">.</span>
          </div>
          <p className="mt-4 text-sm text-white/55 max-w-xs">
            Smart fare collection and journey planning for Kathmandu Valley public transport.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div className="font-semibold text-white text-sm mb-4">{c.h}</div>
            <ul className="space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/45">
        <p>© 2025 Yugo · NCIT, Pokhara University · Kathmandu Valley, Nepal</p>
        <p className="font-mono">yugoo.online</p>
      </div>
    </footer>
  );
}

function Landing() {
  useReveal();
  return (
    <main className="bg-background">
      <style>{`
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      `}</style>
      <Nav />
      <Hero />
      <ProblemStrip />
      <HowItWorks />
      <Features />
      <JourneySpotlight />
      <Operators />
      <TrustSection />
      <DownloadCTA />
      <Footer />
    </main>
  );
}
