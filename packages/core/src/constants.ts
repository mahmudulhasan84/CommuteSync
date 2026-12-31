/**
 * Shared domain constants for CommuteSync.
 * DO NOT change units or timezone without both Mahmud & Alamin agreeing.
 */
export const APP_TIMEZONE = "Asia/Dhaka";
export const DHAKA_UTC_OFFSET_MINUTES = 6 * 60; // UTC+6 (no DST in Bangladesh)

export const LATE_CANCEL_WINDOW_HOURS = 2;
export const LATE_CANCEL_WINDOW_MS = LATE_CANCEL_WINDOW_HOURS * 60 * 60 * 1000;
export const LATE_CANCEL_FEE_RATIO = 0.5; // 50% late cancel charge (A-05)

export const OVERDUE_STATEMENT_DAYS = 7; // A-07 overdue check
export const MAX_ID_UPLOAD_BYTES = 1 * 1024 * 1024; // 1 MB (H-02)
export const MAX_PIN_ATTEMPTS = 5; // H-11 lockout threshold

export type VehicleCategory = "CAR" | "MICROBUS" | "CNG";

/**
 * A-02: Max allowed trip cost per km (in poisha) by vehicle type.
 * Can be overridden at runtime via AuditLog (entityType = "APP_CONFIG").
 */
export const MAX_RATE_POISHA_PER_KM: Record<VehicleCategory, number> = {
  CAR: 3500, // ৳35 / km
  MICROBUS: 5000, // ৳50 / km
  CNG: 2500, // ৳25 / km
};

/** Default active weekdays: Sun (0) through Thu (4) in Bangladesh */
export const DEFAULT_ACTIVE_WEEKDAYS = [0, 1, 2, 3, 4] as const;

/** Default Bangladesh public holidays (YYYY-MM-DD in Asia/Dhaka) */
export const DEFAULT_HOLIDAYS_DHAKA: string[] = [
  "2026-02-21",
  "2026-03-26",
  "2026-04-14",
  "2026-05-01",
  "2026-12-16",
  "2026-12-25",
];

/**
 * Money conversion helpers.
 * All DB columns and backend calculations MUST store integer poisha (1 BDT = 100 poisha).
 */
export function takaToPoisha(taka: number): number {
  return Math.round(taka * 100);
}

export function poishaToTaka(poisha: number): number {
  return poisha / 100;
}

export function formatPoishaBDT(poisha: number, locale: "en" | "bn" = "en"): string {
  const taka = poishaToTaka(poisha);
  const formatted = Math.round(taka).toLocaleString(locale === "bn" ? "bn-BD" : "en-IN");
  return `৳${formatted}`;
}
