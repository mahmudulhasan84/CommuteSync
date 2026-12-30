"use client";

import React from "react";
import type { Corridor } from "@/lib/data";
import { t, type Locale } from "@/lib/i18n";

interface CorridorMapSvgProps {
  corridor: Corridor;
  pickupIndex: number;
  dropoffIndex: number;
  locale: Locale;
  onSelectStop?: (index: number) => void;
  compact?: boolean;
}

function buildSmoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.x + curr.x) / 2;
    d += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}

export function CorridorMapSvg({
  corridor,
  pickupIndex,
  dropoffIndex,
  locale,
  onSelectStop,
  compact = false,
}: CorridorMapSvgProps) {
  const stops = corridor.stops;
  const fullPath = buildSmoothPath(stops);
  const hasValidRange = pickupIndex >= 0 && dropoffIndex > pickupIndex && dropoffIndex < stops.length;
  const matchedStops = hasValidRange ? stops.slice(pickupIndex, dropoffIndex + 1) : [];
  const matchedPath = buildSmoothPath(matchedStops);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-line bg-canvas transit-paper-grid">
      <svg
        viewBox="0 0 780 220"
        className={`block w-full ${compact ? "h-[185px]" : "h-[220px] sm:h-[245px]"}`}
        role="img"
        aria-label={t(corridor.name, locale)}
      >
        <defs>
          <linearGradient id={`matchGrad-${corridor.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>

        {/* Subtle decorative secondary road contours */}
        <path
          d="M 10 155 Q 190 140 360 165 T 770 150"
          fill="none"
          stroke="#DCE6E5"
          strokeWidth="1.25"
          strokeDasharray="4 5"
        />
        <path
          d="M 15 48 Q 220 35 430 52 T 765 40"
          fill="none"
          stroke="#DCE6E5"
          strokeWidth="1.25"
          strokeDasharray="4 5"
        />

        {/* Host base corridor line */}
        <path
          d={fullPath}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={fullPath}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Active matched overlap segment */}
        {hasValidRange && (
          <>
            <path
              d={matchedPath}
              fill="none"
              stroke="#059669"
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.14"
            />
            <path
              d={matchedPath}
              fill="none"
              stroke={`url(#matchGrad-${corridor.id})`}
              strokeWidth="8"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Stops */}
        {stops.map((stop, idx) => {
          const isPickup = idx === pickupIndex;
          const isDropoff = idx === dropoffIndex;
          const isInMatch = hasValidRange && idx > pickupIndex && idx < dropoffIndex;
          const isSelected = isPickup || isDropoff;
          const labelY = stop.labelPos === "top" ? stop.y - 22 : stop.y + 30;
          const subLabelY = stop.labelPos === "top" ? stop.y - 42 : stop.y + 49;

          return (
            <g
              key={stop.id}
              onClick={() => onSelectStop?.(idx)}
              className={onSelectStop ? "cursor-pointer" : undefined}
              role={onSelectStop ? "button" : undefined}
              tabIndex={onSelectStop ? 0 : undefined}
              onKeyDown={(e) => {
                if (onSelectStop && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onSelectStop(idx);
                }
              }}
              aria-label={t(stop.name, locale)}
            >
              {isSelected && (
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="14"
                  fill={isPickup ? "#059669" : "#0D9488"}
                  opacity="0.18"
                />
              )}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={isSelected ? 8.5 : isInMatch ? 6.5 : 5.5}
                fill={
                  isSelected
                    ? isPickup
                      ? "#059669"
                      : "#0F172A"
                    : isInMatch
                    ? "#FFFFFF"
                    : "#FFFFFF"
                }
                stroke={
                  isSelected
                    ? "#FFFFFF"
                    : isInMatch
                    ? "#059669"
                    : "#94A3B8"
                }
                strokeWidth={isSelected ? 2.5 : 2.5}
              />

              {/* Stop name */}
              <text
                x={stop.x}
                y={labelY}
                textAnchor="middle"
                fill={isSelected ? "#0F172A" : isInMatch ? "#065F46" : "#475569"}
                fontSize={compact ? "14" : "13.5"}
                fontWeight={isSelected ? "700" : isInMatch ? "600" : "500"}
              >
                {t(stop.name, locale)}
              </text>

              {/* Landmark or pickup/drop tag */}
              {!compact && (
                <text
                  x={stop.x}
                  y={subLabelY}
                  textAnchor="middle"
                  fill={isPickup ? "#059669" : isDropoff ? "#0F172A" : "#64748B"}
                  fontSize="11"
                  fontWeight={isSelected ? "700" : "400"}
                >
                  {isPickup
                    ? locale === "en"
                      ? "Pickup"
                      : "ওঠার স্থান"
                    : isDropoff
                    ? locale === "en"
                      ? "Drop-off"
                      : "নামার স্থান"
                    : t(stop.landmark, locale)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
