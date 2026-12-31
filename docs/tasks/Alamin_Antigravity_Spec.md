# Alamin: Antigravity স্পেসিফিকেশন

## কীভাবে ব্যবহার করবেন
ফাইলটি প্রজেক্টের `docs/tasks/` ফোল্ডারে রাখুন। প্রতিটি কাজের জন্য Antigravity-কে শুধু এটুকু বলুন (নম্বর বদলে):

```text
Read AGENTS.md and docs/tasks/Alamin_Antigravity_Spec.md. Do task A-01 only.
Follow the common rules and every IF/THEN rule of that task.
First reply with a plan, the files you will change and any open question.
Wait for my approval. After coding, write tests for each rule, run them,
and report which rules passed. Update docs/progress.md.
```

## সব কাজের সাধারণ নিয়ম
- বিদ্যমান UI-এর ডিজাইন বদলাবে না; নকল ডেটার জায়গায় আসল ডেটা বসাবে।
- প্রতিটি API: লগইন → `VERIFIED` → রোল → একই প্রতিষ্ঠান → নিজের ডেটা → ইনপুট।
- ভুল হলে `{ error: { code, message } }`; message বাংলায়।
- ম্যাচিং ও খরচের যুক্তি `packages/core`-এ pure function; চালাবে `apps/worker`।
- প্রতিটি job দুবার চললেও ফল একই থাকবে।
- সময় UTC-তে রাখবে, হিসাব ও দেখানো Asia/Dhaka-তে। টাকা পয়সায় পূর্ণসংখ্যা।
- secret শুধু `.env`-এ। schema বদলের আগে অনুমতি নেবে।

## যৌথ চুক্তি
- BookingStatus: REQUESTED, ACCEPTED, REJECTED, CANCELLED, EXPIRED, CHECKED_IN, COMPLETED, NO_SHOW
- RideStatus: SCHEDULED, STARTED, COMPLETED, CANCELLED
- স্টপ seq শুরু ০ থেকে। অংশ i = স্টপ i থেকে i+1। বুকিং নেয় `fromSeq ≤ i < toSeq`।
- আপনি দেবেন: `quoteMaxShare`, `hasOverdue`, `reliabilityOf`
- Hameem দেবেন: `requireUser`, `createNotification`, `isBlocked`। তৈরি না হওয়া পর্যন্ত একই নামে stub।

---

## A-00 প্রস্তুতি (Hameem-এর সাথে)
**বানাবে:** monorepo (`apps/web`, `apps/worker`, `packages/db`, `packages/core`)।
**লজিক**
- সরানোর আগে UI চালিয়ে দেখবে; পরেও একই দেখাতে হবে।
- কোনো পেজ ভেঙে গেলে → থামবে, ঠিক করবে, তারপর এগোবে।

**শেষ:** web ও worker দুটোই চালু হয়; CI পাস।

## A-01 Worker, queue ও স্টপ
**ডেটা:** `Stop(name, nameBn, lat, lng, approved)`, `Route(name, institutionId, direction TO/FROM)`, `RouteStop(routeId, stopId, seq, metersToNext, minutesFromStart)`, `JobLog(job, status, error, startedAt, finishedAt)`
**API:** `POST /wake` (worker), `GET /health`, `GET /api/stops?q=`
**লজিক**
- pg-boss `DIRECT_URL` ব্যবহার করবে।
- `/wake`-এ secret header না মিললে → 401।
- job ব্যর্থ → ৩ বার, মাঝে বাড়তি বিরতি; তারপরও ব্যর্থ → `FAILED` ও কারণ।
- worker ঘুমিয়ে থাকলে → job ডেটাবেসে অপেক্ষা করবে; web ভুল দেখাবে না।
- পাইলট: কুড়িল → বসুন্ধরা → নদ্দা → নতুন বাজার → শাহজাদপুর → উত্তর বাড্ডা → বাড্ডা লিংক রোড → মেরুল বাড্ডা → রামপুরা ব্রিজ → মালিবাগ। ফেরার route আলাদা।
- স্থানাঙ্ক অনুমান করে চূড়ান্ত ধরবে না; `needsCheck` তালিকা দেবে, আপনি ম্যাপে মেলাবেন।

**শেষ:** worker বন্ধ রেখে job দিন, চালু করলে চলে।

