# CommuteSync

Verified campus and office routine carpooling system organized as an npm workspaces monorepo.

## Monorepo Structure
```text
CommuteSync/
├── apps/
│   ├── web/        ← Next.js 15 UI & API routes
│   └── worker/     ← Background worker (pg-boss, /health, /wake)
├── packages/
│   ├── db/         ← Unified Prisma schema, migrations, and seed (Neon PostgreSQL)
│   └── core/       ← Shared rules (poisha, Asia/Dhaka, 2-hr cancel rule) & contracts
└── docs/
    └── CONTRACT.md ← Ownership matrix & cross-module contract
```

## Quick Start
1. Copy `.env.example` to `.env` (never commit `.env`).
2. Install workspace dependencies:
   ```bash
   npm install
   ```
   *(Windows PowerShell: use `npm.cmd` if script execution policy blocks `npm`.)*
3. Generate the Prisma client:
   ```bash
   npm run db:generate
   ```
4. Run the web app or worker:
   ```bash
   npm run dev          # Starts apps/web on http://localhost:3000 (or 3001)
   npm run dev:worker   # Starts apps/worker on http://localhost:4000
   ```

## Checks Before Pushing
```bash
npm run typecheck
npm run build
```

See [docs/CONTRACT.md](docs/CONTRACT.md) for folder ownership, shared contracts, and Git rules.
