# CommuteSync

Verified campus and corporate routine carpooling platform for Dhaka corridors, built as a TypeScript npm-workspaces monorepo.

---

## 1. Problem Statement
Daily Dhaka commuters along fixed corridors (such as Kuril → Pragati Sarani → Malibag) face high solo ride-hailing costs, unpredictable public transit crowding, and safety/trust barriers with unverified strangers. **CommuteSync** connects verified members of the same institution traveling on recurring weekly schedules with transparent, segment-based cost sharing.

## 2. Survey Results
*(Pending field survey data — numbers intentionally left blank until collected.)*
- Target sample size: `___` commuters
- Daily commute cost range: `___` BDT
- Willingness to carpool within institution: `___%`

---

## 3. Architecture Diagram

```mermaid
flowchart LR
  User["Rider / Host / Moderator (Browser)"] --> Web["apps/web (Next.js 15 + React 19)"]
  Web -->|"Prisma (DATABASE_URL)"| PG[("PostgreSQL (Local Docker / Neon)")]
  Web -->|"POST /wake (x-worker-secret) or DB fallback"| Worker["apps/worker (pg-boss + Node HTTP)"]
  Worker -->|"pg-boss (DIRECT_URL)"| PG
  Web --- Core["packages/core (Pure Matching, Cost Split, Rules)"]
  Worker --- Core
```

### Monorepo Layout
- `apps/web`: Next.js 15 App Router UI (`src/features/alamin/*`, `src/features/mahmud/*`) & API routes
- `apps/worker`: Background job processor (`pg-boss` queues: `test.ping`, `rides.generate7d`, `match.compute`, `ride.settle`, `cost.monthly`, `demand.aggregate`)
- `packages/db`: Unified Prisma schema & seed (`packages/db/prisma/schema.prisma`)
- `packages/core`: Pure domain logic (`splitTrip`, `quoteMaxShare`, `matchRidesPure`, `computeRideSettlement`, `computeMonthlyStatementsPure`, `computeReliabilitySummary`)

---

## 4. Matching & Cost-Split Formulas

### Route Matching Score (`0–100`)
Hard filters exclude cross-institution rides, non-`SCHEDULED`/past rides, blocked users, ineligible `womenOnly` rides, reverse-direction routes (`fromSeq >= toSeq`), time differences `> flexMinutes`, walking distances `> maxWalkM`, and segments with `seatsLeft < 1`.

$$\text{Score} = 45 \times \left(1 - \frac{\text{walkM}}{\text{maxWalkM}}\right) + 35 \times \left(1 - \frac{\text{timeDiffMin}}{\text{flexMinutes}}\right) + 20 \times \text{reliabilityOf}(\text{host})$$

*(Zero-division safe: if `maxWalkM === 0` or `flexMinutes === 0`, that component receives its full weight. Capped at top 20 results.)*

### Segment-Based Cost Split (Integer Poisha, `1 BDT = 100 poisha`)
1. Each segment $i$ receives $\lfloor \text{tripCost} \times \text{meters}_i / \text{totalMeters} \rfloor$ with any integer remainder added to the final segment.
2. In each segment, active riders (`fromSeq <= i < toSeq`) and the Host split the segment cost equally; each rider's share is floored, and the remainder stays with the Host.
3. Unoccupied segments are paid 100% by the Host.
4. Invariant: $\text{hostShare} + \sum \text{shares} = \text{tripCost}$.

---

## 5. Local Setup (Fresh Machine)

1. **Copy environment template:**
   ```bash
   cp .env.example .env
   ```
   Set `DATABASE_URL`, `DIRECT_URL`, `WORKER_SECRET`, and `CRON_SECRET`. *(For local development, a Docker `postgres:16-alpine` container on port `5432` works out of the box.)*
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Generate Prisma client, push schema, and seed:**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```
   Seed creates institutions, 1 Moderator, 3 Hosts, 6 Passengers, and pilot routes (`TO-KURIL-MALIBAG` & `FROM-MALIBAG-KURIL`).
4. **Start Web & Worker:**
   ```bash
   npm run dev          # http://localhost:3000
   npm run dev:worker   # http://localhost:4000
   ```
5. **Run checks & unit/integration tests:**
   ```bash
   npx vitest run
   npm run ci           # typecheck + production build
   ```

---

## 6. Implemented Features (Alamin `A-01..A-13`) & Current Limitations
- **Implemented:** `pg-boss` worker bridge (`/health`, `/wake`), pilot corridor stop picker with Leaflet map (`needsCheck` flags), vehicle & 7-day ride generation, pure route matcher, segment cost-split + pre-booking max share estimator, idempotent trip settlement & ledger, monthly statement & overdue booking lock, moderator job monitor & stop approval, waitlist with 15-min rollover & transit fallback, CNG demand pool with contact masking until `ACTIVE`, and reliability record with source drill-down.
- **Limitations:**
  - Pilot stop coordinates (`[needsCheck]`) are initial reference points requiring map verification by a moderator.
  - Authentication currently relies on the `requireUser` stub (`x-user-email` / `x-user-id`) until Better Auth (`H-01`) is merged.
  - Real-time GPS tracking and automated bKash/Nagad payment gateway settlement are out of scope (manual "দিয়েছি / পেয়েছি" confirmation is used).
