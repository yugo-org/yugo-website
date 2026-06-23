import {
  type MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Check, Navigation, Radio, Route, Timer } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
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
    title: "Live Tracking",
    description: "The bus moves first, and the completed route follows it.",
  },
  {
    label: "03",
    title: "Arrived",
    description: "The full route is completed and visible on the map.",
  },
];

type RouteCoordinate = [number, number];

type SelectedRoute = {
  destinationName: string;
  name: string;
  originName: string;
  coordinates: RouteCoordinate[];
};

const ROUTE_PREFERRED_NAMES = [
  "Purano Bus Park-Thimi",
  "Purano Bus Park - Thimi",
  "Ratna Park-Lagankhel",
  "Ratna Park - Daksinkali",
];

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
  const segmentProgress =
    endRange === startRange ? 0 : (target - startRange) / (endRange - startRange);

  return [
    start[0] + (end[0] - start[0]) * segmentProgress,
    start[1] + (end[1] - start[1]) * segmentProgress,
  ] as RouteCoordinate;
}

function routeSegment(coordinates: RouteCoordinate[], progress: number) {
  if (!coordinates.length) return [];

  const ranges = cumulativeRanges(coordinates);
  const target = clamp(progress, 0, 1);
  const segment = coordinates.filter((_coordinate, index) => ranges[index] <= target);

  return [...segment, interpolateRoutePoint(coordinates, target)];
}

function routeEndpointNames(routeName: string) {
  const [from, to] = routeName.split(/\s*-\s*/).map((value) => value.trim());

  return {
    destinationName: from || "Start",
    originName: to || "End",
  };
}

function selectRoute(routeData: FeatureCollection): SelectedRoute | null {
  const lineFeatures = routeData.features.filter((feature): feature is LineFeature => {
    return feature.geometry?.type === "LineString" && feature.geometry.coordinates.length > 1;
  });

  if (!lineFeatures.length) return null;

  const selected =
    lineFeatures.find((feature) =>
      ROUTE_PREFERRED_NAMES.includes(feature.properties?.name ?? ""),
    ) ??
    lineFeatures[0] ??
    lineFeatures.reduce((best, current) =>
      current.geometry.coordinates.length > best.geometry.coordinates.length ? current : best,
    );

  const name = selected.properties?.name ?? "Selected route";
  const endpointNames = routeEndpointNames(name);

  return {
    ...endpointNames,
    name,
    coordinates: [...selected.geometry.coordinates].reverse(),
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
    `,
  });
}

function RouteStoryMap({
  route,
  scrollProgress,
}: {
  route: SelectedRoute;
  scrollProgress: MotionValue<number>;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const baseLineRef = useRef<Polyline | null>(null);
  const progressLineRef = useRef<Polyline | null>(null);
  const busMarkerRef = useRef<import("leaflet").Marker | null>(null);
  const [ready, setReady] = useState(false);

  const syncProgress = useCallback(
    (value: number) => {
      if (!busMarkerRef.current || !progressLineRef.current) return;

      const busProgress = clamp((value - 0.08) / 0.82, 0, 1);
      const completedCoordinates = routeSegment(route.coordinates, busProgress);

      const [lng, lat] = interpolateRoutePoint(route.coordinates, busProgress);
      const latLng: [number, number] = [lat, lng];
      const completedLatLngs = completedCoordinates.map(
        ([segmentLng, segmentLat]) => [segmentLat, segmentLng] as [number, number],
      );

      progressLineRef.current.setLatLngs(completedLatLngs);
      busMarkerRef.current.setLatLng(latLng);
      busMarkerRef.current.setOpacity(1);

      if (busProgress > 0.94 && baseLineRef.current) {
        mapInstanceRef.current?.fitBounds(baseLineRef.current.getBounds(), {
          animate: false,
          maxZoom: 13,
          padding: [56, 56],
        });
        return;
      }

      mapInstanceRef.current?.setView(latLng, 15, { animate: false });
    },
    [route.coordinates],
  );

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
      const lineOptions = {
        lineCap: "round",
        lineJoin: "round",
      } satisfies PathOptions;

      const baseLine = L.polyline(latLngs, {
        ...lineOptions,
        color: "#c4b5fd",
        opacity: 0.45,
        weight: 6,
      });

      const progressLine = L.polyline([latLngs[0]], {
        ...lineOptions,
        className: "yugo-story-route",
        color: "#7C3AED",
        opacity: 0.95,
        weight: 6,
      });

      baseLineRef.current = baseLine.addTo(map);
      progressLineRef.current = progressLine.addTo(map);
      map.setView(latLngs[0], 15);

      L.circleMarker(latLngs[0], {
        color: "#ffffff",
        fillColor: "#f4b63f",
        fillOpacity: 1,
        interactive: false,
        radius: 6,
        weight: 3,
      }).addTo(map);

      L.circleMarker(latLngs[latLngs.length - 1], {
        color: "#ffffff",
        fillColor: "#16a34a",
        fillOpacity: 1,
        interactive: false,
        radius: 6,
        weight: 3,
      }).addTo(map);

      busMarkerRef.current = L.marker(latLngs[0], {
        icon: createBusIcon(L),
        keyboard: false,
        interactive: false,
        zIndexOffset: 1000,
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

  useEffect(() => {
    syncProgress(scrollProgress.get());
  }, [ready, scrollProgress, syncProgress]);

  return (
    <div className="relative mx-auto h-[60vh] w-full max-w-165 overflow-hidden rounded-4xl border border-border bg-[#f4f0ea] shadow-sm">
      <div ref={mapRef} className="absolute inset-0" aria-label="Kathmandu Valley route map" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(249,248,247,0.08),rgba(249,248,247,0.02)_32%,rgba(249,248,247,0.1))]" />
      <div className="pointer-events-none absolute inset-x-5 top-2 z-1000 flex items-center justify-between gap-4 rounded-2xl border border-border bg-white/90 px-4 py-3 text-slate-900 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-0">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              From
            </p>
            <p className="mt-1 truncate text-sm font-semibold">{route.originName}</p>
          </div>
          <span className="text-sm font-medium text-slate-400">to</span>
          <div className="min-w-0 text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              To
            </p>
            <p className="mt-1 truncate text-sm font-semibold">{route.destinationName}</p>
          </div>
        </div>
      </div>
      {!ready ? (
        <div className="absolute inset-0 z-1001 flex items-center justify-center text-sm font-medium text-slate-500">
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

  const routeDraw: MotionValue<number> = useTransform(scrollYProgress, [0.08, 0.9], [0, 1]);
  const infoOpacity = useTransform(scrollYProgress, [0.34, 0.46], [0, 1]);
  const arrivedOpacity = useTransform(scrollYProgress, [0.78, 0.92], [0, 1]);
  const infoY = useTransform(infoOpacity, [0, 1], [24, 0]);
  const arrivedScale = useTransform(arrivedOpacity, [0, 1], [0.96, 1]);

  if (!route) {
    return (
      <section ref={sectionRef} className="border-b border-border bg-background">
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

        <div className="sticky top-24 hidden h-screen items-center justify-center lg:flex">
          <div className="relative w-full">
            <RouteStoryMap route={route} scrollProgress={scrollYProgress} />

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
          <RouteStoryMap route={route} scrollProgress={scrollYProgress} />
          <div className="mt-6 space-y-3">
            <motion.div className="h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-primary"
                style={{ scaleX: routeDraw }}
              />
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
