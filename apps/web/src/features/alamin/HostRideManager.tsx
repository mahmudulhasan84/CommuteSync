"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CarFront, CalendarPlus, ShieldAlert, CheckCircle2, Sparkles } from "lucide-react";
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
  licenseNumber?: string | null;
  docsVerified?: boolean;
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
  const [vLicense, setVLicense] = useState("");
  const [vDocDataUrl, setVDocDataUrl] = useState<string | null>(null);
  const [vDocName, setVDocName] = useState("");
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
    const res = await fetch("/api/rides/templates");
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
      },
      body: JSON.stringify({
        type: vType,
        model: vModel,
        color: vColor,
        plateNumber: vPlate,
        passengerSeats: Number(vSeats),
        ...(vLicense.trim() ? { licenseNumber: vLicense.trim() } : {}),
        ...(vDocDataUrl ? { fitnessDocUrl: vDocDataUrl } : {}),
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
    setVLicense("");
    setVDocDataUrl(null);
    setVDocName("");
    setSuccessMsg(
      locale === "bn"
        ? "গাড়ি যুক্ত হয়েছে — মডারেটর লাইসেন্স ও কাগজ অনুমোদন না দিলে রাইড চালু হবে না।"
        : "Vehicle added — moderator must approve license & papers before rides can go live."
    );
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <input
              required
              value={vModel}
              onChange={(e) => setVModel(e.target.value)}
              placeholder={locale === "bn" ? "মডেল (যেমন: Axio)" : "Model (e.g. Axio)"}
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900"
            />
            <input
              required
              value={vColor}
              onChange={(e) => setVColor(e.target.value)}
              placeholder={locale === "bn" ? "রং (যেমন: Silver)" : "Color"}
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900"
            />
            <input
              required
              value={vPlate}
              onChange={(e) => setVPlate(e.target.value)}
              placeholder={locale === "bn" ? "নম্বর প্লেট" : "Plate No."}
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900"
            />
          </div>
          <input
            value={vLicense}
            onChange={(e) => setVLicense(e.target.value)}
            placeholder={
              locale === "bn"
                ? "ড্রাইভিং লাইসেন্স নম্বর (রাইড চালুর আগে মডারেটর যাচাই করবে)"
                : "Driving license number (verified by moderator before rides go live)"
            }
            className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
          />
          <label className="block space-y-1 text-[11px] text-slate-600">
            <span>
              {locale === "bn"
                ? "গাড়ির কাগজ / ফিটনেস ছবি (JPG/PNG, সর্বোচ্চ 500 KB — সিদ্ধান্তের পর মুছে যাবে)"
                : "Vehicle paper / fitness photo (JPG/PNG, max 500 KB — auto-deleted after review)"}
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                  setVDocDataUrl(null);
                  setVDocName("");
                  return;
                }
                if (file.size > 500 * 1024) {
                  setErrorMsg(
                    locale === "bn"
                      ? "ছবির সাইজ ৫০০ KB-এর মধ্যে হতে হবে।"
                      : "Document photo must be 500 KB or smaller."
                  );
                  e.target.value = "";
                  return;
                }
                const reader = new FileReader();
                reader.onload = () => {
                  if (typeof reader.result === "string") {
                    setVDocDataUrl(reader.result);
                    setVDocName(file.name);
                  }
                };
                reader.readAsDataURL(file);
              }}
              className="block w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
            />
            {vDocName && (
              <span className="text-[11px] font-medium text-teal-700">✓ {vDocName}</span>
            )}
          </label>
          {vehicles.length > 0 && (
            <div className="space-y-1 pt-1">
              {vehicles.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[11px]"
                >
                  <span className="truncate font-medium text-slate-800">
                    {v.model} ({v.plateNumber})
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      v.docsVerified
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {v.docsVerified
                      ? locale === "bn"
                        ? "অনুমোদিত"
                        : "Verified"
                      : locale === "bn"
                      ? "অনুমোদনের অপেক্ষায়"
                      : "Pending Approval"}
                  </span>
                </div>
              ))}
            </div>
          )}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <label className="block space-y-1">
              <span className="text-[11px] font-medium text-slate-600">
                {locale === "bn" ? "গাড়ি" : "Vehicle"}
              </span>
              <select
                value={selectedVehicleId}
                onChange={(e) => setSelectedVehicleId(e.target.value)}
                className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900"
              >
                {vehicles.length === 0 ? (
                  <option value="">
                    {locale === "bn" ? "আগে গাড়ি যোগ করো" : "Add a vehicle first"}
                  </option>
                ) : (
                  vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.model} ({v.plateNumber})
                    </option>
                  ))
                )}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-medium text-slate-600">
                {locale === "bn" ? "রুট" : "Route"}
              </span>
              <select
                value={selectedRouteId}
                onChange={(e) => setSelectedRouteId(e.target.value)}
                className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900"
              >
                {routes.length === 0 ? (
                  <option value="">
                    {locale === "bn" ? "রুট লোড হচ্ছে..." : "Loading routes..."}
                  </option>
                ) : (
                  routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {locale === "bn" ? r.nameBn : r.nameEn}
                    </option>
                  ))
                )}
              </select>
            </label>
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

      {/* My Rides */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === "bn" ? "আমার রাইড (আগামী ৭ দিন)" : "My Rides (Next 7 Days)"}
        </h3>
        {rides.length === 0 ? (
          <p className="text-xs text-slate-500">
            {locale === "bn" ? "এখনো কোনো রাইড তৈরি হয়নি।" : "No generated rides yet."}
          </p>
        ) : (
          <div className="divide-y divide-slate-100 text-xs">
            {rides.map((r) => (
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
                      <button
                        type="button"
                        onClick={async () => {
                          setErrorMsg(null);
                          setSuccessMsg(null);
                          const attendance: Record<string, "BOARDED" | "NO_SHOW"> = {};
                          for (const b of r.bookings ?? []) {
                            attendance[b.id] = attendanceMap[b.id] ?? "BOARDED";
                          }
                          const res = await fetch(`/api/rides/${r.id}/complete`, {
                            method: "POST",
                            headers: {
                              "content-type": "application/json",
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
                        className="rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                      >
                        {locale === "bn" ? "রাইড শেষ" : "End Ride"}
                      </button>
                    )}
                  </div>
                </div>
                {r.status === "SCHEDULED" && (r.bookings?.length ?? 0) > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
                    {/* L-002 Left: Explicit উঠেছেন / আসেননি Pill Toggles */}
                    <div className="md:col-span-7 space-y-1.5">
                      {r.bookings!.map((b) => {
                        const val = attendanceMap[b.id] ?? "BOARDED";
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
                                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition ${
                                  val === "BOARDED"
                                    ? "bg-emerald-600 text-white border-emerald-600"
                                    : "bg-white text-slate-700 border-slate-300"
                                }`}
                              >
                                {locale === "bn" ? "উঠেছেন" : "Boarded"}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setAttendanceMap((prev) => ({ ...prev, [b.id]: "NO_SHOW" }))
                                }
                                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition ${
                                  val === "NO_SHOW"
                                    ? "bg-rose-600 text-white border-rose-600"
                                    : "bg-white text-slate-700 border-slate-300"
                                }`}
                              >
                                {locale === "bn" ? "আসেননি" : "No-Show"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* L-002 Right: Live Settlement Receipt Preview */}
                    <div className="md:col-span-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 divide-y divide-dashed divide-slate-200 font-mono text-[11px]">
                      <div className="px-3 py-1.5 flex justify-between font-bold text-slate-800">
                        <span>SETTLEMENT RECEIPT</span>
                        <span>{formatPoishaBDT(r.costPoisha, locale)}</span>
                      </div>
                      <div className="px-3 py-1.5 flex justify-between text-slate-600">
                        <span>Boarded Riders</span>
                        <span>{r.bookings!.filter((b) => (attendanceMap[b.id] ?? "BOARDED") === "BOARDED").length}</span>
                      </div>
                      <div className="px-3 py-1.5 flex justify-between text-amber-700">
                        <span>No-Show (50% Fee)</span>
                        <span>{r.bookings!.filter((b) => attendanceMap[b.id] === "NO_SHOW").length}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
});
