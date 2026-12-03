# Z9 Automotive — Smart Garage & Workshop Management Platform

Built with **Next.js (App Router, TypeScript, Tailwind CSS)** in a strict **Yellow-Gold & White** theme, featuring a dual-database architecture (**Supabase** + **Convex**) and enterprise security defaults.

## Pages
- `/` — Z9 Automotive marketing website (Hero, Live Preview, 8 Core Modules, 10 Workshop Types, Manual vs. Z9 Comparison, Multi-Branch & WhatsApp Highlights, Pricing, FAQ, and 7-Day Free Trial form)
- `/login` — Supabase Auth workshop login & registration
- `/platform` — Z9 Automotive Workshop Console (Digital Job Cards, Spare Parts Inventory, GST Billing & CA Exports, WhatsApp Alerts)

## Environment Setup (Supabase + Convex)
All real `.env` files are gitignored (`.gitignore` blocks `.env*` while keeping `*.example` templates):
1. Fill in `.env.supabase` (from `.env.supabase.example`) with your Supabase URL, Anon Key, and Service Role Key.
2. Fill in `.env.convex` (from `.env.convex.example`) with your Convex Deployment and URL.
3. Merge both into `.env.local` (see `.env.example`) for Next.js runtime.
4. Run `supabase/schema.sql` in your Supabase SQL Editor to create all tables and Row-Level Security (RLS) policies.
5. Run `npx convex dev` to generate `convex/_generated/*` and sync `convex/schema.ts`.

## Security Controls
- Strict HTTP Security Headers in `next.config.ts` (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
- Zod input validation & XSS sanitization in `src/lib/security.ts`.
- Sliding-window rate limiting on `/api/leads`.
- Supabase Row-Level Security (RLS) across all workshop tables.
