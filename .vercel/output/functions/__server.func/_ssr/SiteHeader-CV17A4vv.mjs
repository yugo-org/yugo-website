import { r as reactExports, j as jsxRuntimeExports, R as React } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { A as ArrowRight, M as Menu, X, R as Radio, T as Timer, N as Navigation, a as Route, C as Check, S as ShieldCheck, b as MapPin, D as Download, G as Github } from "../_libs/lucide-react.mjs";
import { u as useReducedMotion, a as useScroll, b as useTransform, c as useSpring, m as motion } from "../_libs/framer-motion.mjs";
const adminDashboard = "/assets/admin-dashboard-BnfC1zw7.jpg";
const liveTrackingPhone = "/assets/phone-live-tracking-BVTKDm3y.png";
const phoneScreen = "/assets/phone-screen-BprIGz92.png";
const phoneScreenAndroid = "/assets/phone-screen-android-DKTHHuxg.png";
const phonePlanner = "/assets/route-planner-CoGHWelo.png";
const qrNfcPhone = "/assets/qr-nfc-screen-Bif8VQW9.png";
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
function BrandLogo({
  className,
  alt = "Yugo"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo-full.svg", alt, className });
}
const ROUTE_DATA_URL = "/routes/public-transport-routes.geojson";
const ROUTE_COLORS = ["#6d28d9", "#b45309", "#d59f0f", "#2563eb", "#0f766e"];
function featureColor(feature) {
  const ref = feature?.properties?.ref;
  const seed = typeof ref === "string" ? ref.charCodeAt(0) : 0;
  return ROUTE_COLORS[seed % ROUTE_COLORS.length];
}
function routeStyle(feature) {
  return {
    color: featureColor(feature),
    lineCap: "round",
    lineJoin: "round",
    className: "yugo-route-path",
    opacity: 0.88,
    weight: 4
  };
}
function bindRouteLabel(feature, layer) {
  const name = feature.properties?.name;
  if (typeof name !== "string" || !("bindTooltip" in layer)) return;
  layer.bindTooltip(name, {
    direction: "top",
    opacity: 0.92,
    sticky: true
  });
}
function RouteGeoJsonMap() {
  const mapRef = reactExports.useRef(null);
  const wrapperRef = reactExports.useRef(null);
  const [loadState, setLoadState] = reactExports.useState("loading");
  const fitTimeoutRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!mapRef.current) return;
    let mounted = true;
    let mapCleanup;
    let resizeObserver;
    async function renderMap() {
      try {
        const [L, response] = await Promise.all([import("../_libs/leaflet.mjs").then(function(n) {
          return n.l;
        }), fetch(ROUTE_DATA_URL)]);
        if (!mounted || !mapRef.current) return;
        if (!response.ok) {
          setLoadState("error");
          return;
        }
        const routeData = await response.json();
        const map = L.map(mapRef.current, {
          attributionControl: true,
          center: [27.6742, 85.33719],
          boxZoom: false,
          doubleClickZoom: false,
          dragging: false,
          keyboard: false,
          inertia: false,
          scrollWheelZoom: false,
          touchZoom: false,
          zoom: 12,
          zoomControl: false
        });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap",
          keepBuffer: 8,
          maxZoom: 19,
          updateWhenIdle: true,
          updateWhenZooming: false
        }).addTo(map);
        const routeLayer = L.geoJSON(routeData, {
          onEachFeature: bindRouteLabel,
          pointToLayer: (_feature, latlng) => L.circleMarker(latlng, {
            color: "#ffffff",
            fillColor: "#6d28d9",
            fillOpacity: 0.92,
            radius: 5,
            weight: 2
          }),
          style: routeStyle
        }).addTo(map);
        const bounds = routeLayer.getBounds();
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [0, 0], maxZoom: 21 });
          fitTimeoutRef.current = window.setTimeout(() => {
            if (!mounted) return;
            map.setZoom(Math.min(map.getZoom() + 3, 21));
          }, 0);
        }
        resizeObserver = new ResizeObserver(() => {
          map.invalidateSize({ debounceMoveend: true });
        });
        resizeObserver.observe(mapRef.current);
        mapCleanup = () => map.remove();
        setLoadState("ready");
      } catch (error) {
        console.error("Route map failed to render", error);
        if (mounted) setLoadState("error");
      }
    }
    void renderMap();
    return () => {
      mounted = false;
      if (fitTimeoutRef.current !== null) {
        window.clearTimeout(fitTimeoutRef.current);
      }
      resizeObserver?.disconnect();
      mapCleanup?.();
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: wrapperRef, className: "relative h-full min-h-110 sm:min-h-130", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: mapRef, className: "absolute inset-0 z-0", "aria-label": "Kathmandu Valley route map" }),
    loadState !== "ready" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-20 flex items-center justify-center bg-transparent text-sm font-medium text-slate-500", children: loadState === "loading" ? "Loading route map" : "Route map unavailable" }) : null
  ] });
}
const stops = [
  { name: "Gongabu Bus Park", x: 178, y: 126 },
  { name: "Balaju", x: 230, y: 188 },
  { name: "Sorhakhutte", x: 314, y: 234 },
  { name: "Lainchaur", x: 392, y: 284 },
  { name: "Putalisadak", x: 486, y: 334 },
  { name: "New Baneshwor", x: 570, y: 404 },
  { name: "Koteshwor", x: 662, y: 458 },
  { name: "Suryabinayak", x: 770, y: 532 }
];
const storySteps = [
  {
    label: "01",
    title: "Start Your Journey",
    description: "Your trip begins at Gongabu Bus Park."
  },
  {
    label: "02",
    title: "Route Discovery",
    description: "Yugo identifies the best route."
  },
  {
    label: "03",
    title: "Live Tracking",
    description: "Follow your bus in real time."
  },
  {
    label: "04",
    title: "Approaching Destination",
    description: "Receive accurate ETA updates."
  },
  {
    label: "05",
    title: "Arrived",
    description: "Reach your destination with confidence."
  }
];
const particles = [
  { x: 132, y: 112, d: 0 },
  { x: 740, y: 118, d: 0.4 },
  { x: 525, y: 165, d: 0.9 },
  { x: 284, y: 512, d: 1.2 },
  { x: 832, y: 382, d: 1.6 },
  { x: 106, y: 418, d: 2.1 },
  { x: 638, y: 562, d: 2.4 }
];
function routePathFromStops(items) {
  return items.reduce((path, stop, index) => {
    if (index === 0) return `M ${stop.x} ${stop.y}`;
    const previous = items[index - 1];
    const midX = (previous.x + stop.x) / 2;
    return `${path} C ${midX} ${previous.y}, ${midX} ${stop.y}, ${stop.x} ${stop.y}`;
  }, "");
}
function cumulativeRanges(items) {
  const distances = items.reduce((acc, stop, index) => {
    if (index === 0) return [0];
    const previous = items[index - 1];
    const distance = Math.hypot(stop.x - previous.x, stop.y - previous.y);
    acc.push(acc[index - 1] + distance);
    return acc;
  }, []);
  const total = distances[distances.length - 1] || 1;
  return distances.map((distance) => distance / total);
}
function TransitNetwork() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { opacity: "0.36", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M 68 156 C 210 104, 338 156, 464 112 S 712 96, 838 168",
        fill: "none",
        stroke: "#94A3B8",
        strokeWidth: "1"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M 84 484 C 226 410, 310 430, 442 386 S 690 306, 824 244",
        fill: "none",
        stroke: "#94A3B8",
        strokeWidth: "1"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M 138 72 C 192 260, 188 404, 278 578",
        fill: "none",
        stroke: "#475569",
        strokeWidth: "1"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M 424 66 C 386 220, 438 360, 404 570",
        fill: "none",
        stroke: "#475569",
        strokeWidth: "1"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M 728 60 C 636 198, 722 372, 662 590",
        fill: "none",
        stroke: "#475569",
        strokeWidth: "1"
      }
    ),
    [
      [120, 184],
      [244, 124],
      [374, 166],
      [516, 144],
      [682, 156],
      [786, 244],
      [162, 462],
      [344, 428],
      [520, 388],
      [732, 322]
    ].map(([x, y]) => /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: "3", fill: "#64748B" }, `${x}-${y}`))
  ] });
}
function StopNode({ stop, active }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.circle,
      {
        cx: stop.x,
        cy: stop.y,
        r: active ? 15 : 9,
        fill: active ? "rgba(124,58,237,0.28)" : "rgba(148,163,184,0.16)",
        animate: active ? { scale: [1, 1.3, 1], opacity: [0.8, 0.35, 0.8] } : void 0,
        transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        style: { transformOrigin: `${stop.x}px ${stop.y}px` }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "circle",
      {
        cx: stop.x,
        cy: stop.y,
        r: "5.5",
        fill: active ? "#A78BFA" : "#CBD5E1",
        stroke: "#0B1020",
        strokeWidth: "2"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: stop.x + 12, y: stop.y - 10, fill: "#E2E8F0", fontSize: "12", fontWeight: "600", children: stop.name })
  ] });
}
function TransitMapStory() {
  const sectionRef = reactExports.useRef(null);
  const reduceMotion = useReducedMotion();
  const routePath = reactExports.useMemo(() => routePathFromStops(stops), []);
  const routeRanges = reactExports.useMemo(() => cumulativeRanges(stops), []);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });
  const routeDraw = useTransform(scrollYProgress, [0.12, 0.42, 0.92], [0, 0.42, 1]);
  const busTravel = useTransform(scrollYProgress, [0.34, 0.72, 0.95], [0, 0.72, 1]);
  const busOpacity = useTransform(scrollYProgress, [0.28, 0.36], [0, 1]);
  const infoOpacity = useTransform(scrollYProgress, [0.66, 0.74], [0, 1]);
  const arrivedOpacity = useTransform(scrollYProgress, [0.88, 0.96], [0, 1]);
  const routeAheadOpacity = useTransform(scrollYProgress, [0.12, 0.42], [0, 0.35]);
  const routeGlowOpacity = useTransform(scrollYProgress, [0.86, 0.96], [0.55, 1]);
  const infoY = useTransform(infoOpacity, [0, 1], [24, 0]);
  const arrivedScale = useTransform(arrivedOpacity, [0, 1], [0.96, 1]);
  const busX = useSpring(useTransform(busTravel, routeRanges, stops.map((stop) => stop.x)), {
    stiffness: 90,
    damping: 24,
    mass: 0.35
  });
  const busY = useSpring(useTransform(busTravel, routeRanges, stops.map((stop) => stop.y)), {
    stiffness: 90,
    damping: 24,
    mass: 0.35
  });
  const cameraX = useSpring(
    useTransform(scrollYProgress, [0, 0.24, 0.5, 0.74, 1], [64, 28, -42, -116, -186]),
    { stiffness: 70, damping: 24, mass: 0.5 }
  );
  const cameraY = useSpring(
    useTransform(scrollYProgress, [0, 0.24, 0.5, 0.74, 1], [44, 22, -18, -68, -112]),
    { stiffness: 70, damping: 24, mass: 0.5 }
  );
  const cameraScale = useSpring(
    useTransform(scrollYProgress, [0, 0.24, 0.5, 0.74, 1], [1.14, 1.08, 1.03, 1.05, 1.12]),
    { stiffness: 70, damping: 24, mass: 0.5 }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: sectionRef, className: "relative border-b border-border bg-[#070B1A]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid items-start gap-10 px-6 md:px-12 lg:grid-cols-[0.78fr_1.22fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: storySteps.map((step) => /* @__PURE__ */ jsxRuntimeExports.jsx("article", { className: "flex min-h-screen items-center py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.28em] text-violet-300", children: step.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-5 font-display text-5xl font-bold text-white md:text-6xl", children: step.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg leading-8 text-slate-300", children: step.description })
    ] }) }, step.title)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 hidden h-screen items-center lg:flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[82vh] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#080D22] shadow-[0_40px_100px_-46px_rgba(0,0,0,0.85)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(124,58,237,0.26),transparent_34%),radial-gradient(circle_at_78%_78%,rgba(20,184,166,0.16),transparent_36%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-8 top-8 z-10 flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-5 py-4 text-white shadow-2xl backdrop-blur-xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.22em] text-slate-400", children: "Live route" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm font-semibold", children: "Gongabu Bus Park to Suryabinayak" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-full bg-emerald-400/12 px-3 py-1.5 text-xs font-semibold text-emerald-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-3.5 w-3.5" }),
          "Live"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "absolute inset-0",
          style: {
            x: reduceMotion ? 0 : cameraX,
            y: reduceMotion ? 0 : cameraY,
            scale: reduceMotion ? 1 : cameraScale
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 900 620", className: "h-full w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: "route-glow", x: "-35%", y: "-35%", width: "170%", height: "170%", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "7", result: "blur" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("feMerge", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "blur" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "SourceGraphic" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "route-gradient", x1: "0", y1: "0", x2: "1", y2: "1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { stopColor: "#A78BFA" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.5", stopColor: "#7C3AED" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#14B8A6" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "900", height: "620", fill: "transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TransitNetwork, {}),
            particles.map((particle) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.circle,
              {
                cx: particle.x,
                cy: particle.y,
                r: "2",
                fill: "#C4B5FD",
                initial: { opacity: 0.18, y: 0 },
                animate: { opacity: [0.16, 0.72, 0.16], y: [-8, 8, -8] },
                transition: {
                  duration: 4.8,
                  delay: particle.d,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              },
              `${particle.x}-${particle.y}`
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: routePath,
                fill: "none",
                stroke: "#4338CA",
                strokeWidth: "9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                opacity: routeAheadOpacity
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: routePath,
                fill: "none",
                stroke: "url(#route-gradient)",
                strokeWidth: "10",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                pathLength: routeDraw,
                opacity: routeGlowOpacity,
                filter: "url(#route-glow)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: routePath,
                fill: "none",
                stroke: "#EDE9FE",
                strokeWidth: "3",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                pathLength: routeDraw,
                opacity: "0.78"
              }
            ),
            stops.map((stop, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              StopNode,
              {
                stop,
                active: index === 0 || index === stops.length - 1
              },
              stop.name
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.g, { style: { x: busX, y: busY, opacity: busOpacity }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { r: "18", fill: "rgba(124,58,237,0.24)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { r: "12", fill: "#7C3AED", stroke: "#EDE9FE", strokeWidth: "2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M -5 -5 H 5 C 7 -5 8 -3 8 -1 V 6 H 5 V 9 H 2 V 6 H -2 V 9 H -5 V 6 H -8 V -1 C -8 -3 -7 -5 -5 -5 Z",
                  fill: "white"
                }
              )
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "absolute right-8 bottom-8 grid w-72 gap-3",
          style: { opacity: infoOpacity, y: infoY },
          children: [
            { icon: Timer, label: "ETA", value: "8 minutes" },
            { icon: Navigation, label: "Distance Remaining", value: "3.2 km" },
            { icon: Route, label: "Current Stop", value: "Koteshwor" }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white shadow-2xl backdrop-blur-xl",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-4 w-4 text-violet-200" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.18em] text-slate-400", children: item.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm font-semibold", children: item.value })
                ] })
              ] })
            },
            item.label
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "absolute left-8 bottom-8 rounded-2xl border border-emerald-300/20 bg-emerald-300/12 px-5 py-4 text-emerald-100 shadow-2xl backdrop-blur-xl",
          style: { opacity: arrivedOpacity, scale: arrivedScale },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300 text-[#07111f]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "Arrived Successfully" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-100/70", children: "Suryabinayak reached" })
            ] })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl border border-white/10 bg-[#080D22] p-5 text-white shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "Gongabu Bus Park to Suryabinayak" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 h-2 overflow-hidden rounded-full bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "h-full rounded-full bg-violet-500", style: { scaleX: routeDraw } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-slate-300", children: "Live tracking, ETA updates, and arrival confirmation are shown as the route progresses." })
    ] }) })
  ] }) });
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
function PhoneStackShowcase({ variant = "trio" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative w-full ${variant === "quad" ? "h-108 max-w-210 sm:h-130 lg:h-145" : "h-100 max-w-190 sm:h-125 lg:h-140"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-[10%] h-28 bg-[radial-gradient(ellipse_at_center,rgba(91,33,182,0.14),transparent_72%)]" }),
        variant === "quad" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 top-[3%] bottom-0 flex items-start justify-center gap-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: liveTrackingPhone,
              alt: "Yugo live tracking screen",
              width: 480,
              height: 960,
              className: "z-10 mt-4 w-[40%] max-w-88 translate-x-5 rotate-[-7deg] opacity-95 drop-shadow-[0_28px_48px_rgba(15,15,15,0.15)]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: phoneScreen,
              alt: "Yugo home screen",
              width: 540,
              height: 1100,
              className: "z-20 w-[43%] max-w-92 -translate-x-5 rotate-[2deg] drop-shadow-[0_34px_58px_rgba(15,15,15,0.19)]"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 top-[6%] bottom-0", children: [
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
      ]
    }
  );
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
                    className: "min-w-55 bg-primary px-6 py-3 text-base text-white shadow-[0_16px_34px_-20px_rgba(91,33,182,0.72)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_20px_42px_-20px_rgba(91,33,182,0.86)]",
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "order-first flex justify-center lg:order-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-reveal": true, className: "reveal", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneStackShowcase, {}) }) }),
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Make the journey planner the part people remember." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-600", children: "This is the clearest trust signal on the page. Put the route model in front of the rider and let the app explain the trip before they commit." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-reveal": true, className: "reveal mt-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4 pt-2", children: journeyPoints.map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-2 text-accent", children: "✓" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-700", children: point })
      ] }, point)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RouteGeoJsonMap, {})
    ] }) })
  ] }) });
}
function OperatorsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "operators", className: "section-pad border-b border-border bg-[#f4f0ea]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid items-center gap-16 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal", children: [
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal rounded-3xl border border-accent/20 bg-accent/12 p-10", children: [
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
              className: "min-w-70 bg-primary px-7 py-4 text-base text-white shadow-[0_18px_38px_-22px_rgba(91,33,182,0.74)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_22px_44px_-20px_rgba(91,33,182,0.88)]",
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden justify-self-end lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-95 w-105 xl:h-112 xl:w-125", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: phoneScreenAndroid,
            alt: "Yugo Android home screen",
            width: 540,
            height: 1100,
            loading: "lazy",
            className: "absolute bottom-2 left-[18%] w-[42%] rotate-[-13deg] opacity-72 drop-shadow-[0_22px_44px_rgba(15,15,15,0.14)]"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: phoneScreen,
            alt: "Yugo iOS home screen",
            width: 540,
            height: 1100,
            loading: "lazy",
            className: "absolute bottom-0 right-[12%] z-10 w-[55%] rotate-[4deg] drop-shadow-[0_30px_64px_rgba(15,15,15,0.2)]"
          }
        )
      ] }) })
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
    /* @__PURE__ */ jsxRuntimeExports.jsx(TransitMapStory, {}),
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