## A-02 রাইড তৈরি
**ডেটা:** `Vehicle(ownerId, type CAR/MICROBUS/CNG, regNo, color, passengerSeats)`, `RideTemplate(hostId, vehicleId, routeId, days[], departTime, seats, tripCost, womenOnly, active)`, `Ride(templateId, date, departAt, status; unique templateId+date)`, `RideSegment(rideId, seq, seatsLeft)`, `Holiday(date, institutionId?)`, `AppConfig(key, value)`
**লজিক**
- রোল `HOST` নয় → 403।
- `seats < 1` বা গাড়ির যাত্রী-সিটের বেশি → ভুল (চালক গোনা হবে না)।
- `tripCost` > মোট কিমি × গাড়ির ধরনের সর্বোচ্চ হার (`AppConfig`) → প্রত্যাখ্যান ও সীমা দেখানো।
- কোনো দিন বাছা না থাকলে → জমা নয়। ডিফল্ট রবি–বৃহস্পতি।
- `ride.generate`: প্রতিদিন ও template সংরক্ষণের পর, আগামী ৭ দিন।
  - ছুটি বা template বন্ধ → বানাবে না।
  - আজকের সময় পার → আজ বাদ।
  - আগে থেকে থাকলে → বাদ।
  - প্রতিটি অংশে `seatsLeft = seats`।
- template সম্পাদনা: সক্রিয় বুকিংহীন ভবিষ্যৎ রাইড নতুন করে তৈরি; বুকিং আছে → অপরিবর্তিত, Host-কে জানাবে, চাইলে বাতিল করবেন (H-05)।
- একই Host-এর ৬০ মিনিটের মধ্যে দুটি template → প্রত্যাখ্যান।

**শেষ:** job দুবার চালালে ডুপ্লিকেট নেই।

## A-03 রুট ম্যাচিং
**ডেটা:** `CommutePreference(userId, routeDirection, fromStopId?, toStopId, originLat?, originLng?, days[], time, flexMinutes, maxWalkM)`, `MatchResult(preferenceId, rideId, fromSeq, toSeq, walkM, timeDiffMin, score, reasons)`
**লজিক: বাছাই (একটিও ব্যর্থ হলে বাদ)**
1. একই প্রতিষ্ঠান, রাইড `SCHEDULED`, ভবিষ্যতের।
2. নিজের রাইড নয়; `isBlocked` নয়; women-only হলে যোগ্য।
3. বাছা দিনের সাথে মিল।
4. pickup ও drop দুটোই রুটে, `fromSeq < toSeq` (উল্টো দিক বাদ)।
5. `pickupTime = departAt + minutesFromStart`; `|pickupTime − time| ≤ flexMinutes`।
6. হাঁটা ≤ `maxWalkM` (স্টপ নিজে বাছলে ০)।
7. পথের প্রতিটি অংশে `seatsLeft ≥ 1`।

**স্কোর**
`45 × (1 − walk/maxWalk) + 35 × (1 − diff/flex) + 20 × reliabilityOf(host)`
- `maxWalk` বা `flex` ০ হলে → সেই অংশ পূর্ণ নম্বর (শূন্য দিয়ে ভাগ নয়)।
- ফল ০–১০০; সমান হলে → আগে সময়ের পার্থক্য কম, তারপর হাঁটা কম।
- সর্বোচ্চ ২০টি। কারণ: ‘৩০০ মিটার হাঁটা, ১০ মিনিট পার্থক্য’।

**কখন চলবে:** চাহিদা সংরক্ষণ, নতুন রাইড, সিট খালি। পুরনো ফল মুছে নতুন লিখবে।
**স্ক্রিন:** ফর্ম → ‘খোঁজা হচ্ছে’ → তালিকা; না পেলে ‘পেলে জানাব’ ও Demand Pool বাটন।
**শেষ:** প্রতিটি বাছাই শর্তের test।

## A-04 খরচ ভাগের সূত্র
**function:** `splitTrip(tripCost, segments, riders) → {hostShare, shares[]}`
**লজিক**
- অংশের খরচ = `tripCost × meters / totalMeters`; পূর্ণসংখ্যায় ভাগের বাকি শেষ অংশে।
- প্রতি অংশে সেই অংশের যাত্রীরা ও Host সমান ভাগ; যাত্রীর ভাগ নিচের দিকে পূর্ণ করবে, বাকি Host-এর।
- কোনো অংশে যাত্রী নেই → পুরোটা Host-এর।
- যাত্রী নেই → Host ১০০%।
- `quoteMaxShare` = যাত্রীর অংশগুলোতে শুধু Host ও তিনি ধরে ভাগ।
- সবসময় `hostShare + Σshares = tripCost`।

