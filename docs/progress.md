# CommuteSync — Alamin (`feature/alamin`) Progress

| Task | Title | Status | Notes |
| :--- | :--- | :--- | :--- |
| A-00 | প্রস্তুতি ও বেসলাইন CI | `DONE` | Spec saved, `vitest` + `framer-motion` + `leaflet` + `react-leaflet` + `recharts` + `zod` installed, `typecheck` & `build` passed |
| A-01 | Worker, queue ও স্টপ | `DONE` | Docker Postgres (`commutesync-pg`), `pg-boss` on `DIRECT_URL`, `/wake` (`401` guard) & `/health`, 3-retry backoff, Kuril↔Malibag pilot routes (`needsCheck`), Leaflet StopPicker UI, 4/4 `vitest` rules passed |
| A-02 | রাইড তৈরি | `DONE` | `updateSegmentSeatsTx`, seat/cost/60m-conflict validation, `rides.generate7d` (idempotent + holidays), `/api/vehicles` & `/api/rides/templates`, `HostRideManager` UI, 5/5 `vitest` rules passed |
| A-03 | রুট ম্যাচিং | `DONE` | `matchRidesPure` (7 hard filters, exact 45/35/20 scoring, zero-div guard, max 20), `match.compute` worker job, `/api/preferences`, `RouteMatcherWidget` UI, 5/5 `vitest` rules passed |
| A-04 | খরচ ভাগের সূত্র | `DONE` | `splitTrip` & `quoteMaxShare` in `@commutesync/core`, `/api/cost-quote`, `CostQuoteCard` Recharts UI, 4/4 `vitest` rules passed (incl. 300 -> 120/120/60 & 100 random invariants) |
| A-05 | ট্রিপ শেষ ও লেজার | `DONE` | `computeRideSettlement` (50% late/no-show capped at hostShare), idempotent `ride.settle`, `/api/rides/[rideId]/complete`, `/api/ledger/adjustment`, 3/3 `vitest` rules passed |
| A-06 | মাসিক statement | `DONE` | `computeMonthlyStatementsPure` (`dueAt + 7d`), `cost.monthly` worker job, `/api/statements` (দিয়েছি/পেয়েছি/পাইনি + dispute Report), `/api/statements/cron` (`CRON_SECRET` `401` guard), 3/3 `vitest` rules passed |
| A-07 | বকেয়া ও সংযোগ | `DONE` | `hasOverdue` / `hasOverdueStatement`, `/api/overdue` lock check, `OverdueBanner` UI, full E2E `vitest` (booking -> settle -> statement -> overdue lock -> paid -> unlock) passed |
| A-08 | Worker ডিপ্লয় | `DONE` | `apps/worker/render.yaml`, `sanitizeJobError` (no secret leaks), `/api/worker/jobs` (last 20 jobs, `MODERATOR` `403` guard), `ModeratorWorkerMonitor` UI, `vitest` passed |
| A-09 | নির্ধারিত pickup point | `DONE` | Approved-only `/api/stops`, `/api/stops/manage` (50m nearby dedupe, unapproved proposal, future-ride soft-disable), `ModeratorStopManager` UI, `vitest` passed |
| A-10 | Waitlist ও বিকল্প | `DONE` | `pickNextWaitlistCandidate` (FIFO full-path check, 15m rollover), `/api/waitlist` (`hasOverdue` lock, `sendNotification`, transit fallback), `WaitlistPanel` UI, 3/3 `vitest` rules passed |
| A-11 | Demand Pool ও সিএনজি শেয়ার | `DONE` | `canJoinDemandPool`, `maskPoolContacts` (phone hidden until `ACTIVE`), `splitCngFareEqual`, `demand.aggregate` worker job, `/api/demand-pools`, `DemandPoolPanel`, 3/3 `vitest` passed |
| A-12 | Reliability record | `DONE` | `computeReliabilitySummary` & `reliabilityOf` (`<5` -> `0.8` "নতুন সদস্য", last 20 cap, `>2h` cancel excluded), `/api/reliability` (appeal & moderator exclude + dedupe), `ReliabilityPanel`, 3/3 `vitest` passed |
| A-13 | README ও ডেমো | `DONE` | Updated `seed.ts` (1 institution, 1 moderator, 3 hosts, 6 passengers, pilot routes), `README.md` (Mermaid diagram, formulas, setup, honest limitations), `vitest` (36/36), `npm run ci`, and live browser check |
