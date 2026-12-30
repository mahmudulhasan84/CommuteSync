# CommuteSync — Mahmud Progress Tracker (`H-00..H-14`)

Branch: `feature/mahmud` (কখনো অনুমতি ছাড়া `main`-এ মার্জ করা হবে না)
Schema: বিদ্যমান ফ্রিজড `packages/db/prisma/schema.prisma` অপরিবর্তিত রাখা হয়েছে।
Default language: **English (`en`)** + বাংলা (`bn`) টগল।

| টাস্ক | নাম | অবস্থা | বাস্তবায়ন সারাংশ |
| --- | --- | --- | --- |
| H-00 | প্রস্তুতি ও UI Audit | ✅ সম্পন্ন | `docs/ui-audit.md` ও `docs/tasks/Hameem_Antigravity_Spec.md` সংরক্ষিত |
| H-01 | লগইন ও ইমেইল OTP | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `/register` (BD phone + 6-digit OTP + 60s resend), `/login`, `/reset-password`, `auth/*` API |
| H-02 | ID যাচাই | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `/verify` (বাধ্যতামূলক সম্মতি চেকবক্স, Zero-NID নোটিশ, JPG/PNG ≤1 MB চেক, আসল `POST /api/id-review`), `/pending-verification`, `mod/id-reviews/*` API |
| H-03 | রোল ও অনুমতি | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `Navbar.tsx` role-aware auth/menu status (`/api/auth/me` + logout), `requireUser(role)` DB-fresh guard, cross-org `404`, `/forbidden` |
| H-04 | সিট বুকিং অনুরোধ | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `MyBookingsPanel.tsx` (Upcoming/Past, status badges, Book a Seat ফর্ম), ৯-ধাপের ভ্যালিডেটর + `POST /api/bookings`, `GET /api/bookings/mine` |
| H-05 | Accept, reject, বাতিল ও সিট lock | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `HostControlsPanel.tsx` (কারণসহ পুরো রাইড বাতিল), atomic `$transaction` seat lock + `accept`, `reject`, `cancel`, `rides/[id]/cancel` |
| H-06 | মডারেটর প্যানেল | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `ModeratorSafetyPanel.tsx` (Reports সমাধান/খারিজ, Users স্থগিত/প্রত্যাহার, read-only Audit Log) + `mod/*` API |
| H-07 | Notification | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `NotificationPanel.tsx` (30s visible-tab poll), `api/notifications`, ইমেইল হুইটলিস্ট |
| H-08 | ম্যাচ থেকে বুকিং | 🟡 আলামিন ভাইয়ের `A-03`-এর অপেক্ষায় | `POST /api/bookings` server-side re-validation ও stub ready; `A-03` মার্জের পর লাইভ match-card সংযোগ বাকি |
| H-09 | ওয়েব ডিপ্লয় | ✅ ফ্রন্টএন্ড প্রস্তুতি সম্পন্ন | `env.ts` validator, `/privacy` (প্রাইভেসি, শর্ত, শিক্ষামূলক প্রকল্প), `Footer.tsx` লিংক; Vercel deploy কনফিগ বাকি |
| H-10 | Skip Today | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `MyBookingsPanel.tsx`-এ ১-ট্যাপ Skip Today + ২ ঘণ্টা ফ্রি বনাম লেট-ফি কনফার্মেশন + `bookings/[id]/cancel` |
| H-11 | Boarding PIN | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | Rider-এ show/hide PIN স্ট্যাটাস, Host-এ ৪-সংখ্যার PIN check-in ফর্ম (`bookings/[id]/checkin`), ৫-ভুল চেক |
| H-12 | SOS | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | `SosHoldButton.tsx` (2s hold, `tel:999`, নিরাপদ বাংলা বার্তা), `ModeratorSafetyPanel.tsx`-এ পিন করা SOS অ্যালার্ট তালিকা + `api/sos` |
| H-13 | Women-only, block, report | ✅ ফ্রন্টএন্ড + ব্যাকএন্ড সম্পন্ন | Host-এ Women-only টগল ও নীতি নোট, Rider-এ ৫-ক্যাটাগরি Report মোডাল ও নীরব Block বাটন + `api/blocks`, `api/mod/reports` |
| H-14 | বাংলা ভাষা ও PWA | ✅ ফ্রন্টএন্ড প্রস্তুতি সম্পন্ন | `manifest.webmanifest`, `layout.tsx`-এ manifest লিংক, `OfflineNotice.tsx`, English default + বাংলা toggle, DB language save |

## যাচাই
- `npx.cmd tsx --test apps/web/src/features/mahmud/lib/rules.test.ts` → **15 / 15 passed**
- `npm.cmd run ci` → সকল ওয়ার্কস্পেস typecheck ও production build চেক করা হয়েছে।
- **নোট (Schema অপরিবর্তিত):** `pinLockedUntil` কলাম স্কিমায় না থাকায় ১০ মিনিটের টাইম-বেসড লকআউট যুক্ত করতে পরে schema অনুমোদন লাগবে; বাকি সব লজিক, ৫-অ্যাটেম্পট ট্র্যাকিং ও ভ্যালিডেশন ইতিমধ্যেই সক্রিয়।