**test:** ৩০০ টাকা, ৪ ও ৬ কিমি, একজন পুরো পথ, একজন দ্বিতীয় অংশ → ১২০, ১২০, ৬০। আরও random ইনপুটে যোগফল।

## A-05 ট্রিপ শেষ ও লেজার
**ডেটা:** `LedgerEntry(rideId, userId, hostId, amount, type SHARE/LATE_FEE/ADJUSTMENT, note; unique rideId+userId+type)`
**লজিক: ‘রাইড শেষ’**
- শুধু Host; যাত্রার সময়ের আগে → বন্ধ।
- কোনো `ACCEPTED` যাত্রী চিহ্নহীন → Host আগে ‘উঠেছেন’ বা ‘আসেননি’ বাছবেন।
- উঠেছেন বা `CHECKED_IN` → `COMPLETED`; আসেননি → `NO_SHOW`।
- বাকি `REQUESTED` → `EXPIRED`।
- রাইড `COMPLETED`, `ride.settle` job।

**লজিক: settle**
1. শুধু `COMPLETED` যাত্রী নিয়ে `splitTrip`।
2. `NO_SHOW` ও `lateCancel` যাত্রীর fee = `maxShare × 50%`।
3. fee-র মোট Host-এর ভাগের বেশি নয়; বেশি হলে বাতিলের সময়ের ক্রমে দিয়ে বাকিটা বাদ। fee Host-এর ভাগ থেকে কমে, অন্য যাত্রীর ভাগ বদলায় না।
4. Host রাইড বাতিল করলে → কোনো entry নয়।

**অন্যান্য**
- ১২ ঘণ্টায় Host শেষ না করলে → মনে করিয়ে দেবে; নিজে থেকে চার্জ করবে না।
- entry সম্পাদনা বা মোছা যাবে না; ভুল হলে মডারেটর কারণ সহ `ADJUSTMENT` দেবেন।

**শেষ:** job দুবার → একই entry।

## A-06 মাসিক statement
**ডেটা:** `MonthlyStatement(userId, month, totalPayable, totalReceivable, issuedAt; unique userId+month)`, `Settlement(month, payerId, hostId, amount, dueAt, paidAt, txnRef, confirmedAt; unique month+payerId+hostId)`
**লজিক**
- মাস = রাইডের তারিখ, Asia/Dhaka।
- `cost.monthly` শুধু শেষ হয়ে যাওয়া মাসের; চলতি মাস ‘প্রাক্কলিত’ হিসেবে দেখাবে।
- প্রতি যাত্রী–Host জোড়ার একটি Settlement; পরিমাণ ০ → বানাবে না।
- `dueAt = issuedAt + 7 দিন`।
- আগে থেকে থাকলে → ডুপ্লিকেট নয়।
- ইস্যুর পরে পুরনো মাসের সংশোধন → পরের statement-এ।
- যাত্রী ‘দিয়েছি’ → `paidAt`; Host ‘পেয়েছি’ → `confirmedAt`। শুধু নিজের সারিতে।
- Host ‘পাইনি’ বললে → `paidAt` খালি, বিরোধের Report।
- cron API `CRON_SECRET` ছাড়া 401। মডারেটর ডেমোতে মাস বেছে চালাতে পারবেন।

**শেষ:** Settlement-এর যোগফল = লেজার।

## A-07 বকেয়া ও সংযোগ
**লজিক**
- `hasOverdue` = এমন Settlement আছে যার `paidAt` খালি ও `dueAt < now`।
- বকেয়া → নতুন বুকিং ও waitlist বন্ধ; আগের `ACCEPTED` বুকিং থাকবে।
- ‘দিয়েছি’ চাপলে → বন্ধ উঠে যাবে।
- বকেয়া থাকলেও Host হিসেবে রাইড দেওয়া, SOS ও বাতিল চলবে।

**শেষ:** বুকিং → শেষ → statement → বকেয়া → বন্ধ → পরিশোধ → চালু, পুরো test।

## A-08 Worker ডিপ্লয়
**লজিক**
- Render ফ্রি web service; `PORT`-এ `/health`।
- চালু হলেই জমা job চালাবে।
- বন্ধ হওয়ার সংকেতে চলমান job শেষ করার চেষ্টা; অসমাপ্ত job আবার চলবে।
- মডারেটর পেজে শেষ ২০টি job ও ব্যর্থতার কারণ; secret দেখাবে না।

**শেষ:** ১৫ মিনিট অপেক্ষার পর রাইড দিলে ম্যাচ আসে।

