import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { A as ArrowRight, M as Menu, X, D as Download, W as WifiOff, a as Wallet, S as ShieldCheck, b as MapPin, R as Route, U as Users, C as Check, G as Github } from "../_libs/lucide-react.mjs";
const phoneHero = "/assets/phone-hero-CVxh62Rg.png";
const phonePlanner = "/assets/phone-planner-CHIN77Ei.png";
const valleyMap = "/assets/valley-map-Cs_brWXk.jpg";
const adminDashboard = "/assets/admin-dashboard-BnfC1zw7.jpg";
function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}
function useReveal() {
  reactExports.useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.15
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
function useCountUp(target, trigger, duration = 1400) {
  const [val, setVal] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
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
  const [open, setOpen] = reactExports.useState(false);
  const links = [{
    label: "Features",
    href: "#features"
  }, {
    label: "How It Works",
    href: "#how"
  }, {
    label: "For Operators",
    href: "#operators"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: `fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled ? "bg-[#1A1A2E]/95 backdrop-blur-md border-b border-white/5" : "bg-transparent"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x flex items-center justify-between px-6 md:px-12 h-18 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#top", className: "font-display font-extrabold text-2xl tracking-tight text-primary", children: [
        "yugo",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden md:flex items-center gap-9", children: [
        links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: l.href, className: "text-sm text-white/80 hover:text-white transition-colors", children: l.label }, l.href)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#download", className: scrolled ? "btn-primary" : "btn-ghost", children: [
          "Download App ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "md:hidden text-white p-2", onClick: () => setOpen(true), "aria-label": "Open menu", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-6 h-6" }) })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 bg-[#111118] z-50 flex flex-col p-6 md:hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-extrabold text-2xl text-primary", children: "yugo." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(false), "aria-label": "Close menu", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-6 h-6 text-white" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-col gap-6 mt-16 text-2xl font-display font-bold text-white", children: [
        links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#download", onClick: () => setOpen(false), className: "btn-primary w-fit mt-4", children: "Download App" })
      ] })
    ] })
  ] });
}
function Hero() {
  const words = ["Tap In.", "Tap Out.", "Move Smarter."];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", className: "relative bg-[#1A1A2E] grain-overlay pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none", preserveAspectRatio: "none", children: Array.from({
      length: 14
    }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "0", x2: "100%", y1: `${(i + 1) * 7}%`, y2: `${(i + 1) * 7 + 2}%`, stroke: "#E8440A", strokeWidth: "1" }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-8 items-center relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline mb-6", children: "Kathmandu Valley's Smart Transit Platform" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white font-display font-extrabold text-6xl sm:text-7xl lg:text-8xl word-stagger", children: words.map((w, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
          animationDelay: `${i * 0.12}s`
        }, className: "mr-3 last:mr-0 block", children: w }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 max-w-xl text-white/70 text-lg leading-relaxed opacity-0", style: {
          animation: "word-fade 0.7s 0.55s ease-out forwards"
        }, children: "Yugo replaces cash fares with a phone-based tap system — cryptographically secure, works offline, and tells you exactly which bus to take." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-4 opacity-0", style: {
          animation: "word-fade 0.7s 0.7s ease-out forwards"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#download", className: "btn-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
            " Download App"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#how", className: "btn-ghost", children: "See How It Works" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex flex-wrap gap-6 text-sm text-white/55 opacity-0", style: {
          animation: "word-fade 0.7s 0.9s ease-out forwards"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-flex w-2 h-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-success animate-pulse-dot" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative rounded-full w-2 h-2 bg-success" })
            ] }),
            "Live GPS tracking"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "w-4 h-4 text-accent" }),
            " Works offline"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-accent" }),
            " Khalti payments"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center lg:justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: {
        animation: "float 4s ease-in-out infinite"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-10 bg-primary/20 blur-3xl rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: phoneHero, alt: "Yugo passenger app showing wallet balance and Tap to Ride button", width: 520, height: 780, className: "relative w-[280px] sm:w-[360px] lg:w-[440px] drop-shadow-2xl" })
      ] }) })
    ] })
  ] });
}
function ProblemStrip() {
  const stats = [{
    num: "20–30%",
    label: "Revenue Leakage",
    sub: "in cash systems"
  }, {
    num: "No",
    label: "Unified Journey Planner",
    sub: "for multi-bus routes"
  }, {
    num: "Cash Only",
    label: "= Boarding Delays",
    sub: "every single stop"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#111118] py-14 border-y border-white/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `px-6 ${i > 0 ? "md:border-l md:border-white/10" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-primary text-5xl md:text-6xl leading-none", children: s.num }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-white font-medium", children: s.label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/50 text-sm mt-1", children: s.sub })
  ] }, i)) }) });
}
function HowItWorks() {
  const steps = [{
    n: "01",
    title: "Tap In",
    body: "Hold your phone to the conductor device. Token signed with ECDSA cryptography."
  }, {
    n: "02",
    title: "Fare Calculated",
    body: "Distance-based fare deducted instantly from your Yugo wallet. Works even offline."
  }, {
    n: "03",
    title: "Tap Out",
    body: "Arrive, tap out. Trip logged. Receipt waiting in the app."
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how", className: "bg-surface section-pad relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline !text-primary", children: "How it works" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl md:text-6xl font-extrabold", children: "Three taps. Zero friction." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-20 grid md:grid-cols-3 gap-12 md:gap-6 relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "hidden md:block absolute top-12 left-[16%] right-[16%] h-2 pointer-events-none", viewBox: "0 0 100 2", preserveAspectRatio: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "0", y1: "1", x2: "100", y2: "1", stroke: "#E8440A", strokeWidth: "0.4", strokeDasharray: "2 2", style: {
        animation: "dash 2s linear infinite"
      } }) }),
      steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal relative bg-background", style: {
        transitionDelay: `${i * 100}ms`
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-ink text-primary font-display font-bold text-2xl flex items-center justify-center relative z-10 shadow-lg", children: s.n }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-7 text-2xl font-bold", children: s.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground leading-relaxed max-w-xs", children: s.body })
      ] }, s.n))
    ] })
  ] }) });
}
function Features() {
  const items = [{
    icon: ShieldCheck,
    title: "Offline-First Security",
    body: "ECDSA P-256 signed tokens. Conductors verify fares without internet — no dropped connections, no failed rides."
  }, {
    icon: MapPin,
    title: "Live Bus Tracking",
    body: "ESP32 GPS trackers stream real-time bus positions via MQTT. See exactly where your bus is, not a guess."
  }, {
    icon: Route,
    title: "Multi-Bus Journey Planner",
    body: "A* routing across the full Valley network. Turn-by-turn multi-bus journeys with 3-tier ETA estimates."
  }, {
    icon: Wallet,
    title: "Khalti Wallet Integration",
    body: "Top up once, ride anywhere. Khalti production integration, instant deductions, full transaction history."
  }, {
    icon: WifiOff,
    title: "Works When Networks Don't",
    body: "Conductor app queues trips locally (SQLite), syncs the moment connectivity returns. ≥99% sync success."
  }, {
    icon: Users,
    title: "Role-Based Fare Discounts",
    body: "Student, senior, and staff fare classes — enforced at token generation, not at the gate."
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "bg-[#1A1A2E] grain-overlay section-pad relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "The product" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-white text-4xl md:text-6xl font-extrabold", children: "Built for Kathmandu's reality." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-white/60 text-lg max-w-2xl", children: "Not a foreign product fitted to Nepal — designed from the ground up for Valley roads, Valley networks, Valley riders." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5", children: items.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal group relative p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-primary/60 transition-all duration-300", style: {
      transitionDelay: `${i * 60}ms`
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[0_0_40px_-10px_rgba(232,68,10,0.5)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "w-7 h-7 text-primary", strokeWidth: 1.6 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-white text-xl font-bold", children: f.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/60 text-[15px] leading-relaxed", children: f.body })
    ] }, f.title)) })
  ] }) });
}
function JourneySpotlight() {
  const points = ["A*-based graph search across 5,000+ route nodes", "Confidence indicator: LIVE / HISTORICAL / STATIC", "Fare aggregated across all legs shown upfront", "Walking transfer legs between stops included"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-surface section-pad", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid lg:grid-cols-2 gap-16 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal order-2 lg:order-1 relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-6 bg-accent/20 blur-3xl rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: valleyMap, alt: "Stylized map of Kathmandu Valley bus routes", width: 1400, height: 1e3, loading: "lazy", className: "relative rounded-2xl shadow-2xl border border-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: phonePlanner, alt: "Yugo journey planner showing multi-bus legs", width: 300, height: 620, loading: "lazy", className: "absolute -bottom-10 -right-6 w-40 md:w-56 drop-shadow-2xl hidden sm:block" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal order-1 lg:order-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline !text-primary", children: "Smart routing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl md:text-5xl font-extrabold", children: "Know your buses before you leave." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-muted-foreground text-lg leading-relaxed", children: "Yugo's journey planner maps every route in the Valley, calculates the best multi-bus path, and gives you a confidence-tiered ETA: live data, historical patterns, or static baseline." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 space-y-4", children: points.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-5 h-5 text-primary mt-1 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p })
      ] }, p)) })
    ] })
  ] }) });
}
function Operators() {
  const bullets = ["Real-time fleet GPS positions", "Route and stop management", "Fare rate configuration", "Trip audit logs and revenue reports", "Field trial evaluation metrics"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "operators", className: "bg-[#111118] section-pad", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid lg:grid-cols-2 gap-16 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "For operators" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-white text-4xl md:text-5xl font-extrabold", children: "Full visibility for transit operators." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-white/60 text-lg leading-relaxed", children: "Admin Dashboard gives operators the tools to run a modern fleet — from live positions to revenue audits." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 space-y-3", children: bullets.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 text-white/85", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary mt-2.5" }),
        b
      ] }, b)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#download", className: "btn-outline-dark mt-10", children: [
        "Request a Demo ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-6 bg-primary/15 blur-3xl rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: adminDashboard, alt: "Yugo admin dashboard with live fleet map and revenue charts", width: 1600, height: 900, loading: "lazy", className: "relative rounded-xl shadow-2xl border border-white/10" })
    ] })
  ] }) });
}
function TrustSection() {
  const badges = ["ECDSA P-256", "TLS 1.3", "PostGIS Routing", "MQTT QoS-1", "JWT Auth", "Docker Deployed"];
  const ref = reactExports.useRef(null);
  const [trigger, setTrigger] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((e) => e.forEach((x) => x.isIntersecting && setTrigger(true)), {
      threshold: 0.3
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const latency = useCountUp(800, trigger);
  const sync = useCountUp(99, trigger);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-surface section-pad", ref, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline !text-primary", children: "Engineering" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl md:text-5xl font-extrabold", children: "Security and performance, not afterthoughts." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex flex-wrap gap-3", children: badges.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs px-4 py-2.5 rounded-full border border-border bg-white text-ink", children: b }, b)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 grid sm:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal p-10 rounded-2xl bg-ink text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-extrabold text-6xl text-accent", children: [
          "≤ ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: latency }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl ml-1 align-top", children: "ms" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-white/70", children: "NFC tap end-to-end latency (p95)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal p-10 rounded-2xl bg-primary text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-extrabold text-6xl", children: [
          "≥ ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: sync }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl ml-1 align-top", children: "%" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-white/85", children: "Offline sync success rate" })
      ] })
    ] })
  ] }) });
}
function DownloadCTA() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "download", className: "relative diagonal-top text-white overflow-hidden", style: {
    background: "linear-gradient(135deg, #E8440A 0%, #C43200 100%)",
    paddingTop: "10rem",
    paddingBottom: "8rem"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "absolute right-0 bottom-0 h-full opacity-10 pointer-events-none", viewBox: "0 0 200 400", fill: "white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "40", y: "20", rx: "30", width: "120", height: "360" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "55", y: "40", rx: "6", width: "90", height: "320", fill: "#E8440A" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x text-center px-6 relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-extrabold text-5xl md:text-7xl", children: "Your city. Your ride." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-white/90 max-w-xl mx-auto text-lg", children: "Available for Android. Tap-in / tap-out live in the Kathmandu Valley pilot." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap justify-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "inline-flex items-center gap-2 bg-ink text-white px-7 py-4 rounded-full font-semibold hover:bg-black transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
          " Google Play — Download"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://github.com", className: "inline-flex items-center gap-2 bg-white text-ink px-7 py-4 rounded-full font-semibold hover:bg-accent transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Github, { className: "w-4 h-4" }),
          " View on GitHub"
        ] })
      ] })
    ] })
  ] });
}
function Footer() {
  const cols = [{
    h: "Product",
    links: ["Features", "How It Works", "Journey Planner", "Download"]
  }, {
    h: "For Operators",
    links: ["Admin Dashboard", "GPS Tracking", "Fare Management"]
  }, {
    h: "Project",
    links: ["NCIT / Pokhara University", "GitHub", "Team", "Supervisor: Er. Rudra Nepal"]
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-[#1A1A2E] text-white/70 pt-20 pb-10 px-6 md:px-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid md:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-extrabold text-2xl text-primary", children: [
          "yugo",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-white/55 max-w-xs", children: "Smart fare collection and journey planning for Kathmandu Valley public transport." })
      ] }),
      cols.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-white text-sm mb-4", children: c.h }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 text-sm", children: c.links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-primary transition-colors", children: l }) }, l)) })
      ] }, c.h))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/45", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "© 2025 Yugo · NCIT, Pokhara University · Kathmandu Valley, Nepal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono", children: "yugoo.online" })
    ] })
  ] });
}
function Landing() {
  useReveal();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProblemStrip, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorks, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Features, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(JourneySpotlight, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Operators, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrustSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadCTA, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  Landing as component
};
