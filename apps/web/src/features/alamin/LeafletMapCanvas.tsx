"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export interface MapStopPoint {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
  lat: number | null;
  lng: number | null;
  needsCheck?: boolean;
}

interface LeafletMapCanvasProps {
  stops: MapStopPoint[];
  selectedStopId: string | null;
  onSelectStop: (stopId: string) => void;
  locale: "en" | "bn";
}

export default function LeafletMapCanvas({
  stops,
  selectedStopId,
  onSelectStop,
  locale,
}: LeafletMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [23.788, 90.422],
      zoom: 12,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const coords: L.LatLngExpression[] = [];
    for (const stop of stops) {
      if (stop.lat === null || stop.lng === null) continue;
      const point: L.LatLngExpression = [stop.lat, stop.lng];
      coords.push(point);

      const isSelected = stop.id === selectedStopId;
      const color = isSelected
        ? "#0f766e"
        : stop.needsCheck
          ? "#d97706"
          : "#0284c7";

      const marker = L.circleMarker(point, {
        radius: isSelected ? 9 : 6,
        color: "#ffffff",
        weight: 2,
        fillColor: color,
        fillOpacity: 0.95,
      });

      const label = locale === "bn" ? stop.nameBn : stop.nameEn;
      const badge = stop.needsCheck
        ? locale === "bn"
          ? " (যাচাই প্রয়োজন)"
          : " (needsCheck)"
        : "";

      marker.bindTooltip(`${label}${badge}`, {
        direction: "top",
        offset: [0, -6],
      });
      marker.on("click", () => onSelectStop(stop.id));
      marker.addTo(group);
    }

    if (coords.length >= 2) {
      L.polyline(coords, {
        color: "#0f766e",
        weight: 3,
        opacity: 0.75,
        dashArray: "6 6",
      }).addTo(group);
      map.fitBounds(L.latLngBounds(coords), { padding: [28, 28] });
    } else if (coords.length === 1) {
      map.setView(coords[0], 14);
    }
  }, [stops, selectedStopId, onSelectStop, locale]);

  return (
    <div
      ref={containerRef}
      className="h-72 w-full rounded-xl border border-slate-200 overflow-hidden z-0"
      aria-label={locale === "bn" ? "রুট ও স্টপ ম্যাপ" : "Route and stop map"}
    />
  );
}
