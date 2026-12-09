# VOLT. — Mobile Shopping Application

A mobile-first smartphone & tech shopping application built with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**, ready for zero-config deployment on **Vercel**.

## Features

- **Mobile-First Storefront**: Sticky glassmorphic search header, horizontal category pills, bottom mobile navigation bar (`Shop`, `Saved`, `Bag`, `Orders`), and responsive desktop grid.
- **Interactive Device Previews**: Custom SVG device illustrations (`pro-phone`, `compact-phone`, `foldable`, `earbuds`, `watch`, `charger`) that dynamically update with selected finishes.
- **Config & Detail Sheet**: Color swatch selector, storage/edition pricing tiers, full technical specifications, and highlights.
- **Side-by-Side Spec Comparison**: Compare any 2 devices in a dedicated comparison modal.
- **Bag & Express Checkout**: Slide-over bag with free shipping progress bar, promo codes (`VOLT10`, `WELCOME50`), persistent `localStorage` state, and a Next.js serverless checkout endpoint (`POST /api/orders`).

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this directory to GitHub/GitLab/Bitbucket (or use the Vercel CLI).
2. Run:
   ```bash
   npx vercel
   ```
   Or import the repository at [vercel.com/new](https://vercel.com/new) — Next.js and `vercel.json` are detected automatically.
