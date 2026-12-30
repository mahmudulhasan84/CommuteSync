# CommuteSync

Verified campus and office routine carpooling system built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Local Setup (For Team Members)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- [Git](https://git-scm.com/)

### 1. Install Dependencies
Open a terminal inside the `commutesync` project folder and run:

```bash
npm install
```

*(Windows PowerShell note: If you see a script execution policy error for `npm`, use `npm.cmd install` and `npm.cmd run dev` instead.)*

### 2. Run the Development Server
```bash
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:3000`, or `http://localhost:3001` if port 3000 is busy). Any code edit you save will automatically refresh in the browser.

### 3. Available Pages
- `/` — Opening page (Hero, Interactive SVG Route & Stoppage Matcher, Trust & Services Architecture, Monthly Cost Split Calculator)
- `/verify` — Multi-step institutional email & ID verification flow
- `/dashboard/rider` — Rider workspace (Sun–Thu seat booking & monthly ledger)
- `/dashboard/host` — Ride Host console (Seat layout & join requests)
- `/dashboard/moderator` — Moderator panel (ID verification queue & background worker status)

## Checks Before Pushing to GitHub
```bash
npm run typecheck
npm run build
```

## Connecting & Pushing to GitHub Later
The `.gitignore` is already configured so `node_modules/`, `.next/`, and local `.env` files will not be uploaded.

```bash
git init
git add .
git commit -m "Initial CommuteSync UI and feature updates"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

For ongoing collaboration, pull before starting work and push feature updates regularly:

```bash
git pull origin main
git add .
git commit -m "Describe what you updated"
git push
```
