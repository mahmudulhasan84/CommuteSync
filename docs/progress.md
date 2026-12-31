# CommuteSync — Alamin (`feature/alamin`) & Mahmud (`feature/mahmud`) Progress

## Part 1: Alamin (`A-00..A-13`)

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

---

## Part 2: Mahmud (`H-00..H-14`)

Branch: `feature/mahmud` (কখনো অনুমতি ছাড়া `main`-এ মার্জ করা হবে না)
Schema: বিদ্যমান ফ্রিজড `packages/db/prisma/schema.prisma` অপরিবর্তিত রাখা হয়েছে।
Default language: **English (`en`)** + বাংলা (`bn`) টগল।

| টাস্ক | নাম | অবস্থা | বাস্তবায়ন সারাংশ |
| --- | --- | --- | --- |
| H-00 | প্রস্তুতি ও UI Audit | ✅ সম্পন্ন | `docs/ui-audit.md` ও `docs/tasks/Hameem_Antigravity_Spec.md` সংরক্ষিত |
| H-01 | লগইন ও ইমেইল OTP | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `/register` (BD phone ভ্যালিডেশন + অরফ্যান রোলব্যাক + 6-digit OTP + 60s resend), `/login`, `/reset-password` (Step 1 OTP + Step 2 নতুন পাসওয়ার্ড), `auth/*` API (enumeration প্রতিরোধ, suspended ব্লক, gender enum ভ্যালিডেশন) |
| H-02 | ID যাচাই | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `/verify` (হার্ডকোডেড ডেমো ডিফল্ট সরানো, সম্মতি চেকবক্স, Zero-NID নোটিশ, JPG/PNG ≤1 MB চেক, আসল `POST /api/id-review`), `/dashboard/moderator`-এ লাইভ `/api/mod/id-reviews*` কিউ + প্রাইভেট ইমেজ প্রিভিউ + অনুমোদন/বাতিল সিদ্ধান্ত |
| H-03 | রোল ও অনুমতি | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `Navbar.tsx` role-aware auth/menu status (`/api/auth/me` + logout), `requireUser(role)` DB-fresh guard, cross-org `404`, `/forbidden` |
| H-04 | সিট বুকিং অনুরোধ | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `MyBookingsPanel.tsx` (Upcoming/Past, status badges, Book a Seat ফর্ম), `POST /api/bookings` (রি-বুকিং `CANCELLED`/`REJECTED` হ্যান্ডলিংসহ), `GET /api/bookings/mine` |
| H-05 | Accept, reject, বাতিল ও সিট lock | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `/dashboard/host`-এ লাইভ `/api/bookings/host` + accept/reject; `accept` এ `isBlockedDb`/verified/segments চেক, `cancel`-এ `ride.status === "SCHEDULED"` চেক, `rides/[id]/cancel`-এ `AuditLog` এন্ট্রি |
| H-06 | মডারেটর প্যানেল | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `ModeratorSafetyPanel.tsx` (Reports সমাধান/খারিজ, `GET /api/mod/users` থেকে সদস্য তালিকা সিলেক্ট, self-suspend ব্লক, session revoke, যাত্রী নোটিফিকেশন, safe UNSUSPEND, read-only Audit Log) + `mod/*` API |
| H-07 | Notification | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `NotificationPanel.tsx` (30s visible-tab poll + "Mark all read" বাটন), `api/notifications`, ইমেইল SMTP→Resend fallback ও DB email lookup |
| H-08 | ম্যাচ থেকে বুকিং | 🟡 আলামিন ভাইয়ের `A-03`-এর অপেক্ষায় | `POST /api/bookings` server-side re-validation ও isolated `stubs.ts` ready; `A-03` মার্জের পর লাইভ match-card সংযোগ বাকি |
| H-09 | ওয়েব ডিপ্লয় | ✅ ফ্রন্টএন্ড প্রস্তুতি সম্পন্ন | `env.ts` validator, `/privacy` (প্রাইভেসি, শর্ত, শিক্ষামূলক প্রকল্প), `Footer.tsx` লিংক; Vercel deploy কনফিগ বাকি |
| H-10 | Skip Today | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `MyBookingsPanel.tsx`-এ `isTodayInDhaka` গেটেড ১-ট্যাপ Skip Today + ২ ঘণ্টা ফ্রি বনাম লেট-ফি কনফার্মেশন + `bookings/[id]/cancel` |
| H-11 | Boarding PIN | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | Rider-এ show/hide PIN স্ট্যাটাস, Host-এ ৪-সংখ্যার PIN check-in ফর্ম (`bookings/[id]/checkin`), `attempts >= 5` স্থায়ী লকআউট |
| H-12 | SOS | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `SosHoldButton.tsx` (`slots.tsx`-এ `POST /api/sos` wired when `rideId` present + নিরাপদ `999` ফলব্যাক), `api/sos`-এ একই প্রতিষ্ঠানের মডারেটর নোটিফিকেশন, `ModeratorSafetyPanel.tsx`-এ null-safe রুট + Acknowledge/Resolve বাটন (`PATCH /api/sos/[id]`) |
| H-13 | Women-only, block, report | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | Host-এ Women-only টগল ও নীতি নোট, Rider-এ ৫-ক্যাটাগরি Report মোডাল, নীরব Block বাটন ও Blocked Members/Unblock তালিকা (`GET`/`DELETE /api/blocks`), `POST /api/blocks`-এ `sameInstitution` চেক |
| H-14 | বাংলা ভাষা ও PWA | ✅ ফ্রন্টএন্ড প্রস্তুতি সম্পন্ন | `manifest.webmanifest` (`/icon.svg`), `sw.js` (`/api/*` বাইপাস), `layout.tsx`-এ গ্লোবাল `OfflineNotice`, English default + বাংলা toggle ও `PATCH /api/auth/me` সাইলেন্ট DB sync, ৭টি `ORGANIZATIONS` seed |

## যাচাই
- `npx.cmd tsx --test apps/web/src/features/mahmud/lib/rules.test.ts` → **15 / 15 passed**
- `npm.cmd run ci` → **passed** (`@commutesync/core`, `@commutesync/db`, `@commutesync/worker`, `@commutesync/web` typecheck + production build)।
- `git diff --name-only main` → Alamin-এর ফোল্ডার বা `schema.prisma`-তে কোনো পরিবর্তন নেই।
- **নোট (Schema অপরিবর্তিত):** `pinLockedUntil` কলাম স্কিমায় না থাকায় `attempts >= 5` দিয়েই স্থায়ী লকআউট নিশ্চিত করা হয়েছে; ১০ মিনিটের অটো-আনলক টাইমারের জন্য পরে schema অনুমোদন লাগবে।
