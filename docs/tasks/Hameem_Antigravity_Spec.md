# Hameem Mahmud: Antigravity স্পেসিফিকেশন

## কীভাবে ব্যবহার করবেন
ফাইলটি প্রজেক্টের `docs/tasks/` ফোল্ডারে রাখুন। প্রতিটি কাজের জন্য Antigravity-কে শুধু এটুকু বলুন (নম্বর বদলে):

```text
Read AGENTS.md and docs/tasks/Hameem_Antigravity_Spec.md. Do task H-01 only.
Follow the common rules and every IF/THEN rule of that task.
First reply with a plan, the files you will change and any open question.
Wait for my approval. After coding, write tests for each rule, run them,
and report which rules passed. Update docs/progress.md.
```

## সব কাজের সাধারণ নিয়ম
- বিদ্যমান UI-এর ডিজাইন বদলাবে না; নকল ডেটার জায়গায় আসল ডেটা বসাবে।
- প্রতিটি API এই ক্রমে যাচাই করবে: লগইন → `VERIFIED` ও suspend নয় → রোল → একই প্রতিষ্ঠান → ডেটাটি তার নিজের কি না → ইনপুট।
- ভুল হলে `{ error: { code, message } }`; message বাংলায়। লগইন নেই 401, অনুমতি নেই 403, পাওয়া না গেলে 404, সংঘাত 409, ভুল ইনপুট 422।
- অন্য প্রতিষ্ঠানের ডেটা চাইলে 404, যাতে অস্তিত্ব বোঝা না যায়।
- প্রতিটি পেজে loading, খালি, ভুল ও সফল অবস্থা থাকবে। জমা দেওয়ার সময় বাটন বন্ধ থাকবে।
- সময় UTC-তে রাখবে, Asia/Dhaka-তে দেখাবে। টাকা পয়সায় পূর্ণসংখ্যা।
- secret শুধু `.env`-এ। schema বদলের আগে অনুমতি নেবে।

## যৌথ চুক্তি
- BookingStatus: REQUESTED, ACCEPTED, REJECTED, CANCELLED, EXPIRED, CHECKED_IN, COMPLETED, NO_SHOW
- RideStatus: SCHEDULED, STARTED, COMPLETED, CANCELLED
- স্টপ seq শুরু ০ থেকে। অংশ i = স্টপ i থেকে i+1। বুকিং নেয় `fromSeq ≤ i < toSeq`।
- আপনি দেবেন: `requireUser(role)`, `createNotification(userId,type,data)`, `isBlocked(a,b)`
- Alamin দেবেন: `quoteMaxShare(rideId,fromSeq,toSeq)`, `hasOverdue(userId)`, `reliabilityOf(userId)`। তৈরি না হওয়া পর্যন্ত একই নামে stub (0, false, 0.8)।

---

## H-00 প্রস্তুতি (Alamin-এর সাথে)
**বানাবে:** কোড নয়, `docs/ui-audit.md` ও schema প্রস্তাব।
**লজিক**
- প্রতিটি স্ক্রিন পড়ে লিখবে: নাম, ঠিকানা, কোন ডেটা, কোন বাটন, কোনটি নকল।
- কোনো দরকারি স্ক্রিন না থাকলে → তালিকায় ‘নেই’ লিখবে, নিজে বানাবে না।
- UI যদি Next.js না হয় → থামবে ও জানাবে।

**শেষ:** দুজন audit ও schema অনুমোদন করেছেন।

## H-01 লগইন ও ইমেইল OTP
- ইনপুট: নাম, ইমেইল, ফোন (`01[3-9]` মোট ১১ সংখ্যা), পাসওয়ার্ড (≥৮ অক্ষর), প্রতিষ্ঠান।
- ডোমেইন exact match (`abc.edu.bd.evil.com` মিলবে না)।
- OTP: ৬ সংখ্যা, ১০ মিনিট মেয়াদ, hash করে রাখা, ৬০ সেকেন্ড cooldown, ঘণ্টায় সর্বোচ্চ ৫ বার, ৫ বার ভুল → বাতিল।
- ইমেইল ব্যর্থ হলে সফল দেখাবে না। স্ক্রিনে/production log-এ OTP দেখাবে না।

## H-02 ID যাচাই
- সম্মতির টিক ছাড়া আপলোড বন্ধ।
- JPG/PNG magic bytes যাচাই, ≤ ১ MB।
- আগের `PENDING` থাকলে নতুনটি নেবে না।
- Approve → Membership `VERIFIED`, ছবি মোছা, নোটিশ। Reject → কারণ বাধ্যতামূলক, ছবি মোছা।
- দ্বিতীয় সিদ্ধান্ত → 409। `PENDING` অবস্থায় সার্চ/বুকিং/রাইড তৈরি বন্ধ। NID চাবে না। পাবলিক লিংক নেই।

