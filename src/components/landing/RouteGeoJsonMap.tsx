import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

import type { Feature, FeatureCollection, GeoJsonObject, Geometry } from "geojson";
import type { Layer, PathOptions } from "leaflet";

const ROUTE_DATA_URL = "/routes/public-transport-routes.geojson";

const ROUTE_COLORS = ["#6d28d9", "#b45309", "#d59f0f", "#2563eb", "#0f766e"];

function featureColor(feature?: Feature<Geometry>) {
  const ref = feature?.properties?.ref;
  const seed = typeof ref === "string" ? ref.charCodeAt(0) : 0;
  return ROUTE_COLORS[seed % ROUTE_COLORS.length];
}

function routeStyle(feature?: Feature<Geometry>): PathOptions {
  return {
    color: featureColor(feature),
    lineCap: "round",
    lineJoin: "round",
    className: "yugo-route-path",
    opacity: 0.88,
    weight: 4,
  };
}

function bindRouteLabel(feature: Feature<Geometry>, layer: Layer) {
  const name = feature.properties?.name;
  if (typeof name !== "string" || !("bindTooltip" in layer)) return;

  layer.bindTooltip(name, {
    direction: "top",
    opacity: 0.92,
    sticky: true,
  });
}

export function RouteGeoJsonMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");
  const fitTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    let mounted = true;
    let mapCleanup: (() => void) | undefined;
    let resizeObserver: ResizeObserver | undefined;

    async function renderMap() {
      try {
        const [L, response] = await Promise.all([import("leaflet"), fetch(ROUTE_DATA_URL)]);

        if (!mounted || !mapRef.current) return;

        if (!response.ok) {
          setLoadState("error");
          return;
        }

        const routeData = (await response.json()) as GeoJsonObject;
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
          zoomSnap: 0.25,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap",
          keepBuffer: 8,
          maxZoom: 19,
          updateWhenIdle: true,
          updateWhenZooming: false,
        }).addTo(map);

        const routeLayer = L.geoJSON(routeData as FeatureCollection, {
          onEachFeature: bindRouteLabel,
          pointToLayer: (_feature, latlng) =>
            L.circleMarker(latlng, {
              color: "#ffffff",
              fillColor: "#6d28d9",
              fillOpacity: 0.92,
              radius: 5,
              weight: 2,
            }),
          style: routeStyle,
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

  return (
    <div
      ref={wrapperRef}
      className="relative h-full min-h-110 overflow-hidden rounded-4xl border border-border bg-[#f4f0ea] shadow-sm sm:min-h-140 lg:min-h-160"
    >
      <div ref={mapRef} className="absolute inset-0 z-0" aria-label="Kathmandu Valley route map" />
      {loadState !== "ready" ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-transparent text-sm font-medium text-slate-500">
          {loadState === "loading" ? "Loading route map" : "Route map unavailable"}
        </div>
      ) : null}
    </div>
  );
}
