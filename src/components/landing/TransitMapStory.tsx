import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check, Navigation, Radio, Route, Timer } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { Map as LeafletMap, PathOptions, Polyline } from "leaflet";

const ROUTE_DATA_URL = "/routes/public-transport-routes.geojson";

const storySteps = [
  {
    label: "01",
    title: "Start Your Journey",
    description: "The route comes from the same network data that powers the planner.",
  },
  {
    label: "02",
    title: "Route Discovery",
    description: "Yugo picks one real route and frames it against the map.",
  },
  {
    label: "03",
    title: "Live Tracking",
    description: "The bus marker moves along the selected line as you scroll.",
  },
  {
    label: "04",
    title: "Approaching Destination",
    description: "ETA and distance shift as the trip advances.",
  },
  {
    label: "05",
    title: "Arrived",
    description: "The trip closes cleanly when the route completes.",
  },
];

type RouteCoordinate = [number, number];

type SelectedRoute = {
  name: string;
  coordinates: RouteCoordinate[];
};

type LineFeature = Feature<Geometry> & {
  geometry: {
    type: "LineString";
    coordinates: RouteCoordinate[];
  };
  properties?: {
    name?: string;
    ref?: string;
  };
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function sampleIndices(length: number, count: number) {
  if (length <= 1) return [0];
  if (length <= count) return Array.from({ length }, (_, index) => index);

  const indices = Array.from({ length: count }, (_, index) =>
    Math.round((index * (length - 1)) / (count - 1)),
  );

  return Array.from(new Set(indices));
}

function cumulativeRanges(items: RouteCoordinate[]) {
  const distances = items.reduce<number[]>((acc, point, index) => {
    if (index === 0) return [0];
    const previous = items[index - 1];
    const distance = Math.hypot(point[0] - previous[0], point[1] - previous[1]);
    acc.push(acc[index - 1] + distance);
    return acc;
  }, []);

  const total = distances[distances.length - 1] || 1;
  return distances.map((distance) => distance / total);
}

function interpolateRoutePoint(coordinates: RouteCoordinate[], progress: number) {
  if (!coordinates.length) return [0, 0] as RouteCoordinate;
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
    start[1] + (end[1] - start[1]) * segmentProgress,
  ] as RouteCoordinate;
}

function selectRoute(routeData: FeatureCollection): SelectedRoute | null {
  const lineFeatures = routeData.features.filter((feature): feature is LineFeature => {
    return feature.geometry?.type === "LineString" && feature.geometry.coordinates.length > 1;
  });

  if (!lineFeatures.length) return null;

  const selected = lineFeatures.reduce((best, current) =>
    current.geometry.coordinates.length > best.geometry.coordinates.length ? current : best,
  );

  return {
    name: selected.properties?.name ?? "Selected route",
    coordinates: selected.geometry.coordinates,
  };
}

