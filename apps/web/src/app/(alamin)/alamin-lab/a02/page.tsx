"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CarFront, ChevronLeft, ChevronRight, Search } from "lucide-react";
import {
  A02_CATEGORIES,
  A02_VARIETIES,
  type A02VarietyConfig,
} from "@/features/alamin/explorer/a02-catalog";
import { A02LivePreview } from "@/features/alamin/explorer/A02LivePreview";

export default function A02ExplorerPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<A02VarietyConfig>(A02_VARIETIES[0]);
  const [picked, setPicked] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return A02_VARIETIES.filter((v) => {
      if (selectedCategory !== "ALL" && v.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        v.code.toLowerCase().includes(q) ||
        v.name.toLowerCase().includes(q) ||
        v.nameBn.includes(query) ||
        v.stack.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const activeIdx = useMemo(
    () => Math.max(0, filtered.findIndex((item) => item.id === active.id)),
    [filtered, active.id]
  );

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
              href="/dashboard/host"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:underline mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Host Dashboard
            </Link>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CarFront className="h-5 w-5 text-teal-700" />
              A-02 Visual Explorer ({activeIdx + 1}/{filtered.length}) — বাম/ডান অ্যারো দিয়ে ঘুরিয়ে দেখুন
            </h1>
          </div>
          {picked && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-800">
              Selected: {picked}
            </div>
          )}
        </div>

        {/* Fixed Live Preview Stage */}
        <A02LivePreview
          variety={active}
          onSelect={(v) => setPicked(`${v.code} (${v.name})`)}
        />

        {/* Horizontal Carousel Strip with Left/Right Arrow Buttons (No vertical scrolling!) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="relative w-56">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 50 options..."
                  className="w-full rounded-lg border border-slate-200 pl-8 pr-2.5 py-1 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory("ALL")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                  selectedCategory === "ALL"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                All ({A02_VARIETIES.length})
              </button>
              {A02_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                    selectedCategory === cat
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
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
                      {item.stack}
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
