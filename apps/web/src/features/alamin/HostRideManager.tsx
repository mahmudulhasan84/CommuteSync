"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CarFront, CalendarPlus, ShieldAlert, CheckCircle2, Sparkles, Lock, UserCheck, UserX } from "lucide-react";
import {
  DEFAULT_ACTIVE_WEEKDAYS,
  computeMaxTripCostPoisha,
  formatPoishaBDT,
  inferVehicleCategory,
  takaToPoisha,
} from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

const DAY_LABELS = [
  { id: 0, en: "Sun", bn: "রবি" },
  { id: 1, en: "Mon", bn: "সোম" },
  { id: 2, en: "Tue", bn: "মঙ্গল" },
  { id: 3, en: "Wed", bn: "বুধ" },
  { id: 4, en: "Thu", bn: "বৃহস্পতি" },
  { id: 5, en: "Fri", bn: "শুক্র" },
  { id: 6, en: "Sat", bn: "শনি" },
];

interface VehicleRow {
  id: string;
  model: string;
  color: string;
  plateNumber: string;
  seatCount: number;
}

interface RouteRow {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
  totalMeters: number;
}

interface RideBookingRow {
  id: string;
  passenger: { id: string; name: string };
}

interface RideRow {
  id: string;
  departureAt: string;
  totalSeats: number;
  costPoisha: number;
  status: string;
  route: RouteRow;
  segments: Array<{ id: string; fromSeq: number; toSeq: number; seatsLeft: number }>;
  bookings?: RideBookingRow[];
}