function useSelectedRoute() {
  const [route, setRoute] = useState<SelectedRoute | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadRoute() {
      try {
        const response = await fetch(ROUTE_DATA_URL);
        if (!response.ok) return;

        const data = (await response.json()) as FeatureCollection;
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

function createBusIcon(L: typeof import("leaflet")) {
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
    `,
  });
}

function RouteStoryMap({
  route,
  progress,
}: {
  route: SelectedRoute;
  progress: ReturnType<typeof useTransform<number, number>>;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const routeLineRef = useRef<Polyline | null>(null);
  const routePathRef = useRef<SVGPathElement | null>(null);
  const busMarkerRef = useRef<import("leaflet").Marker | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!mapRef.current) return;

    let mounted = true;
    let resizeObserver: ResizeObserver | undefined;

    async function setupMap() {
      const L = await import("leaflet");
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
        zoomControl: false,
      });

      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
        keepBuffer: 6,
        maxZoom: 19,
        updateWhenIdle: true,
        updateWhenZooming: false,
      }).addTo(map);

      const latLngs = route.coordinates.map(([lng, lat]) => [lat, lng] as [number, number]);
      const line = L.polyline(latLngs, {
        className: "yugo-story-route",
        color: "#7C3AED",
        lineCap: "round",
        lineJoin: "round",
        opacity: 0.95,
        weight: 6,
      } satisfies PathOptions);

      routeLineRef.current = line.addTo(map);
      map.fitBounds(line.getBounds(), { padding: [24, 24], maxZoom: 18 });

      busMarkerRef.current = L.marker(latLngs[0], {
        icon: createBusIcon(L),
        keyboard: false,
        interactive: false,
      }).addTo(map);

      window.setTimeout(() => map.invalidateSize({ debounceMoveend: true }), 0);
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize({ debounceMoveend: true });
      });
      resizeObserver.observe(mapRef.current);

      const path = mapRef.current.querySelector<SVGPathElement>("path.yugo-story-route");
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

  const syncProgress = (value: number) => {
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

  useEffect(() => {
    syncProgress(progress.get());
  }, [progress, ready]);

  return (
    <div className="relative h-[82vh] overflow-hidden rounded-4xl border border-border bg-[#f4f0ea] shadow-sm">
      <div ref={mapRef} className="absolute inset-0" aria-label="Kathmandu Valley route map" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(249,248,247,0.08),rgba(249,248,247,0.02)_32%,rgba(249,248,247,0.1))]" />
      <div className="pointer-events-none absolute inset-x-5 top-5 z-20 flex items-center justify-between gap-4 rounded-2xl border border-border bg-white/82 px-4 py-3 text-slate-900 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">Live route</p>
          <p className="truncate text-sm font-semibold">{route.name}</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-emerald-400/12 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          <Radio className="h-3.5 w-3.5" />
          Live
        </div>
      </div>
      {!ready ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-sm font-medium text-slate-500">
          Loading route story
        </div>
      ) : null}
    </div>
  );
}

export function TransitMapStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const route = useSelectedRoute();
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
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

  const busScale = useSpring(useTransform(busTravel, [0, 1], [0.96, 1]), {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  if (!route) {
    return (
      <section className="border-b border-border bg-background">
        <div className="container-x px-6 py-20 md:px-12">
          <p className="text-sm font-medium text-slate-500">Loading route story</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="border-b border-border bg-background">
      <div className="container-x grid items-start gap-10 px-6 md:px-12 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="relative z-10">
          {storySteps.map((step) => (
            <article key={step.title} className="flex min-h-screen items-center py-24">
              <div className="max-w-md">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                  {step.label}
                </p>
                <h2 className="mt-5 font-display text-5xl font-bold text-slate-950 md:text-6xl">
                  {step.title}
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="sticky top-24 hidden h-screen items-center lg:flex">
          <div className="relative w-full">
            <RouteStoryMap route={route} progress={scrollYProgress} />

            <motion.div
              className="pointer-events-none absolute right-8 bottom-8 grid w-72 gap-3"
              style={{ opacity: infoOpacity, y: infoY }}
            >
              {[
                { icon: Timer, label: "ETA", value: "8 minutes" },
                { icon: Navigation, label: "Distance Remaining", value: "3.2 km" },
                { icon: Route, label: "Current Route", value: route.name },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border bg-white/85 px-4 py-3 text-slate-900 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.32)] backdrop-blur-xl"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="pointer-events-none absolute left-8 bottom-8 rounded-2xl border border-emerald-300/30 bg-emerald-300/12 px-5 py-4 text-emerald-950 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.25)] backdrop-blur-xl"
              style={{ opacity: arrivedOpacity, scale: reduceMotion ? 1 : arrivedScale }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300 text-[#07111f]">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Arrived Successfully</p>
                  <p className="text-xs text-emerald-900/70">Route reached</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="lg:hidden">
          <RouteStoryMap route={route} progress={scrollYProgress} />
          <div className="mt-6 space-y-3">
            <motion.div className="h-2 overflow-hidden rounded-full bg-muted">
              <motion.div className="h-full rounded-full bg-primary" style={{ scaleX: routeDraw }} />
            </motion.div>
            <p className="text-sm text-slate-600">
              Live tracking, ETA updates, and arrival confirmation are shown on the same route map.
            </p>
          </div>
          <motion.div
            className="mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-300/12 px-5 py-4 text-emerald-950 shadow-sm"
            style={{ opacity: arrivedOpacity, scale: reduceMotion ? 1 : arrivedScale }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300 text-[#07111f]">
                <Check className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Arrived Successfully</p>
                <p className="text-xs text-emerald-900/70">Route reached</p>
              </div>
            </div>
          </motion.div>
          <motion.div className="mt-4 grid gap-3" style={{ opacity: infoOpacity, y: infoY }}>
            {[
              { icon: Timer, label: "ETA", value: "8 minutes" },
              { icon: Navigation, label: "Distance Remaining", value: "3.2 km" },
              { icon: Route, label: "Current Route", value: route.name },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-surface px-4 py-3 text-slate-900 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
