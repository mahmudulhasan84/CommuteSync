# CommuteSync — H-00 UI Audit (`docs/ui-audit.md`)

**Framework Check:** Next.js 15.5.31 (App Router) + React 19 + TypeScript + Tailwind CSS v4 — `apps/web/` (Monorepo ✅)।

## বিদ্যমান স্ক্রিনগুলোর অডিট

| নাম | ঠিকানা (Route) | প্রদর্শিত ডেটা | বাটন ও অ্যাকশন | নকল (Mock) ডেটা উৎস |
| --- | --- | --- | --- | --- |
| ওপেনিং / ল্যান্ডিং পেজ | `/` | ৩টি ঢাকা করিডোর, হোস্ট তালিকা, তুলনামূলক টেবিল, মাসিক খরচ ক্যালকুলেটর | করিডোর ট্যাব, স্টপেজ ক্লিক, Request seat, স্লাইডার, EN/বাংলা টগল, Verify ID | `src/lib/data.ts` (`CORRIDORS`, `HOST_LISTINGS`, `COMPARISON_ROWS`) |
| প্রাতিষ্ঠানিক যাচাইকরণ | `/verify` | প্রতিষ্ঠান তালিকা, রোল পছন্দ, OTP, ID আপলোড, কমিউনিটি পাস প্রিভিউ | রোল নির্বাচন, Continue, File pick, Submit for moderator check | লোকাল React state + `ORGANIZATIONS`, `CORRIDORS` |
| যাত্রী ড্যাশবোর্ড | `/dashboard/rider` | রবি–বৃহস্পতি আসন, সক্রিয় রাইড ম্যাপ, মাসিক লেজার | সাপ্তাহিক দিন টগল | লোকাল React state + হার্ডকোডেড `ledgerRows` |
| রাইড হোস্ট কনসোল | `/dashboard/host` | আসন লেআউট, পুল খরচ, যাত্রী অনুরোধ তালিকা | Approve seat, Decline | `INITIAL_HOST_REQUESTS` + হার্ডকোডেড `monthlyPool` |
| মডারেটর প্যানেল | `/dashboard/moderator` | পেন্ডিং ID কিউ, ব্যাকগ্রাউন্ড ওয়ার্কার স্ট্যাটাস, করিডোর সংখ্যা | Approve, Reject | `INITIAL_VERIFICATION_QUEUE` + হার্ডকোডেড ওয়ার্কার মেট্রিক্স |

## স্পেসিফিকেশনের তুলনায় অনুপস্থিত স্ক্রিন (নিজে তৈরি না করে তালিকাভুক্ত)

| টাস্ক | প্রয়োজনীয় স্ক্রিন | বর্তমান অবস্থা |
| --- | --- | --- |
| H-01 | লগইন, রেজিস্টার, OTP ও পাসওয়ার্ড রিসেট পেজ | নেই |
| H-02 | ‘অপেক্ষমাণ’ (Pending verification) গেট পেজ | নেই |
| H-03 | ‘অনুমতি নেই’ (403 Forbidden) পেজ | নেই |
| H-04 | রাইডের বিবরণ ও বুকিং নিশ্চিতকরণ পেজ, ‘আমার বুকিং’ (আসন্ন ও আগের) | নেই (ড্যাশবোর্ডে শুধু সাপ্তাহিক টগল আছে) |
| H-06 | রিপোর্ট তালিকা, ব্যবহারকারী suspend ও Audit Log ভিউ | নেই (শুধু ID কিউ আছে) |
| H-07 | Notification ঘণ্টা ও ড্রপডাউন/তালিকা | নেই |
| H-09 | প্রাইভেসি নীতি, শর্তাবলি ও ‘শিক্ষামূলক প্রকল্প’ পেজ | নেই |
| H-10 | Skip Today এক-ট্যাপ বাটন ও চার্জ নিশ্চিতকরণ | নেই |
| H-11 | যাত্রীর Boarding PIN ভিউ ও Host-এর PIN ইনপুট | নেই |
| H-12 | ২ সেকেন্ড চেপে ধরার SOS বাটন ও ৯৯৯ লিংক | নেই |
| H-13 | Women-only টগল, Block ও Report বাটন | নেই |
| H-14 | `manifest.webmanifest`, service worker ও offline নোটিশ | নেই |

## Schema অ্যালাইনমেন্ট প্রস্তাব (অনুমোদনের অপেক্ষায়)

বর্তমান `packages/db/prisma/schema.prisma` বনাম `Hameem_Antigravity_Spec.md`-এর পার্থক্য:
1. `BookingStatus`: `PENDING` → `REQUESTED` এবং `EXPIRED` যোগ করা।
2. `RideStatus`: `IN_PROGRESS` → `STARTED`।
3. `RideSegment`: `fromSeq, toSeq` → একক `seq` (`seq >= fromSeq AND seq < toSeq AND seatsLeft > 0`)।
4. `User`: `phone String? @unique` যোগ করা (`01[3-9]` ১১ সংখ্যা)।
5. `Institution`: `domain` → `emailDomains String[]`।
6. `IdReview`: `imageUrl` → `imageBytes Bytes?` ও `mime String?` + `institutionId`।
7. `Membership`: `role` → `roles Role[]` ও `status UserStatus @default(PENDING)`।
8. `Booking`: `maxSharePoisha`, `lateCancel Boolean @default(false)`, `cancelReason String?`, `pinAttempts Int`, `pinLockedUntil DateTime?`।
9. `Report`: `category String`, `text String`, `targetId` (same-ride report validation-এর জন্য)।
10. `SosAlert`: `lat Float?`, `lng Float?`, `status` (`OPEN`, `SEEN`, `CLOSED`)।
11. `Block`: `@@unique([blockerId, blockedId])` (আগেই আছে)।
