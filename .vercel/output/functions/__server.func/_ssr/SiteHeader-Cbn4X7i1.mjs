import { r as reactExports, j as jsxRuntimeExports, R as React } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { A as ArrowRight, M as Menu, X, T as Timer, N as Navigation, R as Route, C as Check, S as ShieldCheck, a as MapPin, D as Download, G as Github, b as Radio } from "../_libs/lucide-react.mjs";
import { u as useReducedMotion, a as useScroll, b as useTransform, c as useSpring, m as motion, d as useMotionValueEvent } from "../_libs/framer-motion.mjs";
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none absolute inset-0 bg-linear-to-b from-white/12 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100" }),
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
const ROUTE_DATA_URL$1 = "/routes/public-transport-routes.geojson";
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
        }), fetch(ROUTE_DATA_URL$1)]);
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
const ROUTE_DATA_URL = "/routes/public-transport-routes.geojson";
const storySteps = [
  {
    label: "01",
    title: "Start Your Journey",
    description: "The route comes from the same network data that powers the planner."
  },
  {
    label: "02",
    title: "Route Discovery",
    description: "Yugo picks one real route and frames it against the map."
  },
  {
    label: "03",
    title: "Live Tracking",
    description: "The bus marker moves along the selected line as you scroll."
  },
  {
    label: "04",
    title: "Approaching Destination",
    description: "ETA and distance shift as the trip advances."
  },
  {
    label: "05",
    title: "Arrived",
    description: "The trip closes cleanly when the route completes."
  }
];
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function cumulativeRanges(items) {
  const distances = items.reduce((acc, point, index) => {
    if (index === 0) return [0];
    const previous = items[index - 1];
    const distance = Math.hypot(point[0] - previous[0], point[1] - previous[1]);
    acc.push(acc[index - 1] + distance);
    return acc;
  }, []);
  const total = distances[distances.length - 1] || 1;
  return distances.map((distance) => distance / total);
}
function interpolateRoutePoint(coordinates, progress) {
  if (!coordinates.length) return [0, 0];
  if (coordinates.length === 1) return coordinates[0];
  const ranges = cumulativeRanges(coordinates);
  const target = clamp(progress, 0, 1);
  let index = 0;
  while (index < ranges.length - 1 && target > ranges[index + 1]) index += 1;
  const start = coordinates[index];
  const end = coordinates[Math.min(index + 1, coordinates.length - 1)];
  const startRange = ranges[index];
  const endRange = ranges[Math.min(index + 1, ranges.length - 1)] || 1;
  const segmentProgress = endRange === startRange ? 0 : (target - startRange) / (endRange - startRange);
  return [
    start[0] + (end[0] - start[0]) * segmentProgress,
    start[1] + (end[1] - start[1]) * segmentProgress
  ];
}
function selectRoute(routeData) {
  const lineFeatures = routeData.features.filter((feature) => {
    return feature.geometry?.type === "LineString" && feature.geometry.coordinates.length > 1;
  });
  if (!lineFeatures.length) return null;
  const selected = lineFeatures.reduce(
    (best, current) => current.geometry.coordinates.length > best.geometry.coordinates.length ? current : best
  );
  return {
    name: selected.properties?.name ?? "Selected route",
    coordinates: selected.geometry.coordinates
  };
}
function useSelectedRoute() {
  const [route, setRoute] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let mounted = true;
    async function loadRoute() {
      try {
        const response = await fetch(ROUTE_DATA_URL);
        if (!response.ok) return;
        const data = await response.json();
        const selected = selectRoute(data);
        if (mounted) setRoute(selected);
      } catch (error) {
        console.error("Route story failed to load", error);
      }
    }
    void loadRoute();
    return () => {
      mounted = false;
    };
  }, []);
  return route;
}
function createBusIcon(L) {
  return L.divIcon({
    className: "",
    iconAnchor: [18, 18],
    iconSize: [36, 36],
    html: `
      <div style="
        width:36px;
        height:36px;
        display:flex;
        align-items:center;
        justify-content:center;
        border-radius:9999px;
        background:rgba(124,58,237,0.16);
        box-shadow:0 0 0 10px rgba(124,58,237,0.06);
      ">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="5" width="20" height="16" rx="4" fill="#7C3AED" stroke="#F5F3FF" stroke-width="1.6"/>
          <rect x="7" y="8" width="14" height="6" rx="1.5" fill="white" opacity="0.9"/>
          <circle cx="9" cy="21" r="2" fill="#111827"/>
          <circle cx="19" cy="21" r="2" fill="#111827"/>
        </svg>
      </div>
    `
  });
}
function RouteStoryMap({
  route,
  progress
}) {
  const mapRef = reactExports.useRef(null);
  const mapInstanceRef = reactExports.useRef(null);
  const routeLineRef = reactExports.useRef(null);
  const routePathRef = reactExports.useRef(null);
  const busMarkerRef = reactExports.useRef(null);
  const [ready, setReady] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!mapRef.current) return;
    let mounted = true;
    let resizeObserver;
    async function setupMap() {
      const L = await import("../_libs/leaflet.mjs").then(function(n) {
        return n.l;
      });
      if (!mounted || !mapRef.current) return;
      const map = L.map(mapRef.current, {
        attributionControl: true,
        boxZoom: false,
        doubleClickZoom: false,
        dragging: false,
        inertia: false,
        keyboard: false,
        scrollWheelZoom: false,
        touchZoom: false,
        zoom: 12,
        zoomControl: false
      });
      mapInstanceRef.current = map;
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
        keepBuffer: 6,
        maxZoom: 19,
        updateWhenIdle: true,
        updateWhenZooming: false
      }).addTo(map);
      const latLngs = route.coordinates.map(([lng, lat]) => [lat, lng]);
      const line = L.polyline(latLngs, {
        className: "yugo-story-route",
        color: "#7C3AED",
        lineCap: "round",
        lineJoin: "round",
        opacity: 0.95,
        weight: 6
      });
      routeLineRef.current = line.addTo(map);
      map.fitBounds(line.getBounds(), { padding: [24, 24], maxZoom: 18 });
      busMarkerRef.current = L.marker(latLngs[0], {
        icon: createBusIcon(L),
        keyboard: false,
        interactive: false
      }).addTo(map);
      window.setTimeout(() => map.invalidateSize({ debounceMoveend: true }), 0);
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize({ debounceMoveend: true });
      });
      resizeObserver.observe(mapRef.current);
      const path = mapRef.current.querySelector("path.yugo-story-route");
      if (path) {
        routePathRef.current = path;
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length} ${length}`;
        path.style.strokeDashoffset = `${length}`;
      }
      setReady(true);
    }
    void setupMap();
    return () => {
      mounted = false;
      resizeObserver?.disconnect();
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      routeLineRef.current = null;
      routePathRef.current = null;
      busMarkerRef.current = null;
    };
  }, [route]);
  const syncProgress = (value) => {
    if (!routePathRef.current || !busMarkerRef.current) return;
    const drawProgress = clamp((value - 0.12) / 0.8, 0, 1);
    const busProgress = clamp((value - 0.26) / 0.68, 0, 1);
    const path = routePathRef.current;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = `${length * (1 - drawProgress)}`;
    const [lng, lat] = interpolateRoutePoint(route.coordinates, busProgress);
    busMarkerRef.current.setLatLng([lat, lng]);
    busMarkerRef.current.setOpacity(busProgress > 0.02 ? 1 : 0);
  };
  useMotionValueEvent(progress, "change", (value) => {
    syncProgress(value);
  });
  reactExports.useEffect(() => {
    syncProgress(progress.get());
  }, [progress, ready]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[82vh] overflow-hidden rounded-4xl border border-border bg-[#f4f0ea] shadow-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: mapRef, className: "absolute inset-0", "aria-label": "Kathmandu Valley route map" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(249,248,247,0.08),rgba(249,248,247,0.02)_32%,rgba(249,248,247,0.1))]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-x-5 top-5 z-20 flex items-center justify-between gap-4 rounded-2xl border border-border bg-white/82 px-4 py-3 text-slate-900 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)] backdrop-blur-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.22em] text-slate-500", children: "Live route" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-semibold", children: route.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-full bg-emerald-400/12 px-3 py-1.5 text-xs font-semibold text-emerald-700", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-3.5 w-3.5" }),
        "Live"
      ] })
    ] }),
    !ready ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-10 flex items-center justify-center text-sm font-medium text-slate-500", children: "Loading route story" }) : null
  ] });
}
function TransitMapStory() {
  const sectionRef = reactExports.useRef(null);
  const route = useSelectedRoute();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });
  const routeDraw = useTransform(scrollYProgress, [0.12, 0.42, 0.92], [0, 0.42, 1]);
  const busTravel = useTransform(scrollYProgress, [0.34, 0.72, 0.95], [0, 0.72, 1]);
  useTransform(scrollYProgress, [0.28, 0.36], [0, 1]);
  const infoOpacity = useTransform(scrollYProgress, [0.66, 0.74], [0, 1]);
  const arrivedOpacity = useTransform(scrollYProgress, [0.88, 0.96], [0, 1]);
  useTransform(scrollYProgress, [0.12, 0.42], [0, 0.35]);
  useTransform(scrollYProgress, [0.86, 0.96], [0.55, 1]);
  const infoY = useTransform(infoOpacity, [0, 1], [24, 0]);
  const arrivedScale = useTransform(arrivedOpacity, [0, 1], [0.96, 1]);
  useSpring(useTransform(busTravel, [0, 1], [0.96, 1]), {
    stiffness: 90,
    damping: 24,
    mass: 0.35
  });
  if (!route) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x px-6 py-20 md:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-slate-500", children: "Loading route story" }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: sectionRef, className: "border-b border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid items-start gap-10 px-6 md:px-12 lg:grid-cols-[0.78fr_1.22fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: storySteps.map((step) => /* @__PURE__ */ jsxRuntimeExports.jsx("article", { className: "flex min-h-screen items-center py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.28em] text-primary", children: step.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-5 font-display text-5xl font-bold text-slate-950 md:text-6xl", children: step.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg leading-8 text-slate-600", children: step.description })
    ] }) }, step.title)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-24 hidden h-screen items-center lg:flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RouteStoryMap, { route, progress: scrollYProgress }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "pointer-events-none absolute right-8 bottom-8 grid w-72 gap-3",
          style: { opacity: infoOpacity, y: infoY },
          children: [
            { icon: Timer, label: "ETA", value: "8 minutes" },
            { icon: Navigation, label: "Distance Remaining", value: "3.2 km" },
            { icon: Route, label: "Current Route", value: route.name }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-2xl border border-border bg-white/85 px-4 py-3 text-slate-900 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.32)] backdrop-blur-xl",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.18em] text-slate-500", children: item.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm font-semibold text-slate-900", children: item.value })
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
          className: "pointer-events-none absolute left-8 bottom-8 rounded-2xl border border-emerald-300/30 bg-emerald-300/12 px-5 py-4 text-emerald-950 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.25)] backdrop-blur-xl",
          style: { opacity: arrivedOpacity, scale: reduceMotion ? 1 : arrivedScale },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300 text-[#07111f]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "Arrived Successfully" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-900/70", children: "Route reached" })
            ] })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RouteStoryMap, { route, progress: scrollYProgress }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "h-2 overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "h-full rounded-full bg-primary", style: { scaleX: routeDraw } }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-600", children: "Live tracking, ETA updates, and arrival confirmation are shown on the same route map." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-300/12 px-5 py-4 text-emerald-950 shadow-sm",
          style: { opacity: arrivedOpacity, scale: reduceMotion ? 1 : arrivedScale },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300 text-[#07111f]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "Arrived Successfully" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-900/70", children: "Route reached" })
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "mt-4 grid gap-3", style: { opacity: infoOpacity, y: infoY }, children: [
        { icon: Timer, label: "ETA", value: "8 minutes" },
        { icon: Navigation, label: "Distance Remaining", value: "3.2 km" },
        { icon: Route, label: "Current Route", value: route.name }
      ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-2xl border border-border bg-surface px-4 py-3 text-slate-900 shadow-sm",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.18em] text-slate-500", children: item.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm font-semibold text-slate-900", children: item.value })
            ] })
          ] })
        },
        item.label
      )) })
    ] })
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
              className: "z-20 w-[43%] max-w-92 -translate-x-5 rotate-2 drop-shadow-[0_34px_58px_rgba(15,15,15,0.19)]"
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
              className: "absolute right-[12%] top-[20%] hidden w-[35%] rotate-18 opacity-95 drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)] md:block"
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
                className: "relative text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:text-slate-950 focus-visible:outline-none after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:opacity-0 after:transition-all after:duration-200 hover:after:scale-x-100 hover:after:opacity-70 focus-visible:after:scale-x-100 focus-visible:after:opacity-100",
                children: link.label
              },
              link.href
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#download", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              RippleButton,
              {
                rippleColor: "rgba(255,255,255,0.32)",
                className: "min-w-47 bg-primary text-white shadow-[0_16px_34px_-20px_rgba(91,33,182,0.7)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_20px_42px_-20px_rgba(91,33,182,0.82)]",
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
