# CommuteSync — Zero-Talk Collaboration Contract

This file defines the frozen boundary between **Hameem Mahmud (`feature/mahmud`, H-00..H-14)** and **Alamin (`feature/alamin`, A-00..A-13)**.

## 1. Frozen Rules (Do Not Change Without Both Approving)
- **Money unit:** Integer **poisha** everywhere in DB and backend (`৳120` = `12000`). Convert to `৳` only when rendering UI (`formatPoishaBDT` from `@commutesync/core`).
- **Timezone:** **`Asia/Dhaka`** (UTC+6) for departure times, 2-hour cancel window, 7-day ride generation, and monthly statements (`YYYY-MM`).
- **Primary keys:** String (`cuid()`).
- **2-hour cancel rule:** Always import `isWithinLateCancelWindow` / `classifyCancellation` from `@commutesync/core`.
- **Database:** Single unified schema at `packages/db/prisma/schema.prisma` (Neon PostgreSQL). Never run destructive schema rewrites on tables owned by the other developer.

## 2. Folder Ownership
| Path | Owner |
| --- | --- |
| `apps/web/src/features/mahmud/*` | Mahmud |
| `apps/web/src/app/api/(mahmud)/*` | Mahmud |
| `apps/web/src/lib/i18n/mahmud.ts` | Mahmud |
| `apps/worker/*` | Alamin |
| `apps/web/src/features/alamin/*` | Alamin |
| `apps/web/src/app/api/(alamin)/*` | Alamin |
| `apps/web/src/lib/i18n/alamin.ts` | Alamin |
| `packages/core/*` & `packages/db/prisma/schema.prisma` | Shared (frozen after H-00 / A-00) |
| `apps/web/src/app/dashboard/*/page.tsx` | Slot mounts only (edit inside your `features/*/slots.tsx` instead) |

## 3. Shared Cross-Module Contracts (`@commutesync/core`)
- `updateSegmentSeatsTx(tx, params)` — implemented by **Alamin (`A-02`)**, called by **Mahmud (`H-05`, `H-10`)**
- `hasOverdueStatement(userId)` — implemented by **Alamin (`A-07`)**, called by **Mahmud (`H-04`)**
- `sendNotification(payload)` — implemented by **Mahmud (`H-07`)**, called by **Mahmud (`H-05`, `H-06`) & Alamin (`A-10`)**
- `getSafetyExclusions(userId)` — implemented by **Mahmud (`H-13`)**, called by **Alamin (`A-03`)**
- `getReliabilityBonus(userId)` — implemented by **Alamin (`A-12`)**, called by **Alamin (`A-03`)**
- `wakeWorker(payload)` — shared helper targeting `WORKER_WAKE_URL` with `x-worker-secret`

## 4. Environment Setup
1. Copy `.env.example` to `.env` locally (never commit `.env`).
2. Both Vercel (`H-09`) and Render (`A-08`) connect to the **same Neon PostgreSQL project**.
3. Run:
   - `npm install`
   - `npm run db:generate`
   - `npm run dev` (web) / `npm run dev:worker` (worker)

## 5. Git Workflow
- Mahmud pushes to `feature/mahmud` (and merges/approves `main` as repo admin).
- Alamin pushes to `feature/alamin` and opens a Pull Request to `main`.
- `main` is protected by GitHub ruleset `main-protection` (requires PR + 1 approval for non-admins).