## A-09 নির্ধারিত pickup point
**ডেটা:** `Stop(approved)`
**লজিক**
- ব্যবহারকারীর প্রস্তাব → `approved=false`; অনুমোদন ছাড়া রুটে আসবে না।
- ৫০ মিটারের মধ্যে স্টপ থাকলে → সেটি দেখাবে।
- ভবিষ্যতের রাইডে ব্যবহৃত স্টপ মোছা যাবে না; শুধু নতুন ব্যবহারে বন্ধ।
- বাসার ঠিকানা সংরক্ষণ করবে না; উৎস বিন্দু শুধু নিজের হিসাবে, অন্য কাউকে দেখাবে না।

**শেষ:** অনুমোদন ছাড়া স্টপ বাছা যায় না।

## A-10 Waitlist ও বিকল্প
**ডেটা:** `WaitlistEntry(rideId, userId, fromSeq, toSeq, status, notifiedAt; unique rideId+userId)`
**লজিক**
- শুধু সিট না থাকলে যোগ দেওয়া যাবে।
- সিট খালি → ক্রমে প্রথম যাঁর পুরো পথে সিট হয়, তাঁকে নোটিশ।
- ১৫ মিনিটে বুক না করলে → পরের জন। সিট ধরে রাখা হবে না, পেজে তা লিখবে।
- যাত্রার সময় পার → তালিকা বন্ধ।
- Host রাইড বাতিল → ম্যাচিং চালিয়ে বিকল্প রাইড; না পেলে বাস বা মেট্রো বিবেচনার পরামর্শ, নিশ্চয়তা ছাড়া।

**শেষ:** বাতিলের পর সঠিক ব্যক্তি নোটিশ পান।

## A-11 Demand Pool ও সিএনজি শেয়ার
**ডেটা:** `DemandPool(fromStopId, toStopId, date, time, womenOnly, status OPEN/PROPOSED/CONFIRMED/CANCELLED)`, `DemandMember(poolId, userId, accepted)`
**লজিক**
- রাইড না পেলে ‘গ্রুপে আগ্রহী’।
- একই ওঠা-নামার স্টপ, একই তারিখ, সময়ের পার্থক্য ≤ ১৫ মিনিট → একই pool।
- কেউ কাউকে block করলে বা women-only না মিললে → আলাদা pool।
- ২ জন হলে `PROPOSED`; সর্বোচ্চ ৩ জন।
- সবাই রাজি → `CONFIRMED`, তখন নাম ও ফোন দেখাবে। আগে নয়।
- কেউ বেরিয়ে গেলে ২-এর কম → `OPEN`।
- সময় পার ও নিশ্চিত নয় → `CANCELLED`।
- যাওয়ার পর একজন আসল ভাড়া লিখবেন → সমান ভাগ দেখাবে; বাকি পয়সা যিনি দিয়েছেন তাঁর। এটি মাসিক লেজারে যাবে না।
- একই সময়ে একজনের দুটি সক্রিয় pool বা রাইড নয়।

**শেষ:** সম্মতির আগে API ফোন নম্বর পাঠায় না।

## A-12 Reliability record
**ডেটা:** `ReliabilityEvent(userId, rideId, type COMPLETED/LATE_CANCEL/NO_SHOW/HOST_LATE_CANCEL, excluded, appealText)`
**লজিক**
- শেষ ২০টি গণ্য ঘটনা; স্কোর = `COMPLETED / মোট`।
- ৫টির কম → ০.৮ ও ‘নতুন সদস্য’।
- ২ ঘণ্টার বেশি আগে বাতিল → গণ্য নয়।
- আপিল মঞ্জুর → `excluded=true`, স্কোর আবার হিসাব।
- অবরোধ বা জলাবদ্ধতার কারণে → মডারেটর বাদ দিতে পারবেন।
- একই রাইডের একই ঘটনা দুবার লেখা হবে না।

**শেষ:** প্রোফাইলে প্রতিটি সংখ্যার কারণ দেখা যায়।

## A-13 README ও ডেমো
**লজিক**
- README: সমস্যা, সার্ভের ফল, আর্কিটেকচার ডায়াগ্রাম, ম্যাচিং ও খরচের সূত্র, সেটআপ, সীমাবদ্ধতা।
- সার্ভের ফল না থাকলে → জায়গা খালি রাখবে, সংখ্যা বানাবে না।
- যা তৈরি হয়নি তা ফিচার হিসেবে লিখবে না।
- seed: ১টি প্রতিষ্ঠান, ১ মডারেটর, ৩ Host, ৬ যাত্রী, পাইলট রুট।

**শেষ:** নতুন কম্পিউটারে README দেখে চলে।
