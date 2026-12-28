# AWS Student Builder Group — MVP's KBTCOE, Nashik

Full-stack community website for **AWS Student Builder Group (AWS SBG)** at **MVP's KBT College of Engineering (KBTCOE), Nashik**.

Built with **React 19 + Vite + TypeScript + Tailwind CSS v4** on the frontend and **Node.js + Express** with a persistent atomic JSON store (`backend/data/store.json`) on the backend — served together on a single port (`PORT`, default `3000`).

## Features (Sections 01–10)

1. **Sticky Navigation Bar** — Club logo, Home, About, Events, Projects (opens slide-over drawer), Team, Resources, Join Us CTA, and responsive mobile drawer.
2. **Hero Section** — Official MVP's KBTCOE chapter badge, headline, CTAs (**Explore Events** in AWS Orange `#FF9900`, **Join Community** in Neon Mint `#19F8B9`), live telemetry stats, and an interactive **microchip + cloud-node SVG diagram** respecting `prefers-reduced-motion`.
3. **About SBG** — Chapter intro, auditorium showcase photo, Mission & Vision cards, and student benefits.
4. **What We Explore** — Interactive domain tabs covering **Cloud Computing**, **Artificial Intelligence & ML**, **DevOps**, **Serverless Computing**, **Cybersecurity**, and **Cloud Architecture**, with AWS services and starter projects.
5. **Events & Experiences** — Filterable **Upcoming Events**, **Workshops & Webinars**, **Hackathons**, and **Past Events**, live seat progress bars, RSVP modal backed by `/api/events/:id/rsvp`, and recap/takeaway modals.
6. **Learning Hub** — Curated roadmaps, certification tracks (`CLF-C02`, `SAA-C03`, `AIF-C01`), hands-on labs, AWS docs, and GitHub repos filterable by domain, level, category, and search query.
7. **Meet the Team** — Categorized profiles (**Community Leads**, **Technical Team**, **Event Management Team**, **Creative & Design Team**) with role badges, certifications, bios, LinkedIn, and GitHub links.
8. **Community Highlights** — Impact metric cards, stories across **Student Achievements**, **Certifications Earned**, **Project Launches**, and **Hackathon Participation**, plus a **Projects Showcase Drawer**.
9. **Join the Community** — Why join, who can participate, Discord/WhatsApp/GitHub/AWS Builder links, interactive **Membership Application** form (`POST /api/memberships`), and expandable **FAQs** accordion.
10. **Footer & Admin Portal** — Chapter contact details, dynamic social links, quick navigation, and a protected **Admin Console** trigger.

## Brand Palette

Matched directly to the uploaded club logo (`public/assets/images/logo.png`):
- **Primary Dark Background:** Deep Midnight Navy (`#051723`)
- **Elevated Dark Surfaces:** `#081e2d` / `#0c293c`
- **Primary Brand Accent:** Neon Mint / Emerald (`#19F8B9`)
- **Secondary CTA Accent:** AWS Smile Orange (`#FF9900`)
- **Alternating Light Sections:** Cool Off-White (`#F4F7FA`) with crisp white cards

## Prerequisites

- **Node.js 20+** (recommended: **Node.js 22.18+** for native `node server.ts` execution)
- **npm**

> Note: This full-stack React + Express app cannot be opened directly as a static HTML file or via VS Code Live Server. Always run it through the terminal using the steps below.

## Quick Start

```bash
cd aws-sbg-kbtcoe
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. Both the Vite frontend and Express API (`/api/*`) run on the same port.

## Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Available variables:
- `PORT` — Server port (default: `3000`)
- `ADMIN_PASSCODE` — Optional passcode for the Admin Console. Always overrides any password created through first-run setup.
- `SESSION_SECRET` — Optional secret for signing HMAC admin session cookies/tokens. Defaults to an ephemeral cryptographic secret generated on each server boot.
- `NODE_ENV` — `development` or `production`

## Typecheck, Build & Production Run

```bash
# Type check frontend + backend
npm run lint

# Build frontend into dist/
npm run build

# Run in production mode
# macOS / Linux:
NODE_ENV=production npm start
# Windows PowerShell:
$env:NODE_ENV="production"; npm start
```

> On Node versions older than `22.18`, use `npx tsx server.ts` instead of `node server.ts`.

## Deploy on Vercel (Serverless)

This project includes ready-to-use Vercel serverless configuration:
- `vercel.json` — Builds `dist/` via Vite, bundles `backend/data/store.json`, routes `/api/*` to the Express serverless function (`api/index.ts`), and serves SPA routes from `dist/index.html`.
- `api/index.ts` — Serverless entry point wrapping the shared Express app (`backend/app.ts`).
- `backend/store.ts` — Automatically seeds `/tmp/aws-sbg-kbtcoe-store.json` from the bundled `backend/data/store.json` when running on Vercel (`process.env.VERCEL`).

> **Storage Note:** Vercel's serverless filesystem is read-only outside `/tmp`, and `/tmp` resets on cold starts/redeploys. The bundled `store.json` (club info, 14-member roster, events, resources, FAQs) always loads reliably, while live edits/RSVPs/applications on Vercel are temporary until you connect a persistent cloud database (e.g., Supabase Postgres, Upstash Redis, or AWS DynamoDB).

### Vercel Deployment Steps
1. Push the contents of `aws-sbg-kbtcoe/` to a GitHub repository.
2. Import the repo at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Vite**).
3. Add these **Environment Variables** in Vercel:
   - `NODE_ENV` = `production`
   - `ADMIN_PASSCODE` = *(strong passcode for the Admin Console)*
   - `SESSION_SECRET` = *(random 32+ character string)*
4. Click **Deploy**.

## Admin Console & Persistent Store

Click **Admin Portal** in the footer:
- If `ADMIN_PASSCODE` is **not** set, you will be prompted to create an admin password (min 8 characters) on first run.
- If `ADMIN_PASSCODE` **is** set, sign in with that passcode.
- Full persistent CRUD is supported for: **Club Metadata**, **Events**, **RSVPs** (+ CSV export), **Membership Applications** (+ status review & CSV export), **Projects**, **Team Members**, **Learning Resources**, **Highlights**, **FAQs**, and **Social Links**.
- Data is atomically saved to `backend/data/store.json` and auto-seeded on boot if missing.

## Project Structure

```text
aws-sbg-kbtcoe/
├── server.ts                  # Single-port Express + Vite/static entry point
├── backend/
│   ├── auth.ts                # Scrypt password hashing, HMAC sessions, rate limiter
│   ├── seed.ts                # Default KBTCOE seed data
│   ├── store.ts               # Atomic JSON store (auto-creates backend/data/store.json)
│   ├── types.ts               # Backend data models
│   ├── validation.ts          # Input sanitization, URL safety, CSV escaping
│   └── routes/
│       ├── public.ts          # Public GET & RSVP/Membership POST endpoints
│       └── admin.ts           # Protected CRUD + CSV export endpoints
├── public/
│   └── assets/images/
│       ├── logo.png           # Official AWS SBG MVP's KBTCOE logo
│       └── event-workshop.png # Workshop auditorium hero/about visual
├── src/
│   ├── api/client.ts          # Typed API client for public & admin calls
│   ├── components/            # Sections 01–10, HeroCloudVisual, ProjectsDrawer, AdminConsole
│   ├── App.tsx                # Main application shell & modal state
│   ├── index.css              # Tailwind v4 theme, palette, animations & reduced-motion
│   ├── main.tsx
│   └── types.ts
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
