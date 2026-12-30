# CommuteSync — Mahmud Progress Tracker (`H-00..H-14`)

Branch: `feature/mahmud` (কখনো অনুমতি ছাড়া `main`-এ মার্জ করা হবে না)
Schema: বিদ্যমান ফ্রিজড `packages/db/prisma/schema.prisma` অপরিবর্তিত রাখা হয়েছে।
Default language: **English (`en`)** + বাংলা (`bn`) টগল।

| টাস্ক | নাম | অবস্থা | বাস্তবায়ন সারাংশ |
| --- | --- | --- | --- |
| H-00 | প্রস্তুতি ও UI Audit | ✅ সম্পন্ন | `docs/ui-audit.md` ও `docs/tasks/Hameem_Antigravity_Spec.md` সংরক্ষিত |
| H-01 | লগইন ও ইমেইল OTP | ✅ কোড ও টেস্ট সম্পন্ন | `auth/register`, `otp/verify`, `otp/resend`, `login`, `logout`, `me`, `/login` |
| H-02 | ID যাচাই | ✅ কোড ও টেস্ট সম্পন্ন | `id-review`, `mod/id-reviews`, `mod/id-reviews/[id]/image`, `decision`, `/pending-verification` |
| H-03 | রোল ও অনুমতি | ✅ কোড ও টেস্ট সম্পন্ন | `requireUser(role)` DB-fresh guard, cross-org `404`, `/forbidden` |
| H-04 | সিট বুকিং অনুরোধ | ✅ কোড ও টেস্ট সম্পন্ন | ৯-ধাপের ভ্যালিডেটর + `POST /api/bookings`, `GET /api/bookings/mine` |
| H-05 | Accept, reject, বাতিল ও সিট lock | ✅ কোড ও টেস্ট সম্পন্ন | atomic `$transaction` seat lock + `accept`, `reject`, `cancel`, `rides/[id]/cancel` |
| H-06 | মডারেটর প্যানেল | ✅ কোড ও টেস্ট সম্পন্ন | `mod/reports`, `resolve` (self-block), `suspend`, read-only `mod/audit-logs` |
| H-07 | Notification | ✅ কোড ও টেস্ট সম্পন্ন | `api/notifications`, ইমেইল হুইটলিস্ট, `NotificationPanel` (30s visible-tab poll) |
| H-08 | ম্যাচ থেকে বুকিং | 🟡 API প্রস্তুত | `POST /api/bookings` server-side re-validation ও stub ready; `A-03` মার্জের পর চূড়ান্ত সংযোগ |
| H-09 | ওয়েব ডিপ্লয় | ✅ প্রস্তুতি সম্পন্ন | `env.ts` validator, `/privacy` (প্রাইভেসি, শর্ত, শিক্ষামূলক প্রকল্প); Vercel deploy বাকি |
| H-10 | Skip Today | ✅ কোড ও টেস্ট সম্পন্ন | ২ ঘণ্টার রুল + `cancelType = SKIP_TODAY` (`bookings/[id]/cancel`) |
| H-11 | Boarding PIN | ✅ কোড ও টেস্ট সম্পন্ন | ৪-সংখ্যার PIN, ৫-ভুল চেক, Host থেকে PIN বাদ (`bookings/[id]/checkin`) |
| H-12 | SOS | ✅ কোড ও টেস্ট সম্পন্ন | `api/sos`, `SosHoldButton` (2s hold, `tel:999`, নিরাপদ বাংলা বার্তা) |
| H-13 | Women-only, block, report | ✅ কোড ও টেস্ট সম্পন্ন | `api/blocks` (bidirectional silent block + future booking cancel), gender lock (`auth/me`) |
| H-14 | বাংলা ভাষা ও PWA | ✅ প্রস্তুতি সম্পন্ন | `manifest.webmanifest`, `OfflineNotice`, English default + বাংলা toggle, DB language save |

## যাচাই
- `npx.cmd tsx --test apps/web/src/features/mahmud/lib/rules.test.ts` → **15 / 15 passed**
- `npm.cmd run ci` → সকল ওয়ার্কস্পেস typecheck ও production build চেক করা হয়েছে।
- **নোট (Schema অপরিবর্তিত):** `pinLockedUntil` কলাম স্কিমায় না থাকায় ১০ মিনিটের টাইম-বেসড লকআউট যুক্ত করতে পরে schema অনুমোদন লাগবে; বাকি সব লজিক, ৫-অ্যাটেম্পট ট্র্যাকিং ও ভ্যালিডেশন ইতিমধ্যেই সক্রিয়।
