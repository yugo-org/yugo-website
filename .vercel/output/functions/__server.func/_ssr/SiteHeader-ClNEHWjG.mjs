import { r as reactExports, j as jsxRuntimeExports, R as React } from "../_libs/react.mjs";
import { L as Lenis } from "../_libs/lenis.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { D as Download, G as Github, A as ArrowRight, M as Menu, X, S as ShieldCheck, a as MapPin, R as Route } from "../_libs/lucide-react.mjs";
import { u as useScroll, a as useMotionValueEvent, m as motion } from "../_libs/framer-motion.mjs";
const liveTrackingPhone = "/assets/phone-live-tracking-BVTKDm3y.png";
const phoneScreen = "/assets/phone-screen-BprIGz92.png";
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
const navLinks = [{ label: "How It Works", href: "/how-it-works" }];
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
const downloadActions = [
  {
    label: "Google Play - Download",
    href: "https://github.com/mesubash",
    icon: Download,
    variant: "primary"
  },
  {
    label: "View on GitHub",
    href: "https://github.com/mesubash",
    icon: Github,
    variant: "secondary"
  }
];
const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Download", href: downloadActions[0].href }
    ]
  },
  {
    heading: "For Operators",
    links: [{ label: "Dashboard", href: "/how-it-works#operators" }]
  }
];
const phoneScreenAndroid = "/assets/phone-screen-android-DKTHHuxg.png";
function BrandLogo({
  className,
  alt = "Yugo"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo-full.svg", alt, className });
}
function SiteFooter() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-[#f2ede6] px-6 pt-18 pb-10 text-slate-600 md:px-12", children: [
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 text-sm", children: column.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: link.href,
            className: "relative inline-flex text-slate-500 transition-colors hover:text-slate-950 focus-visible:text-slate-950 focus-visible:outline-none after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:opacity-0 after:transition-all after:duration-200 hover:after:scale-x-100 hover:after:opacity-70 focus-visible:after:scale-x-100 focus-visible:after:opacity-100",
            children: link.label
          }
        ) }, link.label)) })
      ] }, column.heading))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x mt-14 flex flex-col justify-between gap-3 border-t border-[#ddd5ea] pt-8 text-xs text-slate-500 sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "© 2025 Yugo · Kathmandu, Nepal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-social ", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://yugoo.online", className: "underline hover:text-primary", children: "yugoo.online" }) })
    ] })
  ] });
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
          zoomControl: false,
          zoomSnap: 0.25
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
            map.setZoom(Math.min(map.getZoom() + 4.25, 21));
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: wrapperRef,
      className: "relative h-full min-h-110 overflow-hidden rounded-4xl border border-border bg-[#f4f0ea] shadow-sm sm:min-h-140 lg:min-h-160",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: mapRef, className: "absolute inset-0 z-0", "aria-label": "Kathmandu Valley route map" }),
        loadState !== "ready" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-20 flex items-center justify-center bg-transparent text-sm font-medium text-slate-500", children: loadState === "loading" ? "Loading route map" : "Route map unavailable" }) : null
      ]
    }
  );
}
const ROUTE_DATA_URL = "/routes/public-transport-routes.geojson";
const storySteps = [
  {
    label: "01",
    title: "Start Your Journey",
    description: "The route comes from the same network data that powers the planner.",
    image: phonePlanner,
    imageAlt: "Yugo route planner screen",
    accent: "#7C3AED"
  },
  {
    label: "02",
    title: "Choose How To Ride",
    description: "Tap, route, and fare context stay visible before the trip begins.",
    image: qrNfcPhone,
    imageAlt: "Yugo tap to ride screen",
    accent: "#F4B63F"
  },
  {
    label: "03",
    title: "Live Tracking",
    description: "The bus moves first, and the completed route follows it.",
    image: liveTrackingPhone,
    imageAlt: "Yugo live tracking screen",
    accent: "#16A34A"
  },
  {
    label: "04",
    title: "Stay In Sync",
    description: "The app keeps the active trip readable while the map carries the route.",
    image: phoneScreen,
    imageAlt: "Yugo home screen",
    accent: "#2563EB"
  },
  {
    label: "05",
    title: "Arrived",
    description: "The full route is completed and visible on the map.",
    image: phoneScreenAndroid,
    imageAlt: "Yugo Android screen",
    accent: "#EC4899"
  }
];
const ROUTE_PREFERRED_NAMES = [
  // "Purano Bus Park-Thimi",
  "Purano Bus Park - Thimi",
  "Ratna Park-Lagankhel",
  "Ratna Park - Daksinkali"
];
function useLenisScroll(enabled) {
  reactExports.useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({
      lerp: 0.06,
      smoothWheel: true,
      touchMultiplier: 0.72,
      wheelMultiplier: 0.42
    });
    let frameId = 0;
    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [enabled]);
}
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
function routeSegment(coordinates, progress) {
  if (!coordinates.length) return [];
  const ranges = cumulativeRanges(coordinates);
  const target = clamp(progress, 0, 1);
  const segment = coordinates.filter((_coordinate, index) => ranges[index] <= target);
  return [...segment, interpolateRoutePoint(coordinates, target)];
}
function smoothStep(value) {
  const target = clamp(value, 0, 1);
  return target * target * (3 - 2 * target);
}
function mapRange(value, inputStart, inputEnd, outputStart, outputEnd) {
  const progress = smoothStep((value - inputStart) / (inputEnd - inputStart));
  return outputStart + (outputEnd - outputStart) * progress;
}
function storyScrollToBusProgress(value) {
  const progress = clamp(value, 0, 1);
  const stepSize = 1 / storySteps.length;
  if (progress < stepSize) return mapRange(progress, 0, stepSize, 0, 0.06);
  if (progress < stepSize * 2) return mapRange(progress, stepSize, stepSize * 2, 0.06, 0.14);
  if (progress < stepSize * 3) return mapRange(progress, stepSize * 2, stepSize * 3, 0.14, 0.76);
  if (progress < stepSize * 4) return mapRange(progress, stepSize * 3, stepSize * 4, 0.76, 0.92);
  return mapRange(progress, stepSize * 4, 1, 0.92, 1);
}
function routeEndpointNames(routeName) {
  const [from, to] = routeName.split(/\s*-\s*/).map((value) => value.trim());
  return {
    destinationName: from || "Start",
    originName: to || "End"
  };
}
function selectRoute(routeData) {
  const lineFeatures = routeData.features.filter((feature) => {
    return feature.geometry?.type === "LineString" && feature.geometry.coordinates.length > 1;
  });
  if (!lineFeatures.length) return null;
  const selected = lineFeatures.find(
    (feature) => ROUTE_PREFERRED_NAMES.includes(feature.properties?.name ?? "")
  ) ?? lineFeatures[0] ?? lineFeatures.reduce(
    (best, current) => current.geometry.coordinates.length > best.geometry.coordinates.length ? current : best
  );
  const name = selected.properties?.name ?? "Selected route";
  const endpointNames = routeEndpointNames(name);
  return {
    ...endpointNames,
    name,
    coordinates: [...selected.geometry.coordinates].reverse()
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
    iconAnchor: [16, 16],
    iconSize: [32, 32],
    html: `
      <div style="
        width:32px;
        height:32px;
        display:flex;
        align-items:center;
        justify-content:center;
        border-radius:9999px;
        background:#ffffff;
        border:2px solid #7C3AED;
        box-shadow:0 10px 24px rgba(91,33,182,0.22), 0 0 0 8px rgba(124,58,237,0.12);
      ">
        <img src="/bus.svg" alt="" style="width:19px;height:19px;display:block;" />
      </div>
    `
  });
}
function OrbitPhoneCard({ activeIndex, index }) {
  const step = storySteps[index];
  const offset = index - activeIndex;
  const position = offset === 0 ? {
    filter: "blur(0px)",
    height: "78vh",
    opacity: 0.98,
    transform: "translate3d(-50%, -50%, 0) scale(1)",
    width: "39vh",
    zIndex: 40
  } : offset === -1 ? {
    filter: "blur(3px)",
    height: "28vh",
    opacity: 0.32,
    transform: "translate3d(calc(-50% - 22vh), calc(-50% - 3vh), 0) scale(0.78)",
    width: "14vh",
    zIndex: 16
  } : offset === 1 ? {
    filter: "blur(3px)",
    height: "28vh",
    opacity: 0.32,
    transform: "translate3d(calc(-50% + 22vh), calc(-50% - 2vh), 0) scale(0.78)",
    width: "14vh",
    zIndex: 16
  } : Math.abs(offset) === 2 ? {
    filter: "blur(4.5px)",
    height: "24vh",
    opacity: 0.18,
    transform: `translate3d(calc(-50% + ${offset < 0 ? "-6vh" : "7vh"}), calc(-50% - 23vh), 0) scale(0.66)`,
    width: "12vh",
    zIndex: 10
  } : {
    filter: "blur(7px)",
    height: "20vh",
    opacity: 0,
    transform: "translate3d(-50%, calc(-50% + 26vh), 0) scale(0.5)",
    width: "10vh",
    zIndex: 0
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      animate: position,
      className: "absolute top-[73%] left-1/2",
      initial: false,
      transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.img,
        {
          src: step.image,
          alt: step.imageAlt,
          className: "block h-full w-full object-contain",
          draggable: false,
          style: {
            filter: "drop-shadow(0 28px 54px rgba(15,23,42,0.2))"
          }
        }
      )
    }
  );
}
function PhoneOrbitLayer({ activeIndex }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-y-0 left-0 z-650 hidden w-[47%] overflow-hidden lg:block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#f9f8f7]/42 backdrop-blur-[1.5px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-y-0 right-0 w-28 bg-linear-to-r from-transparent to-[#f9f8f7]/76" }),
      storySteps.map((step, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrbitPhoneCard, { activeIndex, index }, step.title))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 z-600 hidden overflow-hidden lg:hidden", children: storySteps.map((step, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(MobileOrbitPhone, { image: step.image, index }, step.title)) })
  ] });
}
function MobileOrbitPhone({ image }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.img,
    {
      src: image,
      alt: "",
      className: "absolute right-[-14%] bottom-[8%] h-[48vh] max-h-110 opacity-0 blur-[1px]",
      draggable: false
    }
  );
}
function StepTextStack({ activeIndex }) {
  const sectionRefs = reactExports.useRef([]);
  const outerRefs = reactExports.useRef([]);
  const innerRefs = reactExports.useRef([]);
  const activeIndexRef = reactExports.useRef(-1);
  const requestedActiveIndexRef = reactExports.useRef(activeIndex);
  const gsapRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    let mounted = true;
    async function loadGsap() {
      const { default: gsap } = await import("../_libs/gsap.mjs");
      if (!mounted) return;
      gsapRef.current = gsap;
      gsap.set(sectionRefs.current, { autoAlpha: 0, zIndex: 0 });
      gsap.set(outerRefs.current, { yPercent: 100 });
      gsap.set(innerRefs.current, { yPercent: -100 });
      activeIndexRef.current = -1;
      applyStack(requestedActiveIndexRef.current);
    }
    void loadGsap();
    return () => {
      mounted = false;
      gsapRef.current = null;
    };
  }, []);
  reactExports.useEffect(() => {
    requestedActiveIndexRef.current = activeIndex;
    applyStack(activeIndex);
  }, [activeIndex]);
  function applyStack(nextIndex) {
    const gsap = gsapRef.current;
    if (!gsap) return;
    const targetIndex = Math.min(storySteps.length - 1, Math.max(0, nextIndex));
    if (targetIndex === activeIndexRef.current) return;
    const previousIndex = activeIndexRef.current;
    const direction = previousIndex < 0 || targetIndex > previousIndex ? 1 : -1;
    activeIndexRef.current = targetIndex;
    const currentSection = sectionRefs.current[targetIndex];
    const currentOuter = outerRefs.current[targetIndex];
    const currentInner = innerRefs.current[targetIndex];
    if (!currentSection || !currentOuter || !currentInner) return;
    const timeline = gsap.timeline({
      defaults: {
        duration: 1.05,
        ease: "power3.inOut"
      }
    });
    if (previousIndex >= 0) {
      const previousSection = sectionRefs.current[previousIndex];
      const previousOuter = outerRefs.current[previousIndex];
      const previousInner = innerRefs.current[previousIndex];
      if (previousSection && previousOuter && previousInner) {
        gsap.set(previousSection, { zIndex: 1 });
        timeline.to(previousOuter, { yPercent: -100 * direction }, 0).to(previousInner, { yPercent: 100 * direction }, 0).set(previousSection, { autoAlpha: 0, zIndex: 0 });
      }
    }
    gsap.set(currentSection, { autoAlpha: 1, zIndex: 2 });
    timeline.fromTo(currentOuter, { yPercent: 100 * direction }, { yPercent: 0 }, 0).fromTo(currentInner, { yPercent: -100 * direction }, { yPercent: 0 }, 0).fromTo(
      currentInner.querySelectorAll("[data-step-item]"),
      {
        autoAlpha: 0,
        y: 64 * direction
      },
      {
        autoAlpha: 1,
        duration: 0.82,
        ease: "power2.out",
        stagger: 0.08,
        y: 0
      },
      0.16
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-18 flex h-[calc(100svh-4.5rem)] w-full items-start pt-[8vh] lg:w-[43vw] lg:max-w-none lg:pl-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-[34vh] min-h-68 w-full max-w-132 overflow-hidden", children: storySteps.map((step, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "article",
    {
      ref: (element) => {
        sectionRefs.current[index] = element;
      },
      className: "invisible absolute inset-0 flex items-center opacity-0",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: (element) => {
            outerRefs.current[index] = element;
          },
          className: "w-full overflow-hidden",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: (element) => {
                innerRefs.current[index] = element;
              },
              className: "w-full py-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-step-item": true, className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-full", style: { background: step.accent } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.28em] text-primary", children: step.label })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    "data-step-item": true,
                    className: "mt-5 max-w-[11ch] font-display text-4xl font-bold leading-[0.95] text-slate-950 sm:text-5xl md:text-6xl lg:text-6xl xl:text-[4.8rem]",
                    children: step.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-step-item": true,
                    className: "mt-6 max-w-md text-base leading-8 text-slate-600 md:text-lg md:leading-8",
                    children: step.description
                  }
                )
              ]
            }
          )
        }
      )
    },
    step.title
  )) }) });
}
function RouteStoryMap({
  activeIndex,
  route,
  scrollProgress
}) {
  const mapRef = reactExports.useRef(null);
  const mapInstanceRef = reactExports.useRef(null);
  const baseLineRef = reactExports.useRef(null);
  const progressLineRef = reactExports.useRef(null);
  const busMarkerRef = reactExports.useRef(null);
  const [ready, setReady] = reactExports.useState(false);
  const focusRoutePoint = reactExports.useCallback((latLng) => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.setView(latLng, 15, {
      animate: true,
      duration: 0.38,
      easeLinearity: 0.25,
      noMoveStart: true
    });
    const mapWidth = map.getSize().x;
    if (mapWidth >= 1024) {
      map.panBy([-mapWidth * 0.24, 0], {
        animate: true,
        duration: 0.38,
        easeLinearity: 0.25,
        noMoveStart: true
      });
    }
  }, []);
  const syncProgress = reactExports.useCallback(
    (value) => {
      if (!busMarkerRef.current || !progressLineRef.current) return;
      const busProgress = storyScrollToBusProgress(value);
      const completedCoordinates = routeSegment(route.coordinates, busProgress);
      const [lng, lat] = interpolateRoutePoint(route.coordinates, busProgress);
      const latLng = [lat, lng];
      const completedLatLngs = completedCoordinates.map(
        ([segmentLng, segmentLat]) => [segmentLat, segmentLng]
      );
      progressLineRef.current.setLatLngs(completedLatLngs);
      busMarkerRef.current.setLatLng(latLng);
      busMarkerRef.current.setOpacity(1);
      focusRoutePoint(latLng);
    },
    [focusRoutePoint, route.coordinates]
  );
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
      const lineOptions = {
        lineCap: "round",
        lineJoin: "round"
      };
      const baseLine = L.polyline(latLngs, {
        ...lineOptions,
        color: "#c4b5fd",
        opacity: 0.45,
        weight: 6
      });
      const progressLine = L.polyline([latLngs[0]], {
        ...lineOptions,
        className: "yugo-story-route",
        color: "#7C3AED",
        opacity: 0.95,
        weight: 6
      });
      baseLineRef.current = baseLine.addTo(map);
      progressLineRef.current = progressLine.addTo(map);
      map.setView(latLngs[0], 15, { animate: false });
      L.circleMarker(latLngs[0], {
        color: "#ffffff",
        fillColor: "#f4b63f",
        fillOpacity: 1,
        interactive: false,
        radius: 6,
        weight: 3
      }).addTo(map);
      L.circleMarker(latLngs[latLngs.length - 1], {
        color: "#ffffff",
        fillColor: "#16a34a",
        fillOpacity: 1,
        interactive: false,
        radius: 6,
        weight: 3
      }).addTo(map);
      busMarkerRef.current = L.marker(latLngs[0], {
        icon: createBusIcon(L),
        keyboard: false,
        interactive: false,
        zIndexOffset: 1e3
      }).addTo(map);
      window.setTimeout(() => map.invalidateSize({ debounceMoveend: true }), 0);
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize({ debounceMoveend: true });
      });
      resizeObserver.observe(mapRef.current);
      syncProgress(scrollProgress.get());
      setReady(true);
    }
    void setupMap();
    return () => {
      mounted = false;
      resizeObserver?.disconnect();
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      baseLineRef.current = null;
      progressLineRef.current = null;
      busMarkerRef.current = null;
    };
  }, [route, scrollProgress, syncProgress]);
  useMotionValueEvent(scrollProgress, "change", (value) => {
    syncProgress(value);
  });
  reactExports.useEffect(() => {
    syncProgress(scrollProgress.get());
  }, [ready, scrollProgress, syncProgress]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[calc(100svh-4.5rem)] min-h-0 w-full overflow-hidden bg-[#f4f0ea] lg:min-h-170", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: mapRef, className: "absolute inset-0", "aria-label": "Kathmandu Valley route map" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(249,248,247,0.22),rgba(249,248,247,0.1)_42%,rgba(249,248,247,0.24))] lg:bg-[linear-gradient(90deg,rgba(249,248,247,0.96),rgba(249,248,247,0.78)_39%,rgba(249,248,247,0.08)_54%,rgba(249,248,247,0)_72%),linear-gradient(180deg,rgba(249,248,247,0.06),rgba(249,248,247,0.02)_42%,rgba(249,248,247,0.12))]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 z-500 w-full bg-[#f9f8f7]/34 backdrop-blur-[1.5px] lg:w-[47%] lg:bg-[#f9f8f7]/78 lg:backdrop-blur-sm" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOrbitLayer, { activeIndex }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute top-5 left-1/2 z-1000 hidden max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-white/75 bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-[0_16px_44px_-30px_rgba(15,23,42,0.48)] backdrop-blur-xl sm:flex sm:px-5 sm:py-3 lg:left-[73.5%]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-28 truncate sm:max-w-36", children: route.destinationName }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base text-slate-400", children: "→" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-28 truncate sm:max-w-36", children: route.originName })
    ] }),
    !ready ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-1001 flex items-center justify-center text-sm font-medium text-slate-500", children: "Loading route story" }) : null
  ] });
}
function TransitMapStory() {
  const sectionRef = reactExports.useRef(null);
  const route = useSelectedRoute();
  const [activeStep, setActiveStep] = reactExports.useState(0);
  useLenisScroll(Boolean(route));
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const nextStep = Math.min(
      storySteps.length - 1,
      Math.max(0, Math.floor(value * storySteps.length))
    );
    setActiveStep((currentStep) => currentStep === nextStep ? currentStep : nextStep);
  });
  if (!route) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: sectionRef, className: "border-b border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x px-6 py-20 md:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-slate-500", children: "Loading route story" }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref: sectionRef, className: "relative border-b border-border bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-18 h-[calc(100svh-4.5rem)] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RouteStoryMap, { activeIndex: activeStep, route, scrollProgress: scrollYProgress }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "relative z-700 -mt-[calc(100svh-4.5rem)] px-6 md:px-12",
        style: { minHeight: `${storySteps.length * 135}vh` },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(StepTextStack, { activeIndex: activeStep })
      }
    )
  ] });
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
              className: "absolute left-[2%] top-[27%] block w-[38%] rotate-[-16deg] opacity-92 drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] sm:left-[7%] sm:w-[36%] md:left-[12%] md:top-[20%] md:w-[35%] md:rotate-[-18deg] md:opacity-95 md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: phonePlanner,
              alt: "Yugo live tracking screen",
              width: 580,
              height: 1130,
              className: "absolute left-1/2 top-[6%] z-10 w-[58%] -translate-x-1/2 drop-shadow-[0_24px_38px_rgba(15,15,15,0.15)] sm:top-[3%] sm:w-[54%] md:top-[1%] md:w-[51%] md:drop-shadow-[0_28px_42px_rgba(15,15,15,0.16)]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: liveTrackingPhone,
              alt: "Yugo route planner screen",
              width: 480,
              height: 960,
              className: "absolute top-[27%] right-[2%] block w-[38%] rotate-16 opacity-92 drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] sm:right-[7%] sm:w-[36%] md:top-[20%] md:right-[12%] md:w-[35%] md:rotate-18 md:opacity-95 md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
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
                      window.location.href = downloadActions[0].href;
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad border-b border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-bold text-slate-950 md:text-5xl", children: "Make the journey planner the part people remember." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-600", children: "This is the clearest trust signal on the page. Put the route model in front of the rider and let the app explain the trip before they commit." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-12 space-y-4", children: journeyPoints.map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-2 text-accent", children: "✓" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-700", children: point })
      ] }, point)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-reveal": true, className: "reveal lg:w-full lg:max-w-215 lg:justify-self-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RouteGeoJsonMap, {}) })
  ] }) }) });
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-reveal": true, className: "reveal rounded-3xl border border-none bg-[#f4f0ea] p-10", children: [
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
function LandingPageSections() {
  useReveal();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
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
    /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturesSection, {}),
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: downloadActions[0].href, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: downloadActions[0].href,
                onClick: () => setOpen(false),
                className: "btn-primary mt-4 w-fit",
                children: "Download App"
              }
            )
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
