"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarPlus,
  CarFront,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { A02VarietyConfig } from "./a02-catalog";

const WEEKDAYS = [
  { id: 0, bn: "রবি", en: "Su" },
  { id: 1, bn: "সোম", en: "Mo" },
  { id: 2, bn: "মঙ্গল", en: "Tu" },
  { id: 3, bn: "বুধ", en: "We" },
  { id: 4, bn: "বৃহঃ", en: "Th" },
  { id: 5, bn: "শুক্র", en: "Fr" },
  { id: 6, bn: "শনি", en: "Sa" },
];

const SAMPLE_RIDES = [
  { date: "31 Dec", day: "Thu", time: "08:00 AM", segs: [3, 3, 2, 2, 3, 3, 3, 3, 3], cost: "৳250", status: "Scheduled" },
  { date: "03 Jan", day: "Sun", time: "08:00 AM", segs: [3, 3, 3, 3, 3, 3, 3, 3, 3], cost: "৳250", status: "Open" },
  { date: "04 Jan", day: "Mon", time: "08:00 AM", segs: [3, 1, 1, 2, 3, 3, 3, 3, 3], cost: "৳250", status: "2 Booked" },
];

export const A02LivePreview = React.memo(function A02LivePreview({
  variety,
  onSelect,
}: {
  variety: A02VarietyConfig;
  onSelect?: (v: A02VarietyConfig) => void;
}) {
  const [vType, setVType] = useState<"CAR" | "MICROBUS" | "CNG">("CAR");
  const [days, setDays] = useState<number[]>([0, 1, 2, 3, 4]);
  const [seats, setSeats] = useState(3);
  const [costTaka, setCostTaka] = useState(250);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const maxCap = vType === "MICROBUS" ? 465 : vType === "CNG" ? 232 : 325;

  const isDark = variety.theme === "dark";
  const shellClass = isDark
    ? "bg-slate-950 text-slate-100 border-slate-800"
    : variety.theme === "glass"
      ? "bg-gradient-to-br from-teal-50/80 via-white to-sky-50/70 text-slate-900 border-teal-200/80 backdrop-blur"
      : variety.theme === "warm"
        ? "bg-amber-50/70 text-stone-900 border-amber-200"
        : "bg-white text-slate-900 border-slate-200";

  const cardClass = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-slate-50/80 border-slate-200";

  const toggleDay = (d: number) =>
    setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));

  const renderRidesBlock = () => {
    if (variety.ridesStyle === "table") {
      return (
        <div className="overflow-x-auto rounded-lg border border-slate-200/60">
          <table className="w-full text-left text-[11px]">
            <thead className={isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"}>
              <tr>
                <th className="px-2.5 py-1.5">Date</th>
                <th className="px-2.5 py-1.5">Time</th>
                <th className="px-2.5 py-1.5">Status</th>
                <th className="px-2.5 py-1.5 text-right">Fare</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/40">
              {SAMPLE_RIDES.map((r) => (
                <tr key={r.date}>
                  <td className="px-2.5 py-1.5 font-medium">{r.date} ({r.day})</td>
                  <td className="px-2.5 py-1.5">{r.time}</td>
                  <td className="px-2.5 py-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-600 font-medium">{r.status}</span>
                  </td>
                  <td className="px-2.5 py-1.5 text-right font-bold">{r.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (variety.ridesStyle === "timeline") {
      return (
        <div className="relative pl-4 space-y-2.5 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-teal-600/30">
          {SAMPLE_RIDES.map((r) => (
            <div key={r.date} className="relative flex items-center justify-between text-[11px]">
              <span className="absolute -left-3.5 h-2.5 w-2.5 rounded-full bg-teal-600 ring-2 ring-white" />
              <div>
                <span className="font-semibold">{r.date} ({r.day})</span>
                <span className="ml-2 opacity-70">{r.time}</span>
              </div>
              <span className="font-bold text-teal-600">{r.cost}</span>
            </div>
          ))}
        </div>
      );
    }

    if (variety.ridesStyle === "grid") {
      return (
        <div className="grid grid-cols-3 gap-2">
          {SAMPLE_RIDES.map((r) => (
            <div
              key={r.date}
              className={`rounded-lg border p-2 text-[11px] space-y-1 ${
                isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
              }`}
            >
              <div className="font-bold">{r.date}</div>
              <div className="opacity-70">{r.time}</div>
              <div className="font-semibold text-teal-600">{r.cost}</div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-1.5">
        {SAMPLE_RIDES.map((r) => (
          <div
            key={r.date}
            className={`rounded-lg px-2.5 py-1.5 flex items-center justify-between text-[11px] border ${
              isDark ? "bg-slate-800/70 border-slate-700" : "bg-white border-slate-200"
            }`}
          >
            <span className="font-semibold">{r.date} ({r.day}) · {r.time}</span>
            <div className="flex items-center gap-1">
              {r.segs.map((s, idx) => (
                <span
                  key={idx}
                  className={`h-2 w-2 rounded-full ${s >= 3 ? "bg-emerald-500" : "bg-amber-500"}`}
                />
              ))}
            </div>
            <span className="font-bold text-teal-600">{r.cost}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <motion.div
      key={variety.code}
      initial={{ opacity: 0.75, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`rounded-2xl border p-5 shadow-sm space-y-4 ${shellClass}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-[11px] font-bold">
            <Sparkles className="h-3 w-3" />
            {variety.code}
          </span>
          <span className="ml-2 text-sm font-bold">
            {variety.nameBn} — {variety.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-800 font-medium">
            {variety.stack}
          </span>
          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(variety)}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1 text-[11px] font-semibold text-white hover:bg-teal-800"
            >
              <CheckCircle2 className="h-3 w-3" />
              Select {variety.code}
            </button>
          )}
        </div>
      </div>

      <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
        {variety.description}
      </p>

      {variety.vehicleStyle === "stepper" ? (
        <div className={`rounded-xl border p-4 space-y-4 ${cardClass}`}>
          <div className="flex items-center gap-2 text-xs font-semibold">
            {([1, 2, 3] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStep(s)}
                className={`flex-1 py-1.5 rounded-lg border text-center transition ${
                  step === s
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {s === 1 ? "Step 1: Vehicle" : s === 2 ? "Step 2: Schedule & Fare" : "Step 3: 7-Day Rides"}
              </button>
            ))}
          </div>
          {step === 1 && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(["CAR", "MICROBUS", "CNG"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setVType(t)}
                  className={`p-3 rounded-xl border font-bold ${
                    vType === t ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-800"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-wrap items-center gap-2">
              {WEEKDAYS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleDay(d.id)}
                  className={`h-8 w-8 rounded-full text-xs font-semibold border ${
                    days.includes(d.id) ? "bg-teal-700 text-white" : "bg-white text-slate-700"
                  }`}
                >
                  {d.en}
                </button>
              ))}
              <span className="ml-auto text-xs font-semibold">Fare: ৳{costTaka} (Max ৳{maxCap})</span>
            </div>
          )}
          {step === 3 && renderRidesBlock()}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className={`lg:col-span-5 rounded-xl border p-4 space-y-3 ${cardClass}`}>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center gap-1.5">
                <CarFront className="h-4 w-4 text-teal-600" />
                গাড়ি নিবন্ধন (Vehicle)
              </span>
              <span className="text-[11px] text-teal-600 font-mono">DHAKA-GA-42</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-[11px]">
              {(["CAR", "MICROBUS", "CNG"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setVType(t)}
                  className={`py-1.5 rounded-lg border font-semibold transition ${
                    vType === t
                      ? "bg-teal-700 text-white border-teal-700"
                      : isDark
                        ? "bg-slate-800 border-slate-700 text-slate-300"
                        : "bg-white border-slate-200 text-slate-700"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {variety.vehicleStyle === "seat-matrix" && (
              <div className="rounded-lg border border-dashed border-teal-500/40 p-2.5 flex items-center justify-between text-[11px]">
                <span className="px-2 py-1 rounded bg-slate-800 text-white">Driver</span>
                <div className="flex gap-1.5">
                  {Array.from({ length: seats }, (_, i) => (
                    <span key={i} className="px-2 py-1 rounded bg-teal-600 text-white font-semibold">
                      S{i + 1}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between text-xs">
              <span>যাত্রী আসন (চালক বাদে):</span>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSeats((s) => Math.max(1, s - 1))}
                  className="h-6 w-6 rounded border border-slate-300 font-bold"
                >
                  -
                </button>
                <span className="font-bold w-4 text-center">{seats}</span>
                <button
                  type="button"
                  onClick={() => setSeats((s) => Math.min(7, s + 1))}
                  className="h-6 w-6 rounded border border-slate-300 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-7 rounded-xl border p-4 space-y-3 ${cardClass}`}>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center gap-1.5">
                <CalendarPlus className="h-4 w-4 text-teal-600" />
                রাইড টেমপ্লেট ও ৭ দিনের শিডিউল
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600">
                <ShieldCheck className="h-3.5 w-3.5" />
                Max Limit: ৳{maxCap}
              </span>
            </div>

            {variety.scheduleStyle === "calendar" ? (
              <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                {WEEKDAYS.map((d) => {
                  const active = days.includes(d.id);
                  const isHoliday = d.id === 5;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => toggleDay(d.id)}
                      className={`p-1.5 rounded-lg border ${
                        isHoliday
                          ? "bg-rose-50 text-rose-400 line-through border-rose-200"
                          : active
                            ? "bg-teal-700 text-white border-teal-700"
                            : "bg-white text-slate-600 border-slate-200"
                      }`}
                    >
                      <div className="font-bold">{d.en}</div>
                      <div className="text-[10px]">{isHoliday ? "Holiday" : "08:00"}</div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {WEEKDAYS.map((d) => {
                  const active = days.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => toggleDay(d.id)}
                      className={`${
                        variety.scheduleStyle === "circular"
                          ? "h-8 w-8 rounded-full"
                          : "px-2.5 py-1 rounded-lg"
                      } text-[11px] font-semibold border transition ${
                        active
                          ? "bg-teal-700 text-white border-teal-700"
                          : isDark
                            ? "bg-slate-800 border-slate-700 text-slate-400"
                            : "bg-white border-slate-200 text-slate-600"
                      }`}
                    >
                      {variety.scheduleStyle === "circular" ? d.en : d.bn}
                    </button>
                  );
                })}
                <span className="ml-auto inline-flex items-center gap-1 text-[11px] opacity-75">
                  <Clock className="h-3 w-3" /> 08:00 AM
                </span>
              </div>
            )}

            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>ট্রিপ খরচ: <b>৳{costTaka}</b></span>
                <span className={costTaka > maxCap ? "text-rose-500 font-semibold" : "text-teal-600"}>
                  {costTaka > maxCap ? "সীমা অতিক্রম!" : `সর্বোচ্চ ৳${maxCap}-এর মধ্যে`}
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={500}
                value={costTaka}
                onChange={(e) => setCostTaka(Number(e.target.value))}
                className="w-full accent-teal-700"
              />
            </div>

            <div className="pt-2 border-t border-slate-200/50">{renderRidesBlock()}</div>
          </div>
        </div>
      )}
    </motion.div>
  );
});
