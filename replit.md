# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the DShine car detailing website.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **Auth**: Session-based admin auth (express-session)

## Project: DShine – Premium Autoaufbereitung

Website for DShine car detailing business owned by Selman Delic.

### Features
- Landing page with hero, services, 3 pricing packages, booking CTA, contact section
- Booking page (`/buchen`) with package selector and form
- Contact page (`/kontakt`) with contact form
- Admin login (`/admin`) — password: `dshine2024`
- Admin dashboard (`/admin/dashboard`) — manage bookings, reply to messages, view stats

### Packages
- **Standard** – 350€ – Basic detailing
- **Nano** – 450€ – Standard + 1-stage polish + nano coating
- **Full House** – 700€ – Nano + 2-stage paint correction + ceramic coating (highlighted)

### Admin Login
- URL: `/admin`
- Default password: `dshine2024` (can be changed via `ADMIN_PASSWORD` env var)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Database Tables
- `packages` — service packages (id, name, slug, price, description, features, polishStages, highlight)
- `bookings` — booking requests (id, packageId, packageName, name, email, phone, carModel, message, status, adminReply)
- `contact_messages` — contact form submissions (id, name, email, phone, subject, message, adminReply, repliedAt)

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