export const HostRideManager = React.memo(function HostRideManager() {
  const { locale } = useLanguage();
  const [vehicles, setVehicles] = useState<VehicleRow[]>([]);
  const [routes, setRoutes] = useState<RouteRow[]>([]);
  const [rides, setRides] = useState<RideRow[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, "BOARDED" | "NO_SHOW">>({});

  // Vehicle form
  const [vType, setVType] = useState<"CAR" | "MICROBUS" | "CNG">("CAR");
  const [vModel, setVModel] = useState("");
  const [vColor, setVColor] = useState("");
  const [vPlate, setVPlate] = useState("");
  const [vSeats, setVSeats] = useState(3);

  // Template form
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [selectedRouteId, setSelectedRouteId] = useState("");
  const [days, setDays] = useState<number[]>([...DEFAULT_ACTIVE_WEEKDAYS]);
  const [departTime, setDepartTime] = useState("08:00");
  const [seats, setSeats] = useState(3);
  const [costTaka, setCostTaka] = useState(250);
  const [womenOnly, setWomenOnly] = useState(false);

  const loadData = useCallback(async () => {
    const res = await fetch("/api/rides/templates", {
      headers: { "x-user-email": "tanvir@bracbank.com" },
    });
    if (!res.ok) return;
    const data = await res.json();
    setVehicles(data.vehicles ?? []);
    setRoutes(data.routes ?? []);
    setRides(data.rides ?? []);
    if (!selectedVehicleId && data.vehicles?.[0]) setSelectedVehicleId(data.vehicles[0].id);
    if (!selectedRouteId && data.routes?.[0]) setSelectedRouteId(data.routes[0].id);
  }, [selectedVehicleId, selectedRouteId]);

  useEffect(() => {
    void loadData();
    const onRidesChanged = () => void loadData();
    window.addEventListener("commutesync:rides-changed", onRidesChanged);
    return () => window.removeEventListener("commutesync:rides-changed", onRidesChanged);
  }, [loadData]);

  const maxLimitPoisha = useMemo(() => {
    const vehicle = vehicles.find((v) => v.id === selectedVehicleId);
    const route = routes.find((r) => r.id === selectedRouteId);
    if (!vehicle || !route) return null;
    return computeMaxTripCostPoisha(route.totalMeters, inferVehicleCategory(vehicle.model));
  }, [vehicles, routes, selectedVehicleId, selectedRouteId]);

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    const res = await fetch("/api/vehicles", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-user-email": "tanvir@bracbank.com",
      },
      body: JSON.stringify({
        type: vType,
        model: vModel,
        color: vColor,
        plateNumber: vPlate,
        passengerSeats: Number(vSeats),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setErrorMsg(data.error?.message ?? "গাড়ি যোগ করা যায়নি।");
      return;
    }
    setVModel("");
    setVColor("");
    setVPlate("");
    setSuccessMsg(locale === "bn" ? "গাড়ি যুক্ত হয়েছে।" : "Vehicle added.");
    await loadData();
  };

  const handleSaveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    const res = await fetch("/api/rides/templates", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-user-email": "tanvir@bracbank.com",
      },
      body: JSON.stringify({
        vehicleId: selectedVehicleId,
        routeId: selectedRouteId,
        days,
        departTime,
        seats: Number(seats),
        tripCostPoisha: takaToPoisha(Number(costTaka)),
        womenOnly,
        active: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setErrorMsg(data.error?.message ?? "রাইড তৈরি করা যায়নি।");
      return;
    }
    setSuccessMsg(
      locale === "bn"
        ? "রাইড টেমপ্লেট সেভ হয়েছে এবং ৭ দিনের রাইড কিউ করা হয়েছে।"
        : "Ride template saved and 7-day generation queued."
    );
    await loadData();
    // Poll once after worker finishes rides.generate7d so new rides appear automatically
    setTimeout(() => {
      void loadData();
    }, 1200);
  };

  const toggleDay = (d: number) => {
    setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
      {successMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* R-050 High-Density Power Driver: Vehicle Form */}
        <form onSubmit={handleAddVehicle} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <CarFront className="h-4 w-4 text-teal-700" />
              {locale === "bn" ? "গাড়ি নিবন্ধন" : "Register Vehicle"}
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            {(["CAR", "MICROBUS", "CNG"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setVType(t)}
                className={`rounded-xl border py-2 font-semibold transition ${
                  vType === t
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <input
              required
              value={vModel}
              onChange={(e) => setVModel(e.target.value)}
              placeholder={locale === "bn" ? "মডেল (যেমন: Axio)" : "Model (e.g. Axio)"}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              required
              value={vColor}
              onChange={(e) => setVColor(e.target.value)}
              placeholder={locale === "bn" ? "রং (যেমন: Silver)" : "Color"}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              required
              value={vPlate}
              onChange={(e) => setVPlate(e.target.value)}
              placeholder={locale === "bn" ? "নম্বর প্লেট" : "Plate No."}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <div className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <span>{locale === "bn" ? "যাত্রী আসন (চালক বাদে):" : "Passenger Seats (excl. driver):"}</span>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setVSeats((s) => Math.max(1, s - 1))}
                  className="h-7 w-7 rounded-lg border border-slate-200 font-bold hover:bg-slate-50"
                >
                  -
                </button>
                <span className="w-6 text-center font-bold text-slate-900">{vSeats}</span>
                <button
                  type="button"
                  onClick={() => setVSeats((s) => Math.min(15, s + 1))}
                  className="h-7 w-7 rounded-lg border border-slate-200 font-bold hover:bg-slate-50"
                >
                  +
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-3.5 py-2 font-medium text-white hover:bg-slate-800 transition"
            >
              {locale === "bn" ? "গাড়ি যোগ করুন" : "Add Vehicle"}
            </button>
          </div>
        </form>

        {/* R-050 Ride Template Form */}
        <form onSubmit={handleSaveTemplate} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <CalendarPlus className="h-4 w-4 text-teal-700" />
              {locale === "bn" ? "রাইড টেমপ্লেট তৈরি" : "Create Ride Template"}
            </h3>
            {maxLimitPoisha !== null && (
              <span className="text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full">
                Max Limit: {formatPoishaBDT(maxLimitPoisha)}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <select
              value={selectedVehicleId}
              onChange={(e) => setSelectedVehicleId(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2"
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.model} ({v.plateNumber})
                </option>
              ))}
            </select>
            <select
              value={selectedRouteId}
              onChange={(e) => setSelectedRouteId(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2"
            >
              {routes.map((r) => (
                <option key={r.id} value={r.id}>
                  {locale === "bn" ? r.nameBn : r.nameEn}
                </option>
              ))}
            </select>
            <label className="block space-y-1">
              <span className="text-[11px] font-medium text-slate-600">
                {locale === "bn" ? "ছাড়ার সময়" : "Departure Time"}
              </span>
              <input
                type="time"
                value={departTime}
                onChange={(e) => setDepartTime(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block space-y-1">
                <span className="text-[11px] font-medium text-slate-600">
                  {locale === "bn" ? "আসন" : "Seats"}
                </span>
                <input
                  type="number"
                  min={1}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-medium text-slate-600">
                  {locale === "bn" ? "খরচ (৳)" : "Cost (৳)"}
                </span>
                <input
                  type="number"
                  min={10}
                  value={costTaka}
                  onChange={(e) => setCostTaka(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </label>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DAY_LABELS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => toggleDay(d.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                  days.includes(d.id)
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-slate-50 text-slate-600 border-slate-200"
                }`}
              >
                {locale === "bn" ? d.bn : d.en}
              </button>
            ))}
          </div>

          {/* A2-210 Bento Template Summary */}
          <div className="grid grid-cols-4 gap-2 text-[11px] text-center">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 font-semibold truncate">
              {routes.find((r) => r.id === selectedRouteId)?.code ?? "Route"}
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 font-semibold">
              {departTime}
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 font-semibold">
              {seats} {locale === "bn" ? "আসন" : "Seats"}
            </div>
            <div className="rounded-lg border border-teal-200 bg-teal-50/50 p-1.5 font-bold text-teal-800">
              ৳{costTaka}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-500">
              {maxLimitPoisha !== null &&
                (locale === "bn"
                  ? `সর্বোচ্চ অনুমোদিত খরচ: ${formatPoishaBDT(maxLimitPoisha, "bn")}`
                  : `Max allowed cost: ${formatPoishaBDT(maxLimitPoisha, "en")}`)}
            </span>
            <button
              type="submit"
              disabled={!selectedVehicleId || !selectedRouteId}
              className="rounded-xl bg-teal-700 px-3.5 py-2 font-medium text-white hover:bg-teal-800 disabled:opacity-50 transition"
            >
              {locale === "bn" ? "রাইড তৈরি করুন" : "Save & Generate"}
            </button>
          </div>
        </form>
      </div>

      {/* My Rides (A2-301 7-Day Strip + A2-403 Protected Split) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900">
            {locale === "bn" ? "আমার রাইড (আগামী ৭ দিন)" : "My Rides (Next 7 Days)"}
          </h3>
        </div>

        {/* A2-301 7-Day Calendar Strip */}
        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px]">
          {DAY_LABELS.map((d) => {
            const isActive = days.includes(d.id);
            const isFri = d.id === 5;
            return (
              <div
                key={d.id}
                className={`rounded-lg border p-2 ${
                  isActive
                    ? "bg-teal-50 border-teal-300 font-bold text-teal-900"
                    : "bg-slate-50 border-slate-200 text-slate-400"
                }`}
              >
                <div>{locale === "bn" ? d.bn : d.en}</div>
                <div className="text-[10px]">
                  {isActive ? "Active" : isFri ? "Holiday" : "Off"}
                </div>
              </div>
            );
          })}
        </div>

        {/* A2-403 Split: Regenerated vs Protected */}
        {rides.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
              <div className="font-bold text-emerald-900">
                {locale === "bn"
                  ? `বুকিং-মুক্ত রাইড (${rides.filter((r) => !(r.bookings && r.bookings.length > 0)).length})`
                  : `Unbooked Rides (${rides.filter((r) => !(r.bookings && r.bookings.length > 0)).length})`}
              </div>
              <div className="text-[11px] text-emerald-800">
                {locale === "bn" ? "টেমপ্লেট এডিটে অটো-আপডেট হবে" : "Auto-regenerated on template edit"}
              </div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3">
              <div className="font-bold text-amber-900">
                {locale === "bn"
                  ? `বুকিং-যুক্ত রাইড (${rides.filter((r) => (r.bookings?.length ?? 0) > 0).length})`
                  : `Booked Rides (${rides.filter((r) => (r.bookings?.length ?? 0) > 0).length})`}
              </div>
              <div className="text-[11px] text-amber-800">
                {locale === "bn" ? "সুরক্ষিত (হোস্টকে জানানো হবে)" : "Protected (Host notified before change)"}
              </div>
            </div>
          </div>
        )}
        {/* A5-309: Warm Editorial 12h Reminder Card (Zero Auto-Charge) */}
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
          {locale === "bn"
            ? "অনুগ্রহ করে আপনার রাইডটি 'রাইড শেষ' করুন — অটো-চার্জ করা হবে না। হোস্ট রাইড বাতিল করলে কোনো লেজার এন্ট্রি তৈরি হয় না।"
            : "Please mark your ride as 'End Ride' — no auto-charge will be applied. Host cancellation creates 0 ledger entries."}
        </div>

        {rides.length === 0 ? (
          <p className="text-xs text-slate-500">
            {locale === "bn" ? "এখনো কোনো রাইড তৈরি হয়নি।" : "No generated rides yet."}
          </p>
        ) : (
          <div className="divide-y divide-slate-100 text-xs">
            {rides.map((r) => {
              const rideBookings = r.bookings ?? [];
              const allMarked =
                rideBookings.length === 0 ||
                rideBookings.every((b) => attendanceMap[b.id] === "BOARDED" || attendanceMap[b.id] === "NO_SHOW");
              const boardedCount = rideBookings.filter((b) => attendanceMap[b.id] === "BOARDED").length;
              const noShowCount = rideBookings.filter((b) => attendanceMap[b.id] === "NO_SHOW").length;
              const participantUnits = Math.max(2, boardedCount + 1);
              const perSharePoisha = Math.round(r.costPoisha / participantUnits);
              const boardedSharesPoisha = boardedCount * perSharePoisha;
              const rawNoShowPoisha = Math.round(noShowCount * (r.costPoisha / Math.max(2, rideBookings.length + 1)) * 0.5);
              const maxHostRemainPoisha = Math.max(0, r.costPoisha - boardedSharesPoisha);
              const noShowFeePoisha = Math.min(rawNoShowPoisha, maxHostRemainPoisha);
              const hostNetCreditPoisha = boardedSharesPoisha + noShowFeePoisha;

              return (
                <div key={r.id} className="py-2.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-medium text-slate-900">
                        {locale === "bn" ? r.route.nameBn : r.route.nameEn}
                      </span>
                      <span className="ml-2 text-slate-500">
                        {new Date(r.departureAt).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-600">{r.segments.length} segments</span>
                      <span className="font-medium text-teal-700">
                        {formatPoishaBDT(r.costPoisha, locale)}
                      </span>
                      {r.status === "SCHEDULED" && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              window.dispatchEvent(
                                new CustomEvent("commutesync:fill-cancel-ride", {
                                  detail: { rideId: r.id },
                                })
                              )
                            }
                            className="rounded-lg border border-rose-200 px-2 py-1 text-[11px] font-medium text-rose-700 hover:bg-rose-50"
                          >
                            {locale === "bn" ? "বাতিলে দিন" : "Cancel ID"}
                          </button>
                          <button
                            type="button"
                            disabled={!allMarked}
                          title={
                            !allMarked
                              ? locale === "bn"
                                ? "রাইড শেষ করতে সব যাত্রীর উপস্থিতি চিহ্নিত করুন"
                                : "Mark every accepted rider before ending ride"
                              : undefined
                          }
                          onClick={async () => {
                            setErrorMsg(null);
                            setSuccessMsg(null);
                            const attendance: Record<string, "BOARDED" | "NO_SHOW"> = {};
                            for (const b of rideBookings) {
                              attendance[b.id] = attendanceMap[b.id] ?? "BOARDED";
                            }
                            const res = await fetch(`/api/rides/${r.id}/complete`, {
                              method: "POST",
                              headers: {
                                "content-type": "application/json",
                                "x-user-email": "tanvir@bracbank.com",
                              },
                              body: JSON.stringify({ attendance }),
                            });
                            const data = await res.json();
                            if (!res.ok) {
                              setErrorMsg(data.error?.message ?? "রাইড শেষ করা যায়নি।");
                              return;
                            }
                            setSuccessMsg(
                              locale === "bn"
                                ? "রাইড শেষ হয়েছে এবং লেজার হিসাব কিউ করা হয়েছে।"
                                : "Ride completed and settlement queued."
                            );
                            await loadData();
                          }}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                            allMarked
                              ? "border-teal-600 bg-teal-600 text-white hover:bg-teal-700"
                              : "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"
                          }`}
                          >
                            {locale === "bn" ? "রাইড শেষ" : "End Ride"}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  {r.status === "SCHEDULED" && rideBookings.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
                      {/* A5-101 Left: Explicit উঠেছেন / আসেননি Pill Toggles */}
                      <div className="md:col-span-7 space-y-1.5">
                        {rideBookings.map((b) => {
                          const val = attendanceMap[b.id];
                          return (
                            <div
                              key={b.id}
                              className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <span className="font-semibold text-slate-800">{b.passenger.name}</span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setAttendanceMap((prev) => ({ ...prev, [b.id]: "BOARDED" }))
                                  }
                                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition ${
                                    val === "BOARDED"
                                      ? "bg-emerald-600 text-white border-emerald-600"
                                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                                  }`}
                                >
                                  <UserCheck className="h-3 w-3" />
                                  {locale === "bn" ? "উঠেছেন" : "Boarded"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setAttendanceMap((prev) => ({ ...prev, [b.id]: "NO_SHOW" }))
                                  }
                                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition ${
                                    val === "NO_SHOW"
                                      ? "bg-rose-600 text-white border-rose-600"
                                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                                  }`}
                                >
                                  <UserX className="h-3 w-3" />
                                  {locale === "bn" ? "আসেননি" : "No-Show"}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                        {!allMarked && (
                          <p className="text-[11px] text-amber-700">
                            {locale === "bn"
                              ? "সব যাত্রীর উপস্থিতি চিহ্নিত করলে 'রাইড শেষ' বাটন চালু হবে।"
                              : "Mark every accepted rider to unlock End Ride."}
                          </p>
                        )}
                      </div>

                      {/* A5-201 Right: Live Settlement Receipt */}
                      <div className="md:col-span-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 divide-y divide-dashed divide-slate-200 font-mono text-[11px]">
                        <div className="px-3 py-1.5 flex justify-between font-bold text-slate-800">
                          <span>SETTLEMENT RECEIPT</span>
                          <span>{formatPoishaBDT(r.costPoisha, locale)}</span>
                        </div>
                        <div className="px-3 py-1.5 flex justify-between text-slate-600">
                          <span>Boarded Shares ({boardedCount})</span>
                          <span>{formatPoishaBDT(boardedSharesPoisha, locale)}</span>
                        </div>
                        <div className="px-3 py-1.5 flex justify-between text-amber-700">
                          <span>50% No-Show Fee ({noShowCount})</span>
                          <span>{formatPoishaBDT(noShowFeePoisha, locale)}</span>
                        </div>
                        <div className="px-3 py-1.5 flex justify-between font-bold text-emerald-700">
                          <span>Host Net Credit</span>
                          <span>+{formatPoishaBDT(hostNetCreditPoisha, locale)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* A5-401: Immutable Lock + Moderator Adjustment Banner */}
        <div className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-700 flex items-center gap-2.5">
          <Lock className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>
            {locale === "bn"
              ? "অপরিবর্তনীয় লেজার: এন্ট্রি মোছা বা এডিট করা যায় না; ভুল হলে মডারেটর কারণসহ ADJUSTMENT দেবেন।"
              : "Immutable Ledger: Entries cannot be edited or deleted; if needed, a Moderator issues an ADJUSTMENT with a reason."}
          </span>
        </div>
      </div>
    </motion.section>
  );
});
