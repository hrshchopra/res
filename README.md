# Revlore

Revlore is a personal video game tracking and social platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase** (`@supabase/ssr`).

> **Current status:** Foundation setup only (placeholder homepage and Supabase integration wiring). Authentication, database tables, game libraries, and social features are not implemented yet.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, `src/` directory)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Backend Readiness:** `@supabase/supabase-js` & `@supabase/ssr`

---

## Project Structure

```text
revlore/
├── .env.example                 # Placeholder environment variables (safe to commit)
├── .gitignore                   # Ignores .env.local and other local secrets
├── next.config.ts               # Next.js configuration
├── package.json                 # Dependencies and npm scripts
└── src/
    ├── proxy.ts                 # Next.js 16 request proxy (refreshes Supabase sessions when configured)
    ├── app/
    │   ├── globals.css          # Global styles and Tailwind CSS v4 setup
    │   ├── layout.tsx           # Root layout, dark theme, metadata, and fonts
    │   └── page.tsx             # Revlore placeholder homepage
    ├── components/
    │   └── pillar-card.tsx      # Reusable card for planned platform modules
    └── lib/
        └── supabase/
            ├── env.ts           # Safe public env var readers & configuration check
            ├── client.ts        # Browser Supabase client (Client Components)
            ├── server.ts        # Server Supabase client (Server Components / Actions / Routes)
            └── proxy.ts         # Session refresh helper used by src/proxy.ts
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

*(Note: On Windows PowerShell, if `npm` is blocked by script execution policy, run `npm.cmd install` instead.)*

### 2. Set up environment variables (optional for the placeholder homepage)

The placeholder homepage runs without Supabase credentials. When you are ready to connect your Supabase project:

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env.local`)*
2. Open `.env.local` and fill in your real **Project URL** and **Publishable Key** from **Supabase Dashboard → Project Settings → API**.
3. Never commit `.env.local` (it is already ignored by Git).

### 3. Start the development server

```bash
npm run dev
```

*(On Windows PowerShell if needed: `npm.cmd run dev`)*

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Useful Scripts

- `npm run dev` — Start the development server
- `npm run build` — Create an optimized production build
- `npm run start` — Run the production build locally
- `npm run lint` — Run ESLint checks
