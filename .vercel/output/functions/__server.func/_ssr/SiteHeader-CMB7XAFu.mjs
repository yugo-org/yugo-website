import { r as reactExports, j as jsxRuntimeExports, R as React } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { A as ArrowRight, M as Menu, X, R as Route, N as Nfc, W as WifiOff, a as Wallet, b as MapPin, S as ShieldCheck, U as Users, C as Check, D as Download, G as Github, B as Bus, F as Footprints, c as RefreshCw, d as ChevronLeft } from "../_libs/lucide-react.mjs";
import { u as useScroll, a as useTransform, m as motion, b as useReducedMotion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
const adminDashboard = "/assets/admin-dashboard-BnfC1zw7.jpg";
const liveTrackingPhone = "/assets/phone-live-tracking-BVTKDm3y.png";
const phonePlanner = "/assets/route-planner-CoGHWelo.png";
const qrNfcPhone = "/assets/qr-nfc-screen-Bif8VQW9.png";
const valleyMap = "/assets/valley-map-Cs_brWXk.jpg";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const RippleButton = React.forwardRef(
  ({
    className,
    children,
    rippleColor = "#ffffff",
    duration = "600ms",
    onClick,
    ...props
  }, ref) => {
    const [buttonRipples, setButtonRipples] = reactExports.useState([]);
    const handleClick = (event) => {
      createRipple(event);
      onClick?.(event);
    };
    const createRipple = (event) => {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;
      const newRipple = { x, y, size, key: Date.now() };
      setButtonRipples((prevRipples) => [...prevRipples, newRipple]);
    };
    reactExports.useEffect(() => {
      let timeout = null;
      if (buttonRipples.length > 0) {
        const lastRipple = buttonRipples[buttonRipples.length - 1];
        timeout = setTimeout(() => {
          setButtonRipples(
            (prevRipples) => prevRipples.filter((ripple) => ripple.key !== lastRipple.key)
          );
        }, parseInt(duration));
      }
      return () => {
        if (timeout !== null) {
          clearTimeout(timeout);
        }
      };
    }, [buttonRipples, duration]);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        className: cn(
          "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-transparent px-5 py-3 text-center font-semibold tracking-normal transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:ring-offset-2 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-60",
          className
        ),
        onClick: handleClick,
        ref,
        ...props,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none absolute inset-0 bg-gradient-to-b from-white/16 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 inline-flex items-center gap-2", children }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none absolute inset-0", children: buttonRipples.map((ripple) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "animate-rippling absolute rounded-full opacity-30",
              style: {
                width: `${ripple.size}px`,
                height: `${ripple.size}px`,
                top: `${ripple.y}px`,
                left: `${ripple.x}px`,
                backgroundColor: rippleColor,
                transform: `scale(0)`,
                "--duration": duration
              }
            },
            ripple.key
          )) })
        ]
      }
    );
  }
);
RippleButton.displayName = "RippleButton";
const navLinks = [
  { label: "How It Works", href: "/how-it-works" }
];
const heroWords = ["Tap In.", "Tap Out.", "Move Smarter."];
const featureStats = [
  { num: "20-30%", label: "Revenue leakage", sub: "common in cash systems" },
  { num: "No", label: "Unified planner", sub: "for multi-bus routes today" },
  { num: "Cash only", label: "Boarding delays", sub: "at every stop" }
];
const howItWorksSteps = [
  {
    n: "01",
    title: "Tap In",
    body: "Hold your phone to the conductor device. A signed token is generated on the spot."
  },
  {
    n: "02",
    title: "Fare Calculated",
    body: "Distance-based fare is deducted instantly from your Yugo wallet, even offline."
  },
  {
    n: "03",
    title: "Tap Out",
    body: "Finish the trip, close the fare, and keep the full receipt in the app."
  }
];
const featureItems = [
  {
    icon: ShieldCheck,
    title: "Offline-First Security",
    body: "Signed fare tokens keep boarding reliable without depending on network quality."
  },
  {
    icon: MapPin,
    title: "Live Bus Tracking",
    body: "Track fleet positions in real time instead of relying on static route assumptions."
  },
  {
    icon: Route,
    title: "Multi-Bus Journey Planner",
    body: "Plan complete trips across multiple buses with route-aware leg transitions."
  },
  {
    icon: Wallet,
    title: "Wallet Integration",
    body: "Top up once, ride anywhere, and keep a clean payment history in one place."
  },
  {
    icon: WifiOff,
    title: "Reliable Offline Queueing",
    body: "Trips sync automatically when connectivity returns, keeping operations continuous."
  },
  {
    icon: Users,
    title: "Fare Class Rules",
    body: "Support rider categories like students and seniors through controlled fare policies."
  }
];
const journeyPoints = [
  "Graph-based route search across the valley network",
  "Confidence labels for live, historical, and static arrival estimates",
  "Combined fare visibility before starting the trip",
  "Walking transfers included between bus legs"
];
const operatorBullets = [
  "Real-time fleet GPS positions",
  "Route and stop management",
  "Fare rate configuration",
  "Trip audit logs and revenue reports",
  "Field trial evaluation metrics"
];
const trustBadges = [
  "ECDSA P-256",
  "TLS 1.3",
  "PostGIS Routing",
  "MQTT QoS-1",
  "JWT Auth",
  "Docker Deployed"
];
const downloadActions = [
  { label: "Google Play - Download", href: "#", icon: Download, variant: "primary" },
  { label: "View on GitHub", href: "https://github.com/mesubash", icon: Github, variant: "secondary" }
];
const footerColumns = [
  {
    heading: "Product",
    links: ["How It Works", "Download"]
  },
  {
    heading: "For Operators",
    links: ["Dashboard"]
  }
];
const BG = "#F5F2FA";
const SCREEN = "#FFFFFF";
const PRIMARY = "#6D4AFF";
const SECONDARY = "#0F766E";
const AMBER = "#F59E0B";
const TRACK = "#D8CCE9";
const MUTED = "#5B556A";
function ScreenChrome({ title, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col", style: { background: SCREEN }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 pt-6 pb-1 text-[10px] text-slate-500", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "9:41" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2 w-3 rounded-[1px] bg-slate-300" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2 w-2 rounded-full bg-slate-300" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4 text-slate-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[13px] font-semibold text-slate-900", children: title })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-1 px-4 pb-5", children })
  ] });
}
function ScreenRoute() {
  const legs = [
    { Icon: Bus, name: "Bus 12 · Lagankhel", eta: "4 min", tier: "LIVE", c: SECONDARY },
    { Icon: Footprints, name: "Walk · 200 m", eta: "3 min", tier: "STATIC", c: "#8a8aa0" },
    { Icon: Bus, name: "Bus 27 · Ratnapark", eta: "11 min", tier: "HISTORICAL", c: AMBER }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ScreenChrome, { title: "Plan journey", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-600", children: [
      "Kalanki ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "→" }),
      " Ratnapark"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2.5", children: legs.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl px-3 py-2.5",
        style: {
          background: "#FFFFFF",
          border: "1px solid #E2E8F0"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-[11px] font-medium text-slate-900", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(l.Icon, { className: "h-3.5 w-3.5", style: { color: PRIMARY } }),
              l.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-slate-500", children: l.eta })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "mt-1.5 inline-block rounded-full px-2 py-0.5 text-[8px] font-bold tracking-wider",
              style: { background: `${l.c}22`, color: l.c },
              children: l.tier
            }
          )
        ]
      },
      l.name
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "mt-3 rounded-xl py-2.5 text-center text-[12px] font-semibold text-white",
        style: { background: PRIMARY },
        children: "Start journey"
      }
    )
  ] });
}
function ScreenTap() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ScreenChrome, { title: "Tap to Ride", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center", children: [
      [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.span,
        {
          className: "absolute rounded-full",
          style: { width: 130, height: 130, border: `2px solid ${PRIMARY}` },
          initial: { scale: 0.45, opacity: 0.7 },
          animate: { scale: 1.5, opacity: 0 },
          transition: { duration: 2, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }
        },
        i
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full text-white",
          style: {
            background: `radial-gradient(circle at 50% 35%, #9F8CFF 0%, ${PRIMARY} 60%, #5B35F2 100%)`,
            boxShadow: `0 12px 32px -16px ${PRIMARY}`
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Nfc, { className: "h-7 w-7", strokeWidth: 1.6 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold", children: "Tap to Ride" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 rounded-full px-3 py-1.5",
        style: { background: `${SECONDARY}18`, color: SECONDARY },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold", children: "Fare NPR 25 · Paid" })
        ]
      }
    )
  ] }) });
}
function ScreenOffline() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ScreenChrome, { title: "Conductor", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 rounded-xl px-3 py-2",
        style: { background: `${AMBER}12`, border: `1px solid ${AMBER}44` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "h-4 w-4", style: { color: AMBER } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold", style: { color: AMBER }, children: "Offline mode active" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4", style: { color: PRIMARY } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-slate-700", children: "3 signed trips queued" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-col gap-2", children: ["Trip · Kalanki", "Trip · Balkhu", "Trip · Pulchowk"].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-slate-700", children: t }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RefreshCw,
            {
              className: "h-3.5 w-3.5",
              style: { color: PRIMARY, animation: `ss-spin 1.4s linear ${i * 0.2}s infinite` }
            }
          )
        ]
      },
      t
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[10px] text-slate-400", children: "Syncs automatically on reconnect" })
  ] });
}
function ScreenWallet() {
  const tx = [
    { l: "Bus 12 fare", a: "-NPR 25" },
    { l: "Khalti top-up", a: "+NPR 500" },
    { l: "Bus 27 fare", a: "-NPR 18" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ScreenChrome, { title: "Wallet", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-2xl p-4",
        style: { background: `linear-gradient(135deg, ${PRIMARY} 0%, #1D4ED8 100%)` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-white/70", children: "Wallet Balance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-extrabold text-white", children: "NPR 450" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-3 w-3 text-white/80" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/80", children: "Khalti linked" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 mb-1 text-[10px] uppercase tracking-widest text-slate-400", children: "History" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2.5", children: tx.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-slate-700", children: t.l }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-[11px] font-semibold",
          style: { color: t.a.startsWith("+") ? SECONDARY : "#0f172a" },
          children: t.a
        }
      )
    ] }, t.l)) })
  ] });
}
function ScreenGps() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ScreenChrome, { title: "Live tracking", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative h-[72%] overflow-hidden rounded-2xl",
        style: { background: "#F4F0FF", border: "1px solid #DDD5EA" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "absolute inset-0 h-full w-full opacity-25", children: [
            Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "line",
              {
                x1: "0",
                x2: "100%",
                y1: `${i * 14}%`,
                y2: `${i * 14}%`,
                stroke: "#B3A7CB",
                strokeWidth: "0.5"
              },
              `h${i}`
            )),
            Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "line",
              {
                y1: "0",
                y2: "100%",
                x1: `${i * 20}%`,
                x2: `${i * 20}%`,
                stroke: "#B3A7CB",
                strokeWidth: "0.5"
              },
              `v${i}`
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "svg",
            {
              className: "absolute inset-0 h-full w-full",
              viewBox: "0 0 100 100",
              preserveAspectRatio: "none",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M10 82 Q 40 62 55 46 T 88 18",
                  fill: "none",
                  stroke: PRIMARY,
                  strokeWidth: "1.6",
                  strokeLinecap: "round"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute", style: { left: "52%", top: "44%" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-4 w-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "absolute inline-flex h-full w-full rounded-full",
                style: {
                  background: PRIMARY,
                  animation: "ss-ping 1.6s cubic-bezier(0,0,0.2,1) infinite"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "relative inline-flex h-4 w-4 items-center justify-center rounded-full",
                style: { background: PRIMARY },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-2.5 w-2.5 text-white" })
              }
            )
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "mt-2 flex items-center justify-between rounded-xl px-3 py-2",
        style: { background: "#F8FAFC" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium text-slate-900", children: "Bus 12 · 4 min away" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "absolute inline-flex h-full w-full rounded-full",
                  style: {
                    background: SECONDARY,
                    animation: "ss-ping 1.6s cubic-bezier(0,0,0.2,1) infinite"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "relative inline-flex h-2 w-2 rounded-full",
                  style: { background: SECONDARY }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-semibold", style: { color: SECONDARY }, children: "LIVE" })
          ] })
        ]
      }
    )
  ] });
}
const PANELS = [
  {
    icon: Route,
    kicker: "Route planning",
    headline: "Know your buses before you leave.",
    body: "Map every route in Kathmandu Valley. Get multi-bus journeys with real-time ETAs across LIVE, HISTORICAL, and STATIC confidence tiers.",
    tag: "A* Routing Engine",
    tagYellow: true,
    Screen: ScreenRoute
  },
  {
    icon: Nfc,
    kicker: "Tap in / Tap out",
    headline: "One tap. Fare done.",
    body: "Hold your phone to the conductor device. Cryptographically signed token generated instantly. Tap out at destination — fare calculated by distance.",
    tag: "NFC + QR Support",
    tagYellow: false,
    Screen: ScreenTap
  },
  {
    icon: WifiOff,
    kicker: "Works offline",
    headline: "No signal? No problem.",
    body: "Signed tokens work without internet. Conductors verify fares fully offline. Trips queue locally and sync the moment you reconnect.",
    tag: "≥99% Sync Rate",
    tagYellow: false,
    Screen: ScreenOffline
  },
  {
    icon: Wallet,
    kicker: "Khalti wallet",
    headline: "Top up once. Ride anywhere.",
    body: "Link Khalti, top up your balance, and every fare deducts automatically. Full trip and payment history always available.",
    tag: "Khalti Integration",
    tagYellow: true,
    Screen: ScreenWallet
  },
  {
    icon: MapPin,
    kicker: "Live GPS tracking",
    headline: "See your bus. In real time.",
    body: "GPS trackers on every bus stream live positions. Watch your bus move on the map before you even leave home.",
    tag: "Live · Updated every 5s",
    tagYellow: false,
    liveTag: true,
    Screen: ScreenGps
  }
];
function PhoneModel({ children, float }) {
  const reduce = useReducedMotion();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      animate: float && !reduce ? { y: [0, -10, 0] } : void 0,
      transition: float && !reduce ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : void 0,
      className: "relative mx-auto",
      style: {
        width: 280,
        maxWidth: "80vw",
        aspectRatio: "9 / 19.5",
        borderRadius: 44,
        background: "linear-gradient(160deg, #FCFBFE 0%, #E7E1F2 100%)",
        padding: 12,
        boxShadow: `0 0 0 1px #DDD5EA, 0 24px 48px -32px rgba(31,22,51,0.24)`
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative h-full w-full overflow-hidden",
            style: { borderRadius: 33, background: SCREEN },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute left-1/2 top-0 z-20 h-5 w-28 -translate-x-1/2 rounded-b-2xl",
                  style: { background: "#E7E1F2" }
                }
              ),
              children
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-[2px] top-24 h-12 w-[3px] rounded-full bg-[#cfc6df]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-[2px] top-40 h-16 w-[3px] rounded-full bg-[#cfc6df]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -right-[2px] top-32 h-20 w-[3px] rounded-full bg-[#cfc6df]" })
      ]
    }
  );
}
function PhoneScreens({ active }) {
  const Screen = PANELS[active].Screen;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "absolute inset-0",
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 0 },
      transition: { duration: 0.4, ease: "easeInOut" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Screen, {})
    },
    active
  ) });
}
function FeaturePanel({
  panel,
  index,
  active,
  onActive
}) {
  const ref = reactExports.useRef(null);
  const Screen = panel.Screen;
  const Icon = panel.icon;
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && onActive(index)),
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [index, onActive]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "flex min-h-[88vh] flex-col justify-center py-16 lg:min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-10 lg:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.6, ease: "easeOut" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneModel, { float: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Screen, {}) }) })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: false,
        animate: { opacity: active ? 1 : 0.4 },
        transition: { duration: 0.4, ease: "easeOut" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex h-11 w-11 items-center justify-center rounded-xl",
                style: { background: "rgba(109,74,255,0.08)", border: "1px solid rgba(109,74,255,0.18)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5", style: { color: PRIMARY }, strokeWidth: 1.7 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs font-semibold uppercase tracking-[0.2em]",
                style: { color: PRIMARY },
                children: panel.kicker
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.h3,
            {
              initial: false,
              animate: { x: active ? 0 : -20, opacity: active ? 1 : 0.55 },
              transition: { duration: 0.3, ease: "easeOut" },
              className: "mt-6 max-w-md text-3xl font-extrabold leading-tight text-slate-950 md:text-5xl",
              style: { fontFamily: '"Syne", sans-serif' },
              children: panel.headline
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-md text-base leading-relaxed md:text-lg", style: { color: MUTED }, children: panel.body }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7", children: panel.tagYellow ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold",
              style: { background: "#EEE8F7", color: PRIMARY },
              children: panel.tag
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold text-slate-700",
              style: { background: "#F4F0FF", border: "1px solid #DDD5EA" },
              children: [
                panel.liveTag && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "absolute inline-flex h-full w-full rounded-full",
                      style: {
                        background: SECONDARY,
                        animation: "ss-ping 1.6s cubic-bezier(0,0,0.2,1) infinite"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "relative inline-flex h-2 w-2 rounded-full",
                      style: { background: SECONDARY }
                    }
                  )
                ] }),
                panel.tag
              ]
            }
          ) })
        ]
      }
    )
  ] });
}
function ProgressRail({
  active,
  fill
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute left-3 top-0 z-20 hidden h-full md:left-6 lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 flex h-screen items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[68vh] w-[3px] rounded-full", style: { background: TRACK }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute left-0 top-0 w-full origin-top rounded-full",
        style: { height: fill, background: PRIMARY }
      }
    ),
    PANELS.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute left-1/2 rounded-full",
        style: {
          top: `${(i + 0.5) * (100 / PANELS.length)}%`,
          width: 14,
          height: 14,
          transform: "translate(-50%, -50%)",
          background: i === active ? PRIMARY : "#FFFFFF",
          border: `2px solid ${i === active ? PRIMARY : "#B3A7CB"}`,
          boxShadow: i === active ? `0 0 0 4px rgba(109,74,255,0.12)` : "none",
          transition: "background .3s ease, border-color .3s ease, box-shadow .3s ease"
        }
      },
      i
    ))
  ] }) }) });
}
function ScrollShowcase() {
  const [active, setActive] = reactExports.useState(0);
  const sectionRef = reactExports.useRef(null);
  const scrollRef = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"]
  });
  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const { scrollYProgress: enterP } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"]
  });
  const phoneY = useTransform(enterP, [0, 1], [110, 0]);
  const phoneScale = useTransform(enterP, [0, 1], [0.88, 1]);
  const phoneOpacity = useTransform(enterP, [0, 1], [0, 1]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref: sectionRef, className: "relative w-full border-b border-[#ddd5ea]", style: { background: BG }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes ss-spin { to { transform: rotate(360deg); } }
        @keyframes ss-ping { 75%, 100% { transform: scale(2.2); opacity: 0; } }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative px-6 pt-28 pb-2 text-center md:pt-36", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs font-semibold uppercase",
          style: { color: PRIMARY, letterSpacing: "0.16em" },
          children: "The App"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "mx-auto mt-5 max-w-3xl text-4xl font-extrabold text-slate-950 md:text-6xl",
          style: { fontFamily: '"Syne", sans-serif', lineHeight: 1.05 },
          children: "Everything you need. Right in your pocket."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg", style: { color: MUTED }, children: "Five features. One tap." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: scrollRef, className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressRail, { active, fill: fillHeight }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl grid-cols-1 gap-x-12 px-6 md:px-16 lg:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:pl-10", children: PANELS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeaturePanel,
          {
            panel: p,
            index: i,
            active: active === i,
            onActive: setActive
          },
          i
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 flex h-screen items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: { y: phoneY, scale: phoneScale, opacity: phoneOpacity }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneModel, { float: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneScreens, { active }) }) }) }) })
      ] })
    ] })
  ] });
}
function BrandLogo({
  className,
  alt = "Yugo"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo-full.svg", alt, className });
}
function useReveal() {
  reactExports.useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((element) => io.observe(element));
    return () => io.disconnect();
  }, []);
}
function useCountUp(target, trigger, duration = 1400) {
  const [value, setValue] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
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
function PhoneStackShowcase() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-100 w-full max-w-190 sm:h-125 lg:h-140", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-[10%] h-28 bg-[radial-gradient(ellipse_at_center,rgba(109,74,255,0.14),transparent_72%)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 top-[6%] bottom-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: qrNfcPhone,
          alt: "Yugo tap to ride screen",
          width: 480,
          height: 960,
          className: "absolute left-[12%] top-[20%] hidden w-[35%] rotate-[-18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(31,22,51,0.14)] md:block"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: phonePlanner,
          alt: "Yugo live tracking screen",
          width: 580,
          height: 1130,
          className: "absolute left-1/2 top-[1%] z-10 w-[51%] -translate-x-1/2 drop-shadow-[0_28px_42px_rgba(31,22,51,0.18)]"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: liveTrackingPhone,
          alt: "Yugo route planner screen",
          width: 480,
          height: 960,
          className: "absolute right-[12%] top-[20%] hidden w-[35%] rotate-[18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(31,22,51,0.14)] md:block"
        }
      )
    ] })
  ] });
}
function HeroSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "top",
      className: "border-b border-[#ddd5ea] bg-[#f7f4fb] pt-36 pb-24 md:pt-44 md:pb-28",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid items-bottom gap-14 px-6 md:px-12 lg:grid-cols-[1.05fr_0.95fr]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "word-stagger font-display text-5xl font-bold text-slate-950 sm:text-6xl lg:text-7xl", children: heroWords.map((word, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "mr-3 block last:mr-0",
              style: { animationDelay: `${index * 0.12}s` },
              children: word
            },
            word
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "mt-7 max-w-2xl text-lg leading-8 text-slate-600 opacity-0",
              style: { animation: "word-fade 0.7s 0.5s ease-out forwards" },
              children: "Yugo replaces cash fares with a phone-based tap system that stays dependable in real transport conditions, from offline operation to live route planning."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-10 flex flex-wrap gap-4 opacity-0",
              style: { animation: "word-fade 0.7s 0.65s ease-out forwards" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RippleButton,
                  {
                    rippleColor: "rgba(255,255,255,0.35)",
                    className: "min-w-[220px] bg-primary px-6 py-3 text-base text-white shadow-[0_16px_34px_-20px_rgba(109,74,255,0.72)] hover:-translate-y-0.5 hover:bg-[#5f3df1] hover:shadow-[0_20px_42px_-20px_rgba(109,74,255,0.86)]",
                    onClick: () => {
                      window.location.hash = "download";
                    },
                    children: "Download App"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/how-it-works", className: "btn-secondary", children: "See How It Works" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-10 flex flex-wrap gap-6 text-sm text-slate-500 opacity-0",
              style: { animation: "word-fade 0.7s 0.8s ease-out forwards" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-dot bg-accent" }),
                  "Live GPS tracking"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-dot bg-primary/70" }),
                  "Offline-ready fares"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-dot bg-amber-500" }),
                  "Wallet top-up support"
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center lg:justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneStackShowcase, {}) })
      ] })
    }
  );
}
function HowItWorksPageHero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-[#ddd5ea] bg-[#f7f4fb] pt-32 pb-18 md:pt-40 md:pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x px-6 md:px-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-4xl font-bold text-slate-950 md:text-6xl", children: "The rider flow, operator view, and core product details in one place." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg leading-8 text-slate-600", children: "This page gathers the detailed product story so the landing page can stay focused while the actual system flow remains fully explained." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneStackShowcase, {}) })
  ] }) });
}
function ProblemStripSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-[#ddd5ea] bg-[#efebf7] py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x grid grid-cols-1 gap-10 px-6 md:grid-cols-3 md:gap-0 md:px-12", children: featureStats.map((stat, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `px-6 ${index > 0 ? "md:border-l md:border-[#d8d0e6]" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl font-bold text-slate-950 md:text-5xl", children: stat.num }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-base font-semibold text-slate-900", children: stat.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm text-slate-500", children: stat.sub })
      ]
    },
    stat.label
  )) }) });
}
function HowItWorksSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how", className: "section-pad border-b border-[#ddd5ea] bg-[#fcfbfe]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "How it works" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Three taps. Clear flow." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-8 md:grid-cols-3", children: howItWorksSteps.map((step, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-reveal": true,
        className: "reveal rounded-2xl border border-[#ddd5ea] bg-[#f5f2fa] p-8",
        style: { transitionDelay: `${index * 90}ms` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 font-mono text-lg font-semibold text-primary", children: step.n }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 text-2xl font-semibold text-slate-950", children: step.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-slate-600", children: step.body })
        ]
      },
      step.n
    )) })
  ] }) });
}
function FeaturesSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "section-pad border-b border-[#ddd5ea] bg-[#f5f2fa]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "The product" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Built for the actual transit workflow." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-600", children: "The product needs to be trustworthy, readable, and operationally useful. The design should communicate that directly." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3", children: featureItems.map((feature, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-reveal": true,
        className: "reveal rounded-2xl border border-[#ddd5ea] bg-[#fcfbfe] p-7 shadow-sm",
        style: { transitionDelay: `${index * 60}ms` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(feature.icon, { className: "h-5 w-5", strokeWidth: 1.7 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-xl font-semibold text-slate-950", children: feature.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[15px] leading-7 text-slate-600", children: feature.body })
        ]
      },
      feature.title
    )) })
  ] }) });
}
function JourneySpotlightSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad border-b border-[#ddd5ea] bg-[#fcfbfe]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid items-center gap-16 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-reveal": true, className: "reveal order-2 lg:order-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-3xl border border-[#ddd5ea] bg-[#f5f2fa] shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: valleyMap,
          alt: "Stylized map of Kathmandu Valley bus routes",
          width: 1400,
          height: 1e3,
          loading: "lazy",
          className: "w-full"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: phonePlanner,
          alt: "Yugo journey planner showing multi-bus legs",
          width: 300,
          height: 620,
          loading: "lazy",
          className: "absolute -bottom-10 right-6 hidden w-40 drop-shadow-xl sm:block md:w-52"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal order-1 lg:order-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "Smart routing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Know the trip before you start moving." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg leading-8 text-slate-600", children: "Journey planning is one of the clearest places to build trust. Show the route, the transfers, the expected arrival logic, and the total fare before the rider commits." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 space-y-4", children: journeyPoints.map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "mt-1 h-5 w-5 shrink-0 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-700", children: point })
      ] }, point)) })
    ] })
  ] }) });
}
function OperatorsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "operators", className: "section-pad border-b border-[#ddd5ea] bg-[#f5f2fa]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid items-center gap-16 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "For operators" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "A quieter, clearer operational dashboard." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg leading-8 text-slate-600", children: "Operators need visibility, not visual noise. The system should surface route activity, fleet status, fare control, and audit information with minimal friction." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 space-y-3", children: operatorBullets.map((bullet) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 text-slate-700", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-2 h-2 w-2 rounded-full bg-accent" }),
        bullet
      ] }, bullet)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#download", className: "btn-secondary mt-10", children: [
        "Request a Demo ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-reveal": true, className: "reveal", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-3xl border border-[#ddd5ea] bg-[#fcfbfe] shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: adminDashboard,
        alt: "Yugo admin dashboard with live fleet map and revenue charts",
        width: 1600,
        height: 900,
        loading: "lazy",
        className: "w-full"
      }
    ) }) })
  ] }) });
}
function TrustSection() {
  const ref = reactExports.useRef(null);
  const [trigger, setTrigger] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setTrigger(true)),
      { threshold: 0.3 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const latency = useCountUp(800, trigger);
  const sync = useCountUp(99, trigger);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref, className: "section-pad border-b border-[#ddd5ea] bg-[#fcfbfe]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "Engineering" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Reliability before theater." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex flex-wrap gap-3", children: trustBadges.map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "rounded-full border border-[#ddd5ea] bg-[#f5f2fa] px-4 py-2 text-xs font-medium text-slate-700",
        children: badge
      },
      badge
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid gap-8 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal rounded-3xl border border-[#ddd5ea] bg-[#f5f2fa] p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-5xl font-bold text-slate-950", children: [
          "<=",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: latency }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-2xl align-top", children: "ms" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-slate-600", children: "NFC tap end-to-end latency (p95)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal rounded-3xl border border-accent/20 bg-accent/[0.08] p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-5xl font-bold text-slate-950", children: [
          ">=",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: sync }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-2xl align-top", children: "%" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-slate-700", children: "Offline sync success rate" })
      ] })
    ] })
  ] }) });
}
function SiteFooter() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { id: "download", className: "bg-[#efebf7] px-6 pt-18 pb-10 text-slate-600 md:px-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x border-b border-[#ddd5ea] pb-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-slate-950 md:text-6xl", children: "Your city. Your ride." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-6 max-w-2xl text-lg text-slate-600", children: "Available for Android. Built for Kathmandu Valley's pilot transit workflow with a cleaner rider and operator experience." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex flex-wrap justify-center gap-4", children: downloadActions.map((action) => action.variant === "primary" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        RippleButton,
        {
          rippleColor: "rgba(255,255,255,0.35)",
          className: "min-w-[280px] bg-primary px-7 py-4 text-base text-white shadow-[0_18px_38px_-22px_rgba(109,74,255,0.74)] hover:-translate-y-0.5 hover:bg-[#5f3df1] hover:shadow-[0_22px_44px_-20px_rgba(109,74,255,0.88)]",
          onClick: () => {
            window.location.href = action.href;
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(action.icon, { className: "h-4 w-4" }),
            action.label
          ]
        },
        action.label
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: action.href,
          className: "btn-secondary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(action.icon, { className: "h-4 w-4" }),
            action.label
          ]
        },
        action.label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x mt-12 grid gap-10 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, { className: "h-9 w-auto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-xs text-sm leading-6 text-slate-500", children: "Smart fare collection and journey planning for Kathmandu Valley public transport." })
      ] }),
      footerColumns.map((column) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 text-sm font-semibold text-slate-900", children: column.heading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 text-sm", children: column.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "text-slate-500", children: link }, link)) })
      ] }, column.heading))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x mt-14 flex flex-col justify-between gap-3 border-t border-[#ddd5ea] pt-8 text-xs text-slate-500 sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "© 2025 Yugo · Kathmandu, Nepal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono", children: "yugoo.online" })
    ] })
  ] });
}
function LandingPageSections() {
  useReveal();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProblemStripSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
function HowItWorksPageSections() {
  useReveal();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorksPageHero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollShowcase, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorksSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturesSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(JourneySpotlightSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(OperatorsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrustSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}
function SiteHeader() {
  const scrolled = useScrolled();
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-[#ddd5ea]/90 bg-[#fcfbfe]/92 shadow-sm backdrop-blur-md" : "border-transparent bg-[#fcfbfe]/80 backdrop-blur-sm"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x flex h-18 items-center justify-between px-6 py-4 md:px-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "aria-label": "Yugo home", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, { className: "h-8 w-auto md:h-9" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden items-center gap-8 md:flex", children: [
            navLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: link.href,
                activeProps: {
                  className: "text-slate-950 after:scale-x-100 after:opacity-100"
                },
                className: "relative text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:text-slate-950 focus-visible:outline-none after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:opacity-0 after:transition-all after:duration-200 hover:after:scale-x-100 hover:after:opacity-70 focus-visible:after:scale-x-100 focus-visible:after:opacity-100",
                children: link.label
              },
              link.href
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#download", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              RippleButton,
              {
                rippleColor: "rgba(255,255,255,0.32)",
                className: "min-w-[188px] bg-primary text-white shadow-[0_16px_34px_-20px_rgba(109,74,255,0.7)] hover:-translate-y-0.5 hover:bg-[#5f3df1] hover:shadow-[0_20px_42px_-20px_rgba(109,74,255,0.82)]",
                children: [
                  "Download App ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "rounded-md p-2 text-slate-700 md:hidden",
              onClick: () => setOpen(true),
              "aria-label": "Open menu",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-6 w-6" })
            }
          )
        ] }),
        open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 bg-white p-6 md:hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, { className: "h-8 w-auto" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setOpen(false),
                "aria-label": "Close menu",
                className: "rounded-md p-2 text-slate-700",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-6 w-6" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "mt-16 flex flex-col gap-6 text-2xl font-semibold text-slate-950", children: [
            navLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: link.href,
                onClick: () => setOpen(false),
                activeProps: { className: "text-primary underline underline-offset-8" },
                className: "focus-visible:text-primary focus-visible:underline focus-visible:underline-offset-8 focus-visible:outline-none",
                children: link.label
              },
              link.href
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#download", onClick: () => setOpen(false), className: "btn-primary mt-4 w-fit", children: "Download App" })
          ] })
        ] })
      ]
    }
  );
}
export {
  HowItWorksPageSections as H,
  LandingPageSections as L,
  SiteHeader as S
};
