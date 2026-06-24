import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Lenis from "lenis";
import { useCallback, useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

import liveTrackingPhone from "@/assets/phone-live-tracking.png";
import phoneScreen from "@/assets/phone-screen.png";
import phoneScreenAndroid from "@/assets/phone-screen-android.png";
import phonePlanner from "@/assets/route-planner.png";
import qrNfcPhone from "@/assets/qr-nfc-screen.png";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { Map as LeafletMap, PathOptions, Polyline } from "leaflet";

const ROUTE_DATA_URL = "/routes/public-transport-routes.geojson";

const storySteps = [
  {
    label: "01",
    title: "Start Your Journey",
    description: "The route comes from the same network data that powers the planner.",
    image: phonePlanner,
    imageAlt: "Yugo route planner screen",
    accent: "#7C3AED",
  },
  {
    label: "02",
    title: "Choose How To Ride",
    description: "Tap, route, and fare context stay visible before the trip begins.",
    image: qrNfcPhone,
    imageAlt: "Yugo tap to ride screen",
    accent: "#F4B63F",
  },
  {
    label: "03",
    title: "Live Tracking",
    description: "The bus moves first, and the completed route follows it.",
    image: liveTrackingPhone,
    imageAlt: "Yugo live tracking screen",
    accent: "#16A34A",
  },
  {
    label: "04",
    title: "Stay In Sync",
    description: "The app keeps the active trip readable while the map carries the route.",
    image: phoneScreen,
    imageAlt: "Yugo home screen",
    accent: "#2563EB",
  },
  {
    label: "05",
    title: "Arrived",
    description: "The full route is completed and visible on the map.",
    image: phoneScreenAndroid,
    imageAlt: "Yugo Android screen",
    accent: "#EC4899",
  },
];

const ORBIT_STEP = 360 / storySteps.length;

type RouteCoordinate = [number, number];

type SelectedRoute = {
  destinationName: string;
  name: string;
  originName: string;
  coordinates: RouteCoordinate[];
};

const ROUTE_PREFERRED_NAMES = [
  // "Purano Bus Park-Thimi",
  "Purano Bus Park - Thimi",
  "Ratna Park-Lagankhel",
  "Ratna Park - Daksinkali",
];

function useLenisScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const lenis = new Lenis({
      lerp: 0.06,
      smoothWheel: true,
      touchMultiplier: 0.72,
      wheelMultiplier: 0.42,
    });
    let frameId = 0;

    function raf(time: number) {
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

function smoothStep(value: number) {
  const target = clamp(value, 0, 1);
  return target * target * (3 - 2 * target);
}

function mapRange(
  value: number,
  inputStart: number,
  inputEnd: number,
  outputStart: number,
  outputEnd: number,
) {
  const progress = smoothStep((value - inputStart) / (inputEnd - inputStart));
  return outputStart + (outputEnd - outputStart) * progress;
}

function storyScrollToBusProgress(value: number) {
  const progress = clamp(value, 0, 1);
  const stepSize = 1 / storySteps.length;

  if (progress < stepSize) return mapRange(progress, 0, stepSize, 0, 0.06);
  if (progress < stepSize * 2) return mapRange(progress, stepSize, stepSize * 2, 0.06, 0.14);
  if (progress < stepSize * 3) return mapRange(progress, stepSize * 2, stepSize * 3, 0.14, 0.76);
  if (progress < stepSize * 4) return mapRange(progress, stepSize * 3, stepSize * 4, 0.76, 0.92);

  return mapRange(progress, stepSize * 4, 1, 0.92, 1);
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

function shortestDelta(a: number, b: number) {
  return ((((a - b) % 360) + 540) % 360) - 180;
}

function OrbitPhoneCard({ index, rotation }: { index: number; rotation: MotionValue<number> }) {
  const step = storySteps[index];
  const baseAngle = index * ORBIT_STEP;
  const theta = useTransform(rotation, (value) => (((baseAngle + value) % 360) + 360) % 360);
  const delta = useTransform(theta, (value) => shortestDelta(value, 180));
  const absDelta = useTransform(delta, Math.abs);

  const translate = useTransform(theta, (value) => {
    const radians = (value * Math.PI) / 180;
    const radius = 44;
    return `translate3d(calc(${Math.cos(radians) * radius}vh), calc(${
      Math.sin(radians) * radius
    }vh), 0)`;
  });

  const onLeftArc = useTransform(theta, (value) => (value > 70 && value < 290 ? 1 : 0));
  const baseOpacity = useTransform(absDelta, [0, 45, 85, 125, 180], [0.92, 0.72, 0.42, 0.2, 0]);
  const opacity = useTransform([baseOpacity, onLeftArc], ([base, visible]) => base * visible);
  const scale = useTransform(absDelta, [0, 55, 105, 160], [1, 0.72, 0.48, 0.36]);
  const blur = useTransform(absDelta, [0, 55, 105, 160], [0.1, 2.8, 7, 11]);
  const filter = useTransform(blur, (value) => `blur(${value}px)`);
  const height = useTransform(absDelta, [0, 55, 105, 160], [38, 34, 28, 24]);
  const ratio = useTransform(absDelta, [0, 38, 78], [1.62, 1.28, 0.72]);
  const width = useTransform([height, ratio], ([cardHeight, cardRatio]) => cardHeight * cardRatio);
  const zIndex = useTransform(absDelta, (value) => {
    if (value < 28) return 30;
    if (value < 80) return 20;
    return 10;
  });
  const shadow = useTransform(absDelta, [0, 72, 130], [0.2, 0.1, 0.04]);

  return (
    <motion.div
      className="absolute top-[61%] left-[111%]"
      style={{ filter, opacity, transform: translate, zIndex }}
    >
      <motion.div
        className="relative overflow-hidden rounded-[1.7rem] bg-white/18"
        style={{
          boxShadow: useTransform(shadow, (value) => `0 28px 54px rgba(15,23,42,${value})`),
          height: useTransform(height, (value) => `${value}vh`),
          scale,
          width: useTransform(width, (value) => `${value}vh`),
          x: "-50%",
          y: "-50%",
        }}
      >
        <img
          src={step.image}
          alt={step.imageAlt}
          className="absolute top-1/2 left-1/2 h-[150%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-contain"
          draggable={false}
        />
      </motion.div>
    </motion.div>
  );
}

function PhoneOrbitLayer({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const rawRotation = useTransform(
    scrollProgress,
    [0, 1],
    [180, 180 - storySteps.length * ORBIT_STEP],
  );
  const rotation = useSpring(rawRotation, {
    damping: 24,
    mass: 0.9,
    stiffness: 82,
  });

  return (
    <>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[650] hidden w-[47%] overflow-hidden lg:block">
        <div className="absolute inset-0 bg-[#f9f8f7]/42 backdrop-blur-[1.5px]" />
        <div className="absolute inset-y-0 right-0 w-28 bg-linear-to-r from-transparent to-[#f9f8f7]/76" />
        {storySteps.map((step, index) => (
          <OrbitPhoneCard key={step.title} index={index} rotation={rotation} />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-600 overflow-hidden lg:hidden">
        {storySteps.map((step, index) => (
          <MobileOrbitPhone
            key={step.title}
            image={step.image}
            index={index}
            scrollProgress={scrollProgress}
          />
        ))}
      </div>
    </>
  );
}

function MobileOrbitPhone({
  image,
  index,
  scrollProgress,
}: {
  image: string;
  index: number;
  scrollProgress: MotionValue<number>;
}) {
  const stepStart = index / storySteps.length;
  const stepMiddle = (index + 0.5) / storySteps.length;
  const stepEnd = (index + 1) / storySteps.length;
  const opacity = useTransform(scrollProgress, [stepStart, stepMiddle, stepEnd], [0, 0.16, 0]);

  return (
    <motion.img
      src={image}
      alt=""
      className="absolute right-[-14%] bottom-[8%] h-[48vh] max-h-110 opacity-0 blur-[1px]"
      draggable={false}
      style={{ opacity }}
    />
  );
}

function StepTextStack({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const outerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const innerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activeIndexRef = useRef(-1);
  const gsapRef = useRef<Awaited<typeof import("gsap")>["default"] | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadGsap() {
      const { default: gsap } = await import("gsap");
      if (!mounted) return;

      gsapRef.current = gsap;
      gsap.set(sectionRefs.current, { autoAlpha: 0, zIndex: 0 });
      gsap.set(outerRefs.current, { yPercent: 100 });
      gsap.set(innerRefs.current, { yPercent: -100 });
      activeIndexRef.current = -1;
      applyStack(scrollProgress.get());
    }

    void loadGsap();

    return () => {
      mounted = false;
      gsapRef.current = null;
    };
  }, [scrollProgress]);

  function applyStack(value: number) {
    const gsap = gsapRef.current;
    if (!gsap) return;

    const activeIndex = Math.min(
      storySteps.length - 1,
      Math.max(0, Math.floor(value * storySteps.length)),
    );
    if (activeIndex === activeIndexRef.current) return;

    const previousIndex = activeIndexRef.current;
    const direction = previousIndex < 0 || activeIndex > previousIndex ? 1 : -1;
    activeIndexRef.current = activeIndex;

    const currentSection = sectionRefs.current[activeIndex];
    const currentOuter = outerRefs.current[activeIndex];
    const currentInner = innerRefs.current[activeIndex];
    if (!currentSection || !currentOuter || !currentInner) return;

    const timeline = gsap.timeline({
      defaults: {
        duration: 1.05,
        ease: "power3.inOut",
      },
    });

    if (previousIndex >= 0) {
      const previousSection = sectionRefs.current[previousIndex];
      const previousOuter = outerRefs.current[previousIndex];
      const previousInner = innerRefs.current[previousIndex];

      if (previousSection && previousOuter && previousInner) {
        gsap.set(previousSection, { zIndex: 1 });
        timeline
          .to(previousOuter, { yPercent: -100 * direction }, 0)
          .to(previousInner, { yPercent: 100 * direction }, 0)
          .set(previousSection, { autoAlpha: 0, zIndex: 0 });
      }
    }

    gsap.set(currentSection, { autoAlpha: 1, zIndex: 2 });
    timeline
      .fromTo(currentOuter, { yPercent: 100 * direction }, { yPercent: 0 }, 0)
      .fromTo(currentInner, { yPercent: -100 * direction }, { yPercent: 0 }, 0)
      .fromTo(
        currentInner.querySelectorAll("[data-step-item]"),
        {
          autoAlpha: 0,
          y: 64 * direction,
        },
        {
          autoAlpha: 1,
          duration: 0.82,
          ease: "power2.out",
          stagger: 0.08,
          y: 0,
        },
        0.16,
      );
  }

  useMotionValueEvent(scrollProgress, "change", applyStack);

  return (
    <div className="sticky top-18 flex h-[calc(100svh-4.5rem)] w-full items-start pt-[8vh] lg:w-[43vw] lg:max-w-none lg:pl-0">
      <div className="relative h-[34vh] min-h-68 w-full max-w-132 overflow-hidden">
        {storySteps.map((step, index) => (
          <article
            key={step.title}
            ref={(element) => {
              sectionRefs.current[index] = element;
            }}
            className="invisible absolute inset-0 flex items-center opacity-0"
          >
            <div
              ref={(element) => {
                outerRefs.current[index] = element;
              }}
              className="w-full overflow-hidden"
            >
              <div
                ref={(element) => {
                  innerRefs.current[index] = element;
                }}
                className="w-full py-6"
              >
                <div data-step-item className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: step.accent }} />
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                    {step.label}
                  </p>
                </div>
                <h2
                  data-step-item
                  className="mt-5 max-w-[11ch] font-display text-4xl font-bold leading-[0.95] text-slate-950 sm:text-5xl md:text-6xl xl:text-[4.8rem]"
                >
                  {step.title}
                </h2>
                <p
                  data-step-item
                  className="mt-6 max-w-md text-base leading-8 text-slate-600 md:text-lg md:leading-8"
                >
                  {step.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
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

  const focusRoutePoint = useCallback((latLng: [number, number]) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.setView(latLng, 15, { animate: false });
    const mapWidth = map.getSize().x;
    if (mapWidth >= 1024) {
      map.panBy([-mapWidth * 0.24, 0], { animate: false });
    }
  }, []);

  const syncProgress = useCallback(
    (value: number) => {
      if (!busMarkerRef.current || !progressLineRef.current) return;

      const busProgress = storyScrollToBusProgress(value);
      const completedCoordinates = routeSegment(route.coordinates, busProgress);

      const [lng, lat] = interpolateRoutePoint(route.coordinates, busProgress);
      const latLng: [number, number] = [lat, lng];
      const completedLatLngs = completedCoordinates.map(
        ([segmentLng, segmentLat]) => [segmentLat, segmentLng] as [number, number],
      );

      progressLineRef.current.setLatLngs(completedLatLngs);
      busMarkerRef.current.setLatLng(latLng);
      busMarkerRef.current.setOpacity(1);

      focusRoutePoint(latLng);
    },
    [focusRoutePoint, route.coordinates],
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
      map.setView(latLngs[0], 15, { animate: false });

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
    <div className="relative h-[calc(100svh-4.5rem)] min-h-140 w-full overflow-hidden bg-[#f4f0ea] lg:min-h-170">
      <div ref={mapRef} className="absolute inset-0" aria-label="Kathmandu Valley route map" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(249,248,247,0.22),rgba(249,248,247,0.1)_42%,rgba(249,248,247,0.24))] lg:bg-[linear-gradient(90deg,rgba(249,248,247,0.96),rgba(249,248,247,0.78)_39%,rgba(249,248,247,0.08)_54%,rgba(249,248,247,0)_72%),linear-gradient(180deg,rgba(249,248,247,0.06),rgba(249,248,247,0.02)_42%,rgba(249,248,247,0.12))]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-500 w-full bg-[#f9f8f7]/48 backdrop-blur-[3px] lg:w-[47%] lg:bg-[#f9f8f7]/78 lg:backdrop-blur-sm" />
      <PhoneOrbitLayer scrollProgress={scrollProgress} />
      <div className="pointer-events-none absolute top-5 left-1/2 z-1000 hidden max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-white/75 bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-[0_16px_44px_-30px_rgba(15,23,42,0.48)] backdrop-blur-xl sm:flex sm:px-5 sm:py-3 lg:left-[73.5%]">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
        <span className="max-w-28 truncate sm:max-w-36">{route.destinationName}</span>
        <span className="text-base text-slate-400">→</span>
        <span className="max-w-28 truncate sm:max-w-36">{route.originName}</span>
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
  useLenisScroll(Boolean(route));

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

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
    <section ref={sectionRef} className="relative border-b border-border bg-background">
      <div className="sticky top-18 h-[calc(100svh-4.5rem)] overflow-hidden">
        <RouteStoryMap route={route} scrollProgress={scrollYProgress} />
      </div>

      <div
        className="relative z-700 -mt-[calc(100svh-4.5rem)] px-6 md:px-12"
        style={{ minHeight: `${storySteps.length * 135}vh` }}
      >
        <StepTextStack scrollProgress={scrollYProgress} />
      </div>
    </section>
  );
}
