"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Search, Users } from "lucide-react";
import {
  A11_VARIETIES,
  type A11VarietyConfig,
} from "@/features/alamin/explorer/a11-catalog";
import { A11LivePreview } from "@/features/alamin/explorer/A11LivePreview";

const STEPS = [
  { id: 1, label: "ধাপ ১: পুলে যোগ দেওয়া", range: [1, 10] as const },
  { id: 2, label: "ধাপ ২: PROPOSED (পরিচয় গোপন)", range: [11, 20] as const },
  { id: 3, label: "ধাপ ৩: CONFIRMED (পরিচয় প্রকাশ)", range: [21, 30] as const },
  { id: 4, label: "ধাপ ৪: সিএনজি ভাড়া ভাগ", range: [31, 50] as const },
];

export default function A11ExplorerPage() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<A11VarietyConfig>(A11_VARIETIES[0]);
  const [pickedByStep, setPickedByStep] = useState<Record<number, string>>({});
  const railRef = useRef<HTMLDivElement | null>(null);

  const stepConfig = STEPS.find((s) => s.id === activeStep) ?? STEPS[0];

  const filtered = useMemo(() => {
    const [minId, maxId] = stepConfig.range;
    const stepItems = A11_VARIETIES.filter((v) => v.id >= minId && v.id <= maxId);
    const q = query.trim().toLowerCase();
    if (!q) return stepItems;
    return stepItems.filter(
      (v) =>
        v.code.toLowerCase().includes(q) ||
        v.name.toLowerCase().includes(q) ||
        v.nameBn.includes(query) ||
        v.pattern.toLowerCase().includes(q)
    );
  }, [stepConfig.range, query]);

  const activeIdx = useMemo(
    () => Math.max(0, filtered.findIndex((item) => item.id === active.id)),
    [filtered, active.id]
  );

  const selectStep = (stepId: number) => {
    setActiveStep(stepId);
    setQuery("");
    const target = STEPS.find((s) => s.id === stepId);
    if (target) {
      const first = A11_VARIETIES.find((v) => v.id === target.range[0]);
      if (first) setActive(first);
    }
  };

  const stepOption = (dir: -1 | 1) => {
    if (filtered.length === 0) return;
    const nextIdx = (activeIdx + dir + filtered.length) % filtered.length;
    setActive(filtered[nextIdx]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowLeft") stepOption(-1);
      if (e.key === "ArrowRight") stepOption(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6 space-y-4">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/dashboard/rider"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:underline mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Rider Dashboard
            </Link>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Users className="h-5 w-5 text-teal-700" />
              A-11 {stepConfig.label} ({activeIdx + 1}/{filtered.length})
            </h1>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => selectStep(s.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition ${
                  activeStep === s.id
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {s.label}
                {pickedByStep[s.id] ? ` (${pickedByStep[s.id]})` : ""}
              </button>
            ))}
          </div>
        </div>

        <A11LivePreview
          variety={active}
          onSelect={(v) => setPickedByStep((prev) => ({ ...prev, [activeStep]: v.code }))}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="relative w-64">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${stepConfig.label}...`}
                className="w-full rounded-lg border border-slate-200 pl-8 pr-2.5 py-1 text-xs"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  stepOption(-1);
                  scrollRail(-1);
                }}
                aria-label="Previous option"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  stepOption(1);
                  scrollRail(1);
                }}
                aria-label="Next option"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 text-white px-2.5 py-1 text-xs font-medium hover:bg-slate-800"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="flex items-stretch gap-2.5 overflow-x-auto pb-1 scroll-smooth"
          >
            {filtered.map((item) => {
              const isActive = item.id === active.id;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setActive(item)}
                  className={`shrink-0 w-56 text-left rounded-xl border p-2.5 transition ${
                    isActive
                      ? "border-teal-700 bg-teal-50/80 ring-2 ring-teal-600/20"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="text-[11px] font-bold text-teal-800">{item.code}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 truncate">
                      {item.pattern}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 truncate">{item.nameBn}</div>
                  <div className="text-[11px] text-slate-500 truncate">{item.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
