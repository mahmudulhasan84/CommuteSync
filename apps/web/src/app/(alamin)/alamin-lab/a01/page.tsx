"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Layers } from "lucide-react";
import {
  A01_VARIETIES,
  EXPLORER_CATEGORIES,
  type A01VarietyConfig,
} from "@/features/alamin/explorer/types-catalog";
import { A01LivePreview } from "@/features/alamin/explorer/A01LivePreview";

export default function A01ExplorerPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [activeVariety, setActiveVariety] = useState<A01VarietyConfig>(A01_VARIETIES[0]);
  const [pickedCode, setPickedCode] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return A01_VARIETIES.filter((v) => {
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

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/dashboard/rider"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:underline mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Rider Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Layers className="h-6 w-6 text-teal-700" />
              A-01 Visual Explorer — ১০০টি ম্যাপ ও স্টপ পিকার টাইপ ({A01_VARIETIES.length} Varieties)
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              যেকোনো একটি কার্ডে ক্লিক করলেই সাথে সাথে নিচে/উপরে লাইভ প্রিভিউ দেখতে পাবেন — তারপর আপনার পছন্দের কোডটি (`T-001`..`T-100`) আমাকে বলুন!
            </p>
          </div>

          {pickedCode && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-800">
              Selected: {pickedCode} — চ্যাটে এই কোডটি বললেই আমরা মূল ওয়েবসাইটে বসাব!
            </div>
          )}
        </div>

        {/* Live Preview Stage */}
        <A01LivePreview
          variety={activeVariety}
          onSelectForProd={(v) => setPickedCode(`${v.code} (${v.name})`)}
        />

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 100 types (e.g. MapLibre, dark, 3D)..."
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs"
              />
            </div>
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${
                selectedCategory === "ALL"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              All ({A01_VARIETIES.length})
            </button>
            {EXPLORER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${
                  selectedCategory === cat
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 100-Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {filtered.map((item) => {
              const isActive = item.id === activeVariety.id;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setActiveVariety(item);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`text-left rounded-xl border p-3 transition hover:shadow-sm ${
                    isActive
                      ? "border-teal-700 bg-teal-50/70 ring-2 ring-teal-600/20"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-bold text-teal-800">{item.code}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {item.stack}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900">{item.nameBn}</div>
                  <div className="text-[11px] text-slate-500">{item.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
