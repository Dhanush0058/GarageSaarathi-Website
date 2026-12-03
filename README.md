# Z9 Automotive — Smart Garage & Workshop Management Platform

Built with **Next.js (App Router, TypeScript, Tailwind CSS)** in a strict **Yellow-Gold & White** theme, featuring a dual-database architecture (**Supabase** + **Convex**) and enterprise security defaults.

## Pages
- `/` — Z9 Automotive marketing website (Hero, Live Preview, 8 Core Modules, 10 Workshop Types, Manual vs. Z9 Comparison, Multi-Branch & WhatsApp Highlights, Pricing, FAQ, and 7-Day Free Trial form)
- `/login` — Supabase Auth workshop login & registration
- `/platform` — Z9 Automotive Workshop Console (Digital Job Cards, Spare Parts Inventory, GST Billing & CA Exports, WhatsApp Alerts)

## Environment Setup (Supabase + Convex)
All real `.env` files are gitignored (`.gitignore` blocks `.env*` while keeping `.env.example`):
1. Fill in `.env.local` (see `.env.example`) with **both** your Supabase and Convex credentials.
2. Run `supabase/schema.sql` in your Supabase SQL Editor to create all tables and Row-Level Security (RLS) policies.
3. Run `npx convex dev` to generate `convex/_generated/*` and sync `convex/schema.ts`.

## Security Controls
- Strict HTTP Security Headers in `next.config.ts` (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
- Zod input validation & XSS sanitization in `src/lib/security.ts`.
- Sliding-window rate limiting on `/api/leads`.
- Supabase Row-Level Security (RLS) across all workshop tables.