## H-03 রোল ও অনুমতি
- রোল: `HOST`, `PASSENGER`, `MODERATOR` (একাধিক হতে পারে)।
- `MODERATOR` শুধু seed দিয়ে; কোনো API/ফর্ম দিয়ে নয়।
- `requireUser(role)` প্রতিবার DB থেকে অবস্থা পড়বে। রোল না থাকলে 403।

## H-04 সিট বুকিং অনুরোধ
- ৯-ধাপের যাচাই ক্রম (প্রথম ব্যর্থতায় থামবে): VERIFIED → SCHEDULED/সময় → নিজের রাইড নয় → blocked/women-only (সাধারণ ৪-নং বার্তা) → fromSeq/toSeq (422) → hasOverdue → একই রাইডে সক্রিয় বুকিং (409) → ৬০ মিনিটের মধ্যে অন্য ACCEPTED বুকিং → `seatsLeft = 0`।
- অনুরোধে সিট কমবে না। সময় পার হওয়া `REQUESTED` → `EXPIRED`।

## H-05 Accept, reject, বাতিল ও সিট lock
- Atomic DB transaction-এ `Booking` UPDATE ও `RideSegment` (`seq >= fromSeq AND seq < toSeq AND seatsLeft > 0`) আপডেট।
- Reject শুধু `REQUESTED` থেকে। যাত্রীর বাতিল: ২ ঘণ্টার কম ও আগে `ACCEPTED` হলে `lateCancel=true`। Host পুরো রাইড বাতিলে কারণ বাধ্যতামূলক ও `lateCancel=false`।

## H-06 মডারেটর প্যানেল
- শুধু একই রাইডের যুক্ত মানুষ একে অন্যকে রিপোর্ট করবে। ৫টি category।
- নিজের বিরুদ্ধে/নিজের করা রিপোর্ট মডারেটর সমাধান করতে পারবেন না।
- Suspend (কারণ বাধ্যতামূলক) → ভবিষ্যৎ বুকিং/রাইড বাতিল, কোনো late fee নেই। সব পদক্ষেপ একই transaction-এ AuditLog-এ; log edit/delete API নেই।

## H-07 Notification
- ইমেইল শুধু: OTP, accept, রাইড বাতিল, যাচাইয়ের ফল, statement, SOS।
- দৃশ্যমান পেজে ৩০ সেকেন্ড poll; লুকানো tab-এ থামবে। অন্যের নোটিশ পড়া/বদলানো যাবে না।

## H-08 ম্যাচ থেকে বুকিং
- H-04 সব যাচাই আবার চলবে; client-এর পাঠানো ভাগ বিশ্বাস করবে না।

## H-09 ওয়েব ডিপ্লয়
- env validation; production-এ demo OTP/test route নেই; প্রাইভেসি নীতি, শর্ত ও ‘শিক্ষামূলক প্রকল্প’ লেখা; ৩৬০px ফোনে পরীক্ষা।

## H-10 Skip Today
- শুধু আজকের (Asia/Dhaka) `ACCEPTED`/`REQUESTED` বুকিংয়ে বাটন; `cancelReason=SKIP_TODAY`; ২ ঘণ্টার নিয়ম।

## H-11 Boarding PIN
- Accept হলে ৪ সংখ্যার random PIN; শুধু যাত্রী দেখবে (Host API-তে PIN যাবে না)। রাইডের ৩০ মিনিট আগে থেকে Host check-in। ৫ ভুল → ১০ মিনিট লক।

## H-12 SOS
- আজকের রাইডের Host ও accepted যাত্রী; ২ সেকেন্ড চেপে ধরলে পাঠাবে; লোকেশন ছাড়াও দেরি করবে না; একই রাইডে OPEN থাকলে হালনাগাদ; ৯৯৯ কল বাটন; ‘সাহায্য আসছে’ লিখবে না।

## H-13 Women-only, block, report
- শুধু `gender=FEMALE` Host/যাত্রী women-only রাইডে; জেন্ডার একবার বসালে মডারেটর ছাড়া বদলানো যাবে না। উভয় দিকের Block → ম্যাচ/বুকিং বন্ধ ও ভবিষ্যৎ যৌথ বুকিং বাতিল (late fee নেই), অন্যজনকে জানাবে না।

## H-14 বাংলা ভাষা ও PWA
- `bn.json`, `en.json`; key না থাকলে ইংরেজি fallback। Offline হলে ‘ইন্টারনেট নেই’; ব্যক্তিগত API cache করবে না। ফোনে ইনস্টলযোগ্য manifest।
