"use client";

import React, { useEffect, useRef } from "react";
import type L from "leaflet";

export interface MapStopPoint {
  id: string;
  nameEn: string;
  nameBn: string;
  landmarkEn: string;
  lat: number;
  lng: number;
  kmFromStart: number;
  isApproved?: boolean;
}

interface DhakaCorridorMapProps {
  stops: MapStopPoint[];
  selectedFromId?: string;
  selectedToId?: string;
  onSelectStop?: (stopId: string) => void;
  heightClass?: string;
  theme?: "light" | "dark";
}

export function DhakaCorridorMap({
  stops,
  selectedFromId,
  selectedToId,
  onSelectStop,
  heightClass = "h-[340px]",
  theme = "light",
}: DhakaCorridorMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      if (!containerRef.current || mapRef.current) return;

      const leaflet = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      // Inject Leaflet CSS once
      if (!document.getElementById("leaflet-css-cdn")) {
        const link = document.createElement("link");
        link.id = "leaflet-css-cdn";
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      const center: [number, number] =
        stops.length > 0 ? [stops[0].lat, stops[0].lng] : [23.7806, 90.4006];

      const map = leaflet.map(containerRef.current, {
        center,
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      });

      const tileUrl = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

      leaflet
        .tileLayer(tileUrl, {
          maxZoom: 19,
          className: theme === "dark" ? "map-tiles-dark" : "",
        })
        .addTo(map);
      leaflet.control.zoom({ position: "bottomright" }).addTo(map);

      const group = leaflet.layerGroup().addTo(map);
      mapRef.current = map;
      layerGroupRef.current = group;

      renderStops(leaflet, map, group);
    }

    function renderStops(
      leaflet: typeof L,
      map: L.Map,
      group: L.LayerGroup
    ) {
      group.clearLayers();
      if (stops.length === 0) return;

      const latLngs: [number, number][] = stops.map((s) => [s.lat, s.lng]);

      // Base corridor polyline
      leaflet
        .polyline(latLngs, {
          color: theme === "dark" ? "#34d399" : "#059669",
          weight: 4,
          opacity: 0.55,
          dashArray: "6 6",
        })
        .addTo(group);

      // Highlighted active segment between From and To
      const fromIdx = stops.findIndex((s) => s.id === selectedFromId);
      const toIdx = stops.findIndex((s) => s.id === selectedToId);
      if (fromIdx !== -1 && toIdx !== -1 && fromIdx < toIdx) {
        const activeSegment = stops
          .slice(fromIdx, toIdx + 1)
          .map((s) => [s.lat, s.lng] as [number, number]);
        leaflet
          .polyline(activeSegment, {
            color: "#10b981",
            weight: 6,
            opacity: 0.95,
          })
          .addTo(group);
      }

      stops.forEach((stop) => {
        const isFrom = stop.id === selectedFromId;
        const isTo = stop.id === selectedToId;
        const fill = isFrom
          ? "#059669"
          : isTo
            ? "#d97706"
            : theme === "dark"
              ? "#0f172a"
              : "#ffffff";
        const stroke = isFrom
          ? "#ecfdf5"
          : isTo
            ? "#fef3c7"
            : "#059669";
        const radius = isFrom || isTo ? 9 : 6;

        const marker = leaflet
          .circleMarker([stop.lat, stop.lng], {
            radius,
            fillColor: fill,
            color: stroke,
            weight: 3,
            opacity: 1,
            fillOpacity: 1,
          })
          .addTo(group);

        marker.bindTooltip(
          `<div style="font-weight:600;font-size:12px">${stop.nameEn}</div><div style="font-size:11px;opacity:0.75">${stop.kmFromStart} km</div>`,
          { direction: "top", offset: [0, -8] }
        );

        marker.on("click", () => {
          onSelectStop?.(stop.id);
        });
      });

      const bounds = leaflet.latLngBounds(latLngs);
      map.fitBounds(bounds, { padding: [36, 36], animate: true });
    }

    initMap();

    return () => {
      cancelled = true;
    };
  }, []);

  // Re-render markers & active segment when stops or selection changes
  useEffect(() => {
    let active = true;
    async function updateLayers() {
      if (!mapRef.current || !layerGroupRef.current) return;
      const leaflet = (await import("leaflet")).default;
      if (!active || !mapRef.current || !layerGroupRef.current) return;

      const group = layerGroupRef.current;
      const map = mapRef.current;
      group.clearLayers();
      if (stops.length === 0) return;

      const latLngs: [number, number][] = stops.map((s) => [s.lat, s.lng]);

      leaflet
        .polyline(latLngs, {
          color: theme === "dark" ? "#34d399" : "#059669",
          weight: 4,
          opacity: 0.5,
          dashArray: "6 6",
        })
        .addTo(group);

      const fromIdx = stops.findIndex((s) => s.id === selectedFromId);
      const toIdx = stops.findIndex((s) => s.id === selectedToId);
      if (fromIdx !== -1 && toIdx !== -1 && fromIdx < toIdx) {
        const activeSegment = stops
          .slice(fromIdx, toIdx + 1)
          .map((s) => [s.lat, s.lng] as [number, number]);
        leaflet
          .polyline(activeSegment, {
            color: "#10b981",
            weight: 6,
            opacity: 0.95,
          })
          .addTo(group);
      }

      stops.forEach((stop) => {
        const isFrom = stop.id === selectedFromId;
        const isTo = stop.id === selectedToId;
        const fill = isFrom
          ? "#059669"
          : isTo
            ? "#d97706"
            : theme === "dark"
              ? "#0f172a"
              : "#ffffff";
        const stroke = isFrom
          ? "#ecfdf5"
          : isTo
            ? "#fef3c7"
            : "#059669";
        const radius = isFrom || isTo ? 9 : 6;

        const marker = leaflet
          .circleMarker([stop.lat, stop.lng], {
            radius,
            fillColor: fill,
            color: stroke,
            weight: 3,
            opacity: 1,
            fillOpacity: 1,
          })
          .addTo(group);

        marker.bindTooltip(
          `<div style="font-weight:600;font-size:12px">${stop.nameEn}</div><div style="font-size:11px;opacity:0.75">${stop.kmFromStart} km</div>`,
          { direction: "top", offset: [0, -8] }
        );

        marker.on("click", () => {
          onSelectStop?.(stop.id);
        });
      });

      const bounds = leaflet.latLngBounds(latLngs);
      map.fitBounds(bounds, { padding: [36, 36], animate: true });
    }

    updateLayers();
    return () => {
      active = false;
    };
  }, [stops, selectedFromId, selectedToId, theme, onSelectStop]);

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <style>{`.map-tiles-dark { filter: invert(1) hue-rotate(180deg) brightness(0.92) contrast(0.9); }`}</style>
      <div
        ref={containerRef}
        className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-line bg-tint z-0`}
        aria-label="Interactive Dhaka Corridor Map"
      />
    </>
  );
}
