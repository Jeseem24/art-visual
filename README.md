# Art Visual — Commercial Video Production Website & Studio

Production Next.js (App Router) website with embedded Sanity Studio (`/studio`) for **Art Visual**.

## Tech Stack

- **Framework:** Next.js 16 (React 19, TypeScript, CSS Modules & Tailwind CSS v4)
- **CMS:** Sanity (`sanity` v6, `next-sanity`, `sanity-plugin-media`, `@sanity/orderable-document-list`)
- **Smooth Scrolling:** Lenis (desktop only, respects `prefers-reduced-motion`)

## Getting Started

1. **Install dependencies**

   ```bash
   npm ci
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Set your Sanity project ID, dataset, site URL, webhook secret, and read token in `.env.local` (see [`.env.example`](./.env.example)).

3. **Run local development**

   ```bash
   npm run dev
   ```

   - Website: `http://localhost:3000`
   - Embedded Sanity Studio: `http://localhost:3000/studio`

## Scripts

- `npm run dev` — Start development server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type check (`tsc --noEmit`)
- `npm run build` — Build production bundle
- `npm run start` — Start production server

## Deployment Overview

1. Configure all variables from `.env.example` in your hosting provider (`NEXT_PUBLIC_SITE_URL` set to the live `https://` domain).
2. Add the live domain to **Sanity → API → CORS origins** (with **Allow credentials** enabled for `/studio`).
3. Point **Sanity → API → Webhooks** to `https://<your-domain>/api/revalidate` (`POST`) using `SANITY_REVALIDATE_SECRET`.
