import { r as reactExports, j as jsxRuntimeExports, R as React } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { A as ArrowRight, M as Menu, X, C as Check, R as Route, N as Nfc, W as WifiOff, a as Wallet, b as MapPin, S as ShieldCheck, D as Download, G as Github, B as Bus, F as Footprints, c as RefreshCw, d as ChevronLeft } from "../_libs/lucide-react.mjs";
import { u as useScroll, a as useTransform, m as motion, b as useReducedMotion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
const adminDashboard = "/assets/admin-dashboard-BnfC1zw7.jpg";
const liveTrackingPhone = "/assets/phone-live-tracking-BVTKDm3y.png";
const phoneScreen = "/assets/phone-screen-BprIGz92.png";
const phoneScreenAndroid = "/assets/phone-screen-android-DKTHHuxg.png";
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none absolute inset-0 bg-gradient-to-b from-white/12 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100" }),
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
const BG = "#F9F8F7";
const SCREEN = "#FDFCFB";
const PRIMARY = "#5B21B6";
const SECONDARY = "#0F766E";
const AMBER = "#F5C518";
const TRACK = "#DDD6CA";
const MUTED = "#605856";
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
          background: "#FBFAF8",
          border: "1px solid #E5DDD3"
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
            background: `radial-gradient(circle at 50% 35%, #B7A7FF 0%, ${PRIMARY} 60%, #4C1D95 100%)`,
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
        style: { background: `${AMBER}16`, border: `1px solid ${AMBER}55` },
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
        style: { background: "#F6F2EA", border: "1px solid #DDD6CA" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "absolute inset-0 h-full w-full opacity-25", children: [
            Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "line",
              {
                x1: "0",
                x2: "100%",
                y1: `${i * 14}%`,
                y2: `${i * 14}%`,
                stroke: "#C7BEB2",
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
                stroke: "#C7BEB2",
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
        background: "linear-gradient(160deg, #FDFCFB 0%, #ECE4D8 100%)",
        padding: 12,
        boxShadow: `0 0 0 1px #DDD6CA, 0 24px 48px -32px rgba(15,15,15,0.22)`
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
                  style: { background: "#EAE4DB" }
                }
              ),
              children
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-[2px] top-24 h-12 w-[3px] rounded-full bg-[#d8d0c3]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-[2px] top-40 h-16 w-[3px] rounded-full bg-[#d8d0c3]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -right-[2px] top-32 h-20 w-[3px] rounded-full bg-[#d8d0c3]" })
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
                style: { background: "rgba(91,33,182,0.08)", border: "1px solid rgba(91,33,182,0.18)" },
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
              style: { background: "#F1E8FF", color: PRIMARY },
              children: panel.tag
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold text-slate-700",
              style: { background: "#F6F2EA", border: "1px solid #DDD6CA" },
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
          background: i === active ? PRIMARY : "#FDFCFB",
          border: `2px solid ${i === active ? PRIMARY : "#C7BEB2"}`,
          boxShadow: i === active ? `0 0 0 4px rgba(91,33,182,0.12)` : "none",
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref: sectionRef, className: "relative w-full border-b border-border", style: { background: BG }, children: [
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-[10%] h-28 bg-[radial-gradient(ellipse_at_center,rgba(91,33,182,0.14),transparent_72%)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 top-[6%] bottom-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: qrNfcPhone,
          alt: "Yugo tap to ride screen",
          width: 480,
          height: 960,
          className: "absolute left-[12%] top-[20%] hidden w-[35%] rotate-[-18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)] md:block"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: phonePlanner,
          alt: "Yugo live tracking screen",
          width: 580,
          height: 1130,
          className: "absolute left-1/2 top-[1%] z-10 w-[51%] -translate-x-1/2 drop-shadow-[0_28px_42px_rgba(15,15,15,0.16)]"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: liveTrackingPhone,
          alt: "Yugo route planner screen",
          width: 480,
          height: 960,
          className: "absolute right-[12%] top-[20%] hidden w-[35%] rotate-[18deg] opacity-95 drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)] md:block"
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
      className: "border-b border-border bg-background pt-36 pb-24 md:pt-44 md:pb-28",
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
                    className: "min-w-[220px] bg-primary px-6 py-3 text-base text-white shadow-[0_16px_34px_-20px_rgba(91,33,182,0.72)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_20px_42px_-20px_rgba(91,33,182,0.86)]",
                    onClick: () => {
                      window.location.hash = "download";
                    },
                    children: "Download App"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/how-it-works", className: "btn-secondary", children: "See How It Works" })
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border bg-background pt-32 pb-18 md:pt-40 md:pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x px-6 md:px-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-4xl font-bold text-slate-950 md:text-6xl", children: "The rider flow, operator view, and core product details in one place." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg leading-8 text-slate-600", children: "This page gathers the detailed product story so the landing page can stay focused while the actual system flow remains fully explained." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneStackShowcase, {}) })
  ] }) });
}
function ProblemStripSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border bg-[#f4f0ea] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid gap-8 px-6 md:px-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "Why it matters" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-end gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-6xl font-bold text-slate-950 md:text-7xl", children: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-semibold text-slate-950 md:text-3xl", children: "one fare flow across the trip" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm uppercase tracking-[0.22em] text-slate-500", children: "rider, conductor, operator" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-reveal": true, className: "reveal max-w-2xl text-lg leading-8 text-slate-600", children: "Remove the clutter. The product should read like a transport system, not a dashboard demo: clear boarding, predictable routing, and a single place where the trip makes sense." })
  ] }) });
}
function HowItWorksSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how", className: "section-pad border-b border-border bg-surface", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "How it works" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "You board. We charge. You leave." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-600", children: "The sequence should feel obvious at a glance. Use one visual center and let the story do the work instead of numbering each step like a spec sheet." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { "data-reveal": true, className: "reveal max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.22em] text-primary", children: "Boarding" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 text-3xl font-bold text-slate-950 md:text-4xl", children: "You board." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[15px] leading-7 text-slate-600", children: "The tap happens on the conductor device. No extra screens, no guessing, no long checkout flow at the door." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { "data-reveal": true, className: "reveal max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.22em] text-primary", children: "Fare" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 text-3xl font-bold text-slate-950 md:text-4xl", children: "We charge." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[15px] leading-7 text-slate-600", children: "The fare is signed, calculated, and settled from the trip context instead of from a static ticket assumption." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "order-first flex justify-center lg:order-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-reveal": true, className: "reveal", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneStackShowcase, {}) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10 lg:text-right", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { "data-reveal": true, className: "reveal ml-auto max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.22em] text-primary", children: "Exit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 text-3xl font-bold text-slate-950 md:text-4xl", children: "You leave." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[15px] leading-7 text-slate-600", children: "The receipt stays in the app. The trip closes cleanly and the next ride starts without repeating the same friction." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-reveal": true,
            className: "reveal ml-auto max-w-md rounded-3xl border border-border bg-[#f4f0ea] p-6 shadow-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.22em] text-slate-500", children: "Story arc" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-lg leading-8 text-slate-700", children: "One center piece, three moments, and no numbered boxes." })
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function FeaturesSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "section-pad border-b border-border bg-[#f4f0ea]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "The product" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Built for the actual transit workflow." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-600", children: "The product needs to be trustworthy, readable, and operationally useful. The design should communicate that directly." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-6 lg:grid-cols-3", children: featureItems.map((feature, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-reveal": true,
        className: "reveal rounded-2xl border border-border bg-surface p-8 shadow-sm",
        style: { transitionDelay: `${index * 60}ms` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(feature.icon, { className: "h-5 w-5", strokeWidth: 1.7 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 text-xl font-semibold text-slate-950", children: feature.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[15px] leading-7 text-slate-600", children: feature.body })
        ]
      },
      feature.title
    )) })
  ] }) });
}
function JourneySpotlightSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad border-b border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "Hero spotlight" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Make the journey planner the part people remember." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-600", children: "This is the clearest trust signal on the page. Put the route model in front of the rider and let the app explain the trip before they commit." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-reveal": true,
        className: "reveal mt-14 overflow-hidden rounded-[2rem] border border-border bg-[#f4f0ea] shadow-[0_20px_50px_-32px_rgba(15,15,15,0.2)]",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 px-6 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10 lg:py-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "order-2 lg:order-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: journeyPoints.map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "mt-1 h-5 w-5 shrink-0 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-700", children: point })
          ] }, point)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "order-1 lg:order-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-[1.75rem] border border-border bg-surface", children: [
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
                className: "absolute -bottom-8 right-5 hidden w-44 drop-shadow-xl sm:block md:w-56"
              }
            )
          ] }) })
        ] })
      }
    )
  ] }) });
}
function OperatorsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "operators", className: "section-pad border-b border-border bg-[#f4f0ea]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid items-center gap-16 lg:grid-cols-2", children: [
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-reveal": true, className: "reveal", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-3xl border border-border bg-surface shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref, className: "section-pad border-b border-border bg-surface", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "overline", children: "Built differently" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Reliability before theater." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-600", children: "Signed fare flows, offline verification, and a narrow operational surface. That is the whole story here." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid gap-8 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal rounded-3xl border border-border bg-[#f4f0ea] p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-5xl font-bold text-slate-950", children: [
          "<=",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: latency }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-2xl align-top", children: "ms" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-slate-600", children: "NFC tap end-to-end latency (p95)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal rounded-3xl border border-accent/20 bg-accent/[0.12] p-10", children: [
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
  const [platform, setPlatform] = reactExports.useState("android");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { id: "download", className: "bg-[#f2ede6] px-6 pt-18 pb-10 text-slate-600 md:px-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x border-b border-border pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-10 text-center lg:grid-cols-[1fr_auto] lg:text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-slate-950 md:text-6xl", children: "Your city. Your ride." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-6 max-w-2xl text-lg text-slate-600 lg:mx-0", children: "Available for Android. Built for Kathmandu Valley's pilot transit workflow with a cleaner rider and operator experience." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex flex-wrap justify-center gap-4 lg:justify-start", children: downloadActions.map(
          (action) => action.variant === "primary" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            RippleButton,
            {
              rippleColor: "rgba(255,255,255,0.35)",
              className: "min-w-[280px] bg-primary px-7 py-4 text-base text-white shadow-[0_18px_38px_-22px_rgba(91,33,182,0.74)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_22px_44px_-20px_rgba(91,33,182,0.88)]",
              onClick: () => {
                window.location.href = action.href;
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(action.icon, { className: "h-4 w-4" }),
                action.label
              ]
            },
            action.label
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: action.href, className: "btn-secondary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(action.icon, { className: "h-4 w-4" }),
            action.label
          ] }, action.label)
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden justify-self-end lg:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 flex justify-center lg:justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative inline-flex overflow-hidden rounded-full border border-border bg-surface p-1 shadow-[0_10px_28px_-18px_rgba(15,15,15,0.2)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary shadow-[0_10px_24px_-14px_rgba(91,33,182,0.9)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${platform === "android" ? "translate-x-0" : "translate-x-full"}`
            }
          ),
          ["android", "ios"].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": platform === item,
              onClick: () => setPlatform(item),
              className: `relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${platform === item ? "text-white" : "text-slate-500 hover:text-slate-950"}`,
              children: item === "android" ? "Android" : "iOS"
            },
            item
          ))
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[360px] w-[420px] overflow-hidden xl:h-[420px] xl:w-[500px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: platform === "android" ? phoneScreenAndroid : phoneScreen,
              alt: platform === "android" ? "Yugo Android home screen" : "Yugo home screen",
              width: 540,
              height: 1100,
              loading: "lazy",
              className: `absolute bottom-[-8px] w-[40%] drop-shadow-[0_24px_50px_rgba(15,15,15,0.16)] transition-all duration-500 ease-out ${platform === "android" ? "left-[2%] rotate-[-18deg] opacity-70 scale-95" : "left-[8%] rotate-[-14deg] opacity-70 scale-95"}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: platform === "android" ? phoneScreen : phoneScreenAndroid,
              alt: platform === "android" ? "Yugo home screen" : "Yugo Android home screen",
              width: 540,
              height: 1100,
              loading: "lazy",
              className: `absolute bottom-0 z-10 w-[58%] drop-shadow-[0_30px_64px_rgba(15,15,15,0.2)] transition-all duration-500 ease-out ${platform === "android" ? "left-1/2 -translate-x-1/2" : "right-[0%] rotate-[10deg]"}`
            }
          )
        ] })
      ] })
    ] }) }),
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
    /* @__PURE__ */ jsxRuntimeExports.jsx(JourneySpotlightSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollShowcase, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorksSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturesSection, {}),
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
      className: `fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-border/90 bg-background/92 shadow-sm backdrop-blur-md" : "border-transparent bg-background/80 backdrop-blur-sm"}`,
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
                className: "min-w-[188px] bg-primary text-white shadow-[0_16px_34px_-20px_rgba(91,33,182,0.7)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_20px_42px_-20px_rgba(91,33,182,0.82)]",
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
        open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 bg-background p-6 md:hidden", children: [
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
