# Earlynix

**Discover career opportunities before they become obvious public job postings.**

Earlynix is an India-first career opportunity intelligence platform built for professionals across the technology industry. It helps technology professionals look beyond conventional job boards by tracking growing companies, evaluating evidence-backed hiring signals alongside confirmed job openings, researching company context, identifying relevant contacts, and preparing personalized outreach drafts.

> **Repository Status:** Early-stage monorepo (`apps/web` + `apps/api`). The marketing/waitlist frontend and Cloudflare Workers API foundation (`GET /api/v1/health`) are implemented; database persistence, authentication, and live intelligence endpoints are planned.

---

## Table of Contents

- [1. Product Overview](#1-product-overview)
- [2. Technology Stack](#2-technology-stack)
- [3. Architecture](#3-architecture)
- [4. Repository Structure](#4-repository-structure)
- [5. Local Development Setup](#5-local-development-setup)
- [6. Environment Variables](#6-environment-variables)
- [7. API Documentation](#7-api-documentation)
- [8. Database and Data Architecture](#8-database-and-data-architecture)
- [9. Security and Engineering Practices](#9-security-and-engineering-practices)
- [10. Development Workflow](#10-development-workflow)
- [11. Testing and Quality Checks](#11-testing-and-quality-checks)
- [12. Deployment](#12-deployment)
- [13. Scaling and Future Architecture](#13-scaling-and-future-architecture)
- [14. Current Project Status](#14-current-project-status)
- [15. Contribution Guidance](#15-contribution-guidance)

---

## 1. Product Overview

Traditional job portals only surface roles after companies publish formal listings and attract high applicant volume. Earlynix is not intended to be another conventional job-finding portal; it is designed as an opportunity intelligence and search workspace that pairs publicly announced openings with early, observable indicators of team growth.

### Target Audience

Earlynix is designed for technology professionals across multiple career paths, including:

- Software Developers and Software Engineers
- Forward Deployed Engineers
- DevOps, Cloud, Platform, and Site Reliability Engineers (SRE)
- Data Engineers and AI/ML Engineers
- Cybersecurity Engineers
- Other technology and engineering professionals

**Initial launch focus:** Developers. The architecture and domain model are intended to expand across adjacent technology roles without changing the core product identity.

### Intended Product Workflow

```text
Discover → Identify → Research → Connect → Pursue → Track
```

### Core Capabilities (Product Vision vs. Current Implementation)

| Capability | Product Purpose | Current Repository Status |
|---|---|---|
| **Confirmed Jobs** | Surface publicly advertised job openings from company career pages and ATS boards | Interactive UI preview in `hero-preview/DiscoveryFeedView.tsx` using static demo data |
| **Hiring Signals** | Highlight observable company activity suggesting potential current or future hiring interest | Interactive UI preview in `hero-preview/DiscoveryFeedView.tsx` using static demo data |
| **Company Intelligence** | Present company overview, products, observable tech stack, and recent activity | Interactive UI preview in `hero-preview/CompanyIntelligenceView.tsx` using static demo data |
| **Contact Discovery** | Identify potentially relevant public professional contacts at target companies | Interactive UI preview in `hero-preview/ContactDiscoveryView.tsx` using static demo data |
| **Personalized Outreach** | Prepare tailored outreach drafts for users to review, edit, and send manually | Interactive UI preview in `hero-preview/OutreachEditorView.tsx` using static demo data |
| **Opportunity Matching** | Evaluate alignment between a user's skills/preferences and surfaced opportunities | Simulated compatibility breakdown in `hero-preview/heroPreviewData.ts` |
| **Saved Opportunities** | Bookmark companies, signals, and openings for follow-up | Interactive demo state in landing preview |
| **Application Tracking** | Track outreach and application stages across companies | Interactive UI preview in `hero-preview/TrackerView.tsx` using static demo data |
| **Signal Copilot** | Help users interpret hiring signals, evaluate timing, and decide what to pursue | Interactive UI preview in `hero-preview/SignalCopilotView.tsx` using static demo data |

### Product Integrity Rules

All engineering, copy, and data-modeling decisions in Earlynix must preserve these invariants:

1. **Confirmed Jobs vs. Hiring Signals:** Always keep publicly advertised vacancies distinct from hiring signals. A hiring signal is an evidence-backed indicator of potential hiring interest, never a confirmed job vacancy.
2. **No Outcome Guarantees:** Earlynix never claims or implies guaranteed interviews, replies, or job offers.
3. **Human-in-the-Loop Outreach:** Earlynix prepares outreach drafts for users to review, edit, and send themselves. It must never send automated emails on a user's behalf.

---

## 2. Technology Stack

### Implemented in the Repository

| Layer | Technology | Version (from manifests) | Responsibility |
|---|---|---|---|
| **Frontend UI** | React + React DOM | `^18.3.1` | Component-based SPA rendering landing experience, interactive demo, and legal pages |
| **Build Tool** | Vite (`@vitejs/plugin-react`) | `^6.1.0` | Fast local dev server, HMR, `@/*` path aliasing, and production asset bundling |
| **Language** | TypeScript | `~5.7.2` | Static type safety across both `@earlynix/web` and `@earlynix/api` |
| **Styling** | Tailwind CSS + PostCSS + Autoprefixer | `^3.4.17` | Utility-first styling, dark theme tokens, and responsive layout |
| **Routing** | React Router (`react-router-dom`) | `^6.29.0` | Client-side routing for `/`, `/privacy`, `/terms`, and fallback handling |
| **Forms & Validation** | React Hook Form + Zod + `@hookform/resolvers` | `^7.54.2` / `^3.24.2` | Waitlist form state management and client-side schema validation |
| **UI Utilities** | `lucide-react`, `clsx`, `tailwind-merge` | `^0.475.0` / `^2.1.1` / `^3.0.1` | Iconography and conditional Tailwind class composition (`cn`) |
| **Backend Runtime** | Cloudflare Workers | Compatibility `2026-12-01` | Edge HTTP request handling for the API |
| **Backend Tooling** | Wrangler | `^4` | Local Worker emulation (`wrangler dev`), dry-run builds, type generation, and deploys |
| **Backend Testing** | Vitest + `@cloudflare/vitest-plugin` | `^4.1.0` / `^1.4.3` | Worker unit and integration tests |
| **Monorepo** | npm Workspaces | Root `package.json` | Manages `@earlynix/web` and `@earlynix/api` with a single `package-lock.json` |

### Planned (Not Yet Installed or Configured)

| Layer | Planned Technology | Responsibility |
|---|---|---|
| **Database** | Neon PostgreSQL | Managed serverless PostgreSQL storage for waitlist, companies, signals, jobs, and user data |
| **ORM & Migrations** | Drizzle ORM + Drizzle Kit | Type-safe SQL schema definitions, queries, and versioned database migrations |

---

## 3. Architecture

Earlynix is organized as an **npm Workspaces monorepo** containing two independent applications under `apps/`:

- **`apps/web` (`@earlynix/web`):** A React single-page application built with Vite. It owns the public landing page, interactive product workspace preview, waitlist registration modal/form, and legal pages (`/privacy`, `/terms`).
- **`apps/api` (`@earlynix/api`):** A TypeScript Cloudflare Worker using `wrangler.jsonc`. It owns HTTP API routing under `/api/v1/*`, JSON response formatting, and future server-side validation, database access, and intelligence endpoints.

### Why Frontend and Backend Are Separate Workspaces

1. **Different Runtime Targets:** `@earlynix/web` targets browser DOM APIs (`ES2020`, `DOM`, `DOM.Iterable`), while `@earlynix/api` targets the Cloudflare Workers runtime (`ES2024`, `worker-configuration.d.ts`).
2. **Independent Build & Deployment Lifecycles:** The frontend compiles to static assets in `apps/web/dist`, whereas the backend bundles into a Cloudflare Worker via Wrangler.
3. **Clean Dependency Isolation:** Browser UI dependencies (`react`, `tailwindcss`, `lucide-react`) stay out of the Worker bundle, and Worker tooling (`wrangler`, `@cloudflare/vitest-plugin`) stays out of the frontend bundle.

### Current Request & Communication Flow

```mermaid
flowchart LR
    Browser["Browser<br/>@earlynix/web (React + Vite)"]
    Worker["Cloudflare Worker<br/>@earlynix/api (src/index.ts)"]
    Health["health.routes.ts<br/>GET /api/v1/health"]
    PlannedDB[("Planned: Neon PostgreSQL<br/>(Not yet implemented)")]

    Browser -- "Planned: POST /api/v1/waitlist<br/>(WaitlistForm -> waitlist.service.ts)" -.-> Worker
    Worker -- "/api/v1/health" --> Health
    Worker -. "Planned: Drizzle ORM" .-> PlannedDB
```

- **Routing in `apps/api`:** [`apps/api/src/index.ts`](apps/api/src/index.ts) normalizes trailing slashes on `url.pathname` and looks up the pathname in `ROUTE_HANDLERS`, which maps `${API_CONFIG.prefix}/health` (`/api/v1/health`) to [`handleHealthRoute`](apps/api/src/routes/health.routes.ts). Unknown routes return a `404` JSON error; uncaught errors return a `500` JSON error.
- **Frontend-to-Backend Gap:** [`apps/web/src/features/waitlist/services/waitlist.service.ts`](apps/web/src/features/waitlist/services/waitlist.service.ts) currently sends `POST /api/v1/waitlist`, which is **not yet implemented** in `apps/api`, and [`apps/web/vite.config.ts`](apps/web/vite.config.ts) does not yet define a `/api` dev proxy to `wrangler dev`.
- **Shared Packages:** There is currently no `packages/shared` workspace in the repository. Types and validation schemas live inside each workspace (`apps/web/src/features/waitlist/types/`, `apps/api/src/types/api.types.ts`) and can be extracted into a shared workspace package once cross-app API contracts grow.

---

## 4. Repository Structure

```text
Earlynix/
├── apps/
│   ├── api/                                  # Cloudflare Workers backend (@earlynix/api)
│   │   ├── src/
│   │   │   ├── config/app.config.ts          # API name, version (1.0.0), /api/v1 prefix, default headers
│   │   │   ├── lib/response.ts               # Standardized jsonResponse and errorResponse helpers
│   │   │   ├── routes/health.routes.ts       # GET /api/v1/health handler
│   │   │   ├── types/api.types.ts            # Shared API response and RouteHandler types
│   │   │   └── index.ts                      # Worker fetch entrypoint and pathname router
│   │   ├── test/
│   │   │   ├── index.spec.ts                 # Vitest suite for /api/v1/health, 405, and 404 handling
│   │   │   └── tsconfig.json                 # Test-specific TypeScript config
│   │   ├── .prettierrc                       # API code formatting rules
│   │   ├── package.json                      # API scripts and devDependencies
│   │   ├── tsconfig.json                     # Worker TypeScript configuration
│   │   ├── vitest.config.mts                 # Vitest + @cloudflare/vitest-plugin config
│   │   ├── worker-configuration.d.ts         # Wrangler-generated Env and runtime type definitions
│   │   └── wrangler.jsonc                    # Cloudflare Workers name, entry, compatibility date
│   └── web/                                  # React + Vite frontend (@earlynix/web)
│       ├── public/                           # Static assets (favicon, SVG logos, hero-flame.webp, OG image, robots.txt)
│       ├── src/
│       │   ├── app/                          # App shell (App.tsx), Providers, and React Router setup (router.tsx)
│       │   ├── components/
│       │   │   ├── common/                   # Logo and SEO head manager
│       │   │   ├── layout/                   # Navbar, Footer, PageLayout
│       │   │   └── ui/                       # Reusable UI primitives (Button, Container, Input, Select)
│       │   ├── config/site.config.ts         # Site metadata, contact email fallback, founding cohort target
│       │   ├── features/waitlist/            # Waitlist modal, form, success view, Zod schema, API service
│       │   ├── hooks/useScrollTo.ts          # Smooth anchor scrolling across routes
│       │   ├── lib/utils.ts                  # Tailwind class merging helper (cn)
│       │   ├── pages/                        # Route pages: LandingPage, PrivacyPage, TermsPage
│       │   ├── sections/landing/             # Landing sections + interactive hero-preview/ workspace demo
│       │   ├── styles/globals.css            # Tailwind directives, CSS variables, base typography
│       │   ├── main.tsx                      # React DOM entry point
│       │   └── vite-env.d.ts                 # Vite client & ImportMetaEnv type declarations
│       ├── .env.example                      # Frontend environment variable template
│       ├── index.html                        # Vite HTML entry point
│       ├── package.json                      # Frontend scripts and dependencies
│       ├── postcss.config.js                 # PostCSS configuration
│       ├── tailwind.config.js                # Tailwind theme tokens and font configuration
│       ├── tsconfig.json                     # Frontend TypeScript configuration
│       ├── tsconfig.node.json                # Node/Vite config TypeScript project reference
│       └── vite.config.ts                    # Vite config with @/* -> ./src alias
├── .gitignore                                # Ignores node_modules, dist, .env*, .dev.vars*, .wrangler
├── package.json                              # Root workspace definition and orchestration scripts
├── package-lock.json                         # Unified monorepo lockfile
└── README.md                                 # Project documentation
```

---

## 5. Local Development Setup

### Prerequisites

- **Node.js:** No `engines` field or `.nvmrc` is pinned in `package.json`; **Node.js v20 LTS or v22 LTS** is recommended (verified on `v22.16.0`).
- **npm:** **v9+** with npm Workspaces support (verified on `10.9.2`).
- **Git:** For version control.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Earlynix
```

### 2. Install Dependencies

Install dependencies for all workspaces from the repository root:

```bash
npm install
```

### 3. Configure Local Environment Variables

Copy the frontend environment template:

```bash
cp apps/web/.env.example apps/web/.env
```

See [Environment Variables](#6-environment-variables) for variable details.

### 4. Run the Applications

There is currently **no combined dev script** in the root `package.json`. Run the frontend and backend in separate terminals from the repository root:

**Terminal 1 — Frontend (`@earlynix/web`):**

```bash
npm run dev
```

- Starts the Vite dev server (default: `http://localhost:5173`).

**Terminal 2 — Backend (`@earlynix/api`):**

```bash
npm run dev:api
```

- Starts `wrangler dev` for the Cloudflare Worker (default Wrangler local server: `http://localhost:8787`).
- Verify the API is running by requesting `http://localhost:8787/api/v1/health`.

> **Note:** Because `apps/web/vite.config.ts` does not configure a dev proxy for `/api`, submitting the waitlist form on `http://localhost:5173` targets `http://localhost:5173/api/v1/waitlist`, and `POST /api/v1/waitlist` is not yet implemented in `apps/api`.

---

## 6. Environment Variables

### Currently Defined Variables

Defined in [`apps/web/.env.example`](apps/web/.env.example) and typed in [`apps/web/src/vite-env.d.ts`](apps/web/src/vite-env.d.ts):

| Variable | Workspace | Visibility | Required | Default / Example | Usage |
|---|---|---|---|---|---|
| `VITE_SITE_URL` | `@earlynix/web` | Public (bundled into client) | Optional | `http://localhost:5173` | Declared in `ImportMetaEnv` for frontend site URL configuration (`site.config.ts` currently uses `window.location.origin` with `https://earlynix.com` SSR fallback) |
| `VITE_CONTACT_EMAIL` | `@earlynix/web` | Public (bundled into client) | Optional | `hello@earlynix.com` | Contact email displayed on legal/FAQ mailto links (`site.config.ts` falls back to `hello@shekharthakur.in` if unset) |

> **Warning:** Any variable prefixed with `VITE_` is embedded into the public browser bundle by Vite. Never store secrets or API keys in `VITE_` variables.

### Backend (`@earlynix/api`) Environment & Secrets

- **Current state:** No environment variables, bindings, or `.dev.vars.example` files exist yet. `Env` in [`apps/api/worker-configuration.d.ts`](apps/api/worker-configuration.d.ts) is empty (`interface __BaseEnv_Env {}`).
- **Local development (when secrets are added):** Place local Worker secrets in `apps/api/.dev.vars` (already listed in `.gitignore`).
- **Production secrets (when needed):** Configure secrets in Cloudflare Workers using Wrangler rather than committing them to `wrangler.jsonc`:

```bash
npx wrangler secret put <SECRET_NAME> --cwd apps/api
```

### Planned Future Variables (Not Yet Configured)

When Neon PostgreSQL and authentication/intelligence services are integrated, server-side secrets such as database connection URLs and auth/provider keys will live exclusively in `@earlynix/api` (via `.dev.vars` locally and Wrangler secrets in production).

---

## 7. API Documentation

All implemented routes live in [`apps/api/src/`](apps/api/src/index.ts) under the `/api/v1` prefix defined in [`apps/api/src/config/app.config.ts`](apps/api/src/config/app.config.ts).

### Implemented Endpoints

#### `GET /api/v1/health`

Verifies that the Earlynix Worker is running and returns API metadata.

- **Request parameters / body:** None.
- **Response headers:** `Content-Type: application/json; charset=utf-8`, `Cache-Control: no-store`.
- **`200 OK` Example Response:**

```json
{
  "success": true,
  "message": "Earlynix API is running",
  "version": "1.0.0"
}
```

- **`405 Method Not Allowed`** (returned with `Allow: GET` for non-`GET` methods on `/api/v1/health`):

```json
{
  "success": false,
  "message": "Method not allowed"
}
```

- **`404 Not Found`** (returned for any unregistered path):

```json
{
  "success": false,
  "message": "Route not found"
}
```

- **`500 Internal Server Error`** (returned on unhandled exceptions in `fetch`):

```json
{
  "success": false,
  "message": "Internal server error"
}
```

### Planned API Areas (Not Yet Implemented)

The following API capabilities are planned for upcoming milestones and are **not** currently served by `apps/api`:

- **Waitlist (`POST /api/v1/waitlist`):** Already targeted by `apps/web/src/features/waitlist/services/waitlist.service.ts`; requires backend route, server-side Zod validation, honeypot/bot checks, duplicate handling, and database persistence.
- **Authentication & User Profiles:** Account session management, candidate role/skill preferences.
- **Opportunities & Signals:** Confirmed job listings feed and evidence-backed hiring signals feed.
- **Companies & Contacts:** Company intelligence profiles and public professional contact discovery.
- **Outreach & Tracking:** User-edited outreach draft storage and application/outreach status tracking.

---

## 8. Database and Data Architecture

**Current state:** No database connection, schema, ORM, or migration tooling is currently implemented in the repository.

- Neither **Neon PostgreSQL** nor **Drizzle ORM / Drizzle Kit** is installed in `package.json` or configured in `apps/api/wrangler.jsonc`.
- All data displayed in the landing page's interactive product preview comes from static TypeScript fixtures in [`apps/web/src/sections/landing/hero-preview/heroPreviewData.ts`](apps/web/src/sections/landing/hero-preview/heroPreviewData.ts).

### Planned Database Architecture

- **Database:** Neon PostgreSQL.
- **ORM & Migrations:** Drizzle ORM + Drizzle Kit inside `@earlynix/api`.
- **Expected Workflow (once introduced):** Schema definitions and SQL migrations will live in `apps/api`, with database credentials injected via `.dev.vars` locally and Cloudflare Worker secrets in production.

---

## 9. Security and Engineering Practices

### Currently Implemented

- **Non-Leaking Error Responses:** [`apps/api/src/lib/response.ts`](apps/api/src/lib/response.ts) returns consistent `{ success: false, message }` JSON payloads without stack traces or internal metadata, and defaults to `Cache-Control: no-store`.
- **Client-Side Schema Validation:** [`apps/web/src/features/waitlist/schemas/waitlist.schema.ts`](apps/web/src/features/waitlist/schemas/waitlist.schema.ts) validates email format/length (normalized via trim + lowercase), full name, experience level enum, and role enum using Zod.
- **Basic Form Bot Trap (Honeypot):** [`WaitlistForm.tsx`](apps/web/src/features/waitlist/components/WaitlistForm.tsx) includes a hidden `hp_field` input validated to be empty on the client.
- **Repository Secret Hygiene:** `.gitignore` excludes `.env`, `.env*.local`, `.env.development`, `.env.test`, `.env.production`, `.dev.vars`, `.dev.vars.*`, and `.wrangler`.

### Not Yet Implemented (Required Before Production Data Handling)

- **Server-Side Validation:** All future endpoints (starting with `POST /api/v1/waitlist`) must validate payloads and honeypot checks on the server in `apps/api` — client-side Zod checks are UX only and are not a security boundary.
- **CORS Policy:** No CORS headers or origin allowlist are configured in `apps/api` yet; add explicit origin handling when connecting `apps/web` and `apps/api` across origins.
- **Authentication & Authorization:** Not yet implemented.
- **Rate Limiting & Bot Protection:** No server-side rate limiting, Turnstile/CAPTCHA, or WAF rules are configured yet.

---

## 10. Development Workflow

### Branching Conventions

- **`main`:** Primary integration branch representing the latest reviewed state of the monorepo.
- **Feature branches:** `feature/<short-description>` (e.g., `feature/waitlist-endpoint`, `feature/company-discovery`, `feature/opportunity-matching`)
- **Bug-fix branches:** `fix/<short-description>` (e.g., `fix/waitlist-validation`, `fix/router-hash-scroll`)
- **Maintenance branches:** `chore/<short-description>` (e.g., `chore/dependency-updates`, `chore/drizzle-setup`)

### Pull Request Expectations

1. Keep pull requests small and scoped to one concern.
2. Run typechecks and builds across both workspaces before opening a PR (see [Testing and Quality Checks](#11-testing-and-quality-checks)).
3. Do not commit `.env`, `.dev.vars`, build outputs (`dist/`), or unrequested dependency changes.
4. Update `README.md` if you add workspace scripts, environment variables, API routes, or packages.

> **CI/CD Status:** No automated CI/CD workflows (such as `.github/workflows/`) exist in the repository yet. All checks must currently be run locally before merging.

---

## 11. Testing and Quality Checks

### Root Workspace Commands

All scripts below are defined in the root [`package.json`](package.json):

| Command | Workspace | Underlying Command | Purpose |
|---|---|---|---|
| `npm run dev` | `@earlynix/web` | `vite` | Start frontend dev server |
| `npm run build` | `@earlynix/web` | `tsc -b && vite build` | Type-check and build frontend bundle to `apps/web/dist` |
| `npm run preview` | `@earlynix/web` | `vite preview` | Preview built frontend bundle locally |
| `npm run typecheck` | `@earlynix/web` | `tsc --noEmit` | Run TypeScript type check on frontend |
| `npm run dev:api` | `@earlynix/api` | `wrangler dev` | Start local Cloudflare Worker dev server |
| `npm run build:api` | `@earlynix/api` | `wrangler deploy --dry-run --outdir=dist` | Validate and dry-run bundle the Worker |
| `npm run typecheck:api` | `@earlynix/api` | `tsc --noEmit` | Run TypeScript type check on Worker source |
| `npm run test:api` | `@earlynix/api` | `vitest run` | Run Worker tests in `apps/api/test/index.spec.ts` |
| `npm run deploy:api` | `@earlynix/api` | `wrangler deploy` | Deploy Worker to Cloudflare Workers |

You can also run workspace-local scripts directly, such as `npm run cf-typegen --workspace=@earlynix/api` (`wrangler types`) when updating `wrangler.jsonc` bindings.

### Current Testing & Linting Coverage

- **Backend tests (`@earlynix/api`):** Configured with Vitest and `@cloudflare/vitest-plugin` in [`apps/api/vitest.config.mts`](apps/api/vitest.config.mts), covering `GET /api/v1/health`, `405` method handling, and `404` unknown routes in [`apps/api/test/index.spec.ts`](apps/api/test/index.spec.ts).
- **Frontend tests (`@earlynix/web`):** No test runner or test suite is currently configured.
- **Linting / Formatting:** No ESLint configuration or `lint` npm script is configured in the repository. [`apps/api/.prettierrc`](apps/api/.prettierrc) is present for API formatting (`printWidth: 140`, `singleQuote: true`, `semi: true`, `useTabs: true`).

### Minimum Pre-PR Checklist

Run these checks from the repository root before opening a pull request:

```bash
npm run typecheck
npm run typecheck:api
npm run build
npm run build:api
npm run test:api
```

---

## 12. Deployment

- **Backend (`@earlynix/api`):** Configured for Cloudflare Workers in [`apps/api/wrangler.jsonc`](apps/api/wrangler.jsonc) (`name: "earlynix-api"`, `main: "src/index.ts"`, `compatibility_date: "2026-12-01"`, observability enabled). Deployment uses `npm run deploy:api` (`wrangler deploy`), which requires Cloudflare authentication.
- **Frontend (`@earlynix/web`):** Builds a static bundle into `apps/web/dist` via `npm run build`. No frontend hosting provider configuration file (e.g., Cloudflare Pages/Workers assets config) is currently committed in `apps/web`.
- **Database:** Not yet configured or provisioned in the repository.

**Current Readiness:** Earlynix currently supports local development and Worker scaffolding only. End-to-end waitlist persistence and core product APIs are not yet live.

---

## 13. Scaling and Future Architecture

As Earlynix moves from landing/waitlist foundation into the full opportunity intelligence platform, the architecture is expected to evolve incrementally:

1. **Data Persistence:** Integrate Neon PostgreSQL with Drizzle ORM and Drizzle Kit in `apps/api` to persist waitlist entries, companies, hiring signals with source/evidence links, confirmed jobs, contacts, outreach drafts, and tracker states.
2. **Waitlist & API Expansion:** Implement `POST /api/v1/waitlist` in `apps/api` with server-side Zod validation, duplicate handling, CORS, and rate limiting, alongside Vite dev proxying in `apps/web`.
3. **Authentication & Candidate Profiles:** Add user authentication and profile preferences (skills, target roles, experience, locations) to drive opportunity matching.
4. **Signal & Job Ingestion Pipelines:** Add scheduled or queue-backed workers (e.g., Cloudflare Cron Triggers / Queues when ingestion volume justifies them) to collect ATS job postings and verifiable company hiring signals while keeping the two strictly separated.
5. **Observability & Storage:** Expand structured logging/telemetry (Wrangler observability is enabled) and add object storage only when file uploads (such as resumes) are introduced.

Infrastructure additions should be driven by measured workload, latency, reliability, and cost rather than premature distribution.

---

## 14. Current Project Status

### Implemented

- npm Workspaces monorepo (`apps/web` and `apps/api`) with unified `package-lock.json`.
- Dark-themed marketing landing page (`/`), Privacy Policy (`/privacy`), and Terms of Service (`/terms`).
- Interactive hero workspace preview (`apps/web/src/sections/landing/hero-preview/`) demonstrating Hiring Signals, Confirmed Jobs, Company Intelligence, Contact Discovery, Outreach Editor, Signal Copilot, and Application Tracker using static sample data.
- Waitlist modal and form (`apps/web/src/features/waitlist/`) with React Hook Form, Zod schema validation, and honeypot field.
- Cloudflare Workers API foundation (`apps/api`) with `/api/v1/health`, JSON response helpers, `404`/`405`/`500` handling, and Vitest test spec.
- Workspace-level TypeScript typechecking and production/dry-run build scripts.

### In Progress

- **Waitlist End-to-End Wiring:** The frontend service (`waitlist.service.ts`) targets `POST /api/v1/waitlist`, which is not yet implemented in `apps/api`, and `apps/web/vite.config.ts` does not yet proxy `/api` requests to `wrangler dev`.
- **Copy & Architecture Alignment:** Legacy wording on `PrivacyPage.tsx` still mentions Supabase PostgreSQL and Cloudflare Pages Edge Functions from before the monorepo refactor, and some landing copy focuses narrowly on early-career developers while the broader platform targets technology professionals across engineering domains.

### Planned

- Neon PostgreSQL database integration with Drizzle ORM and Drizzle Kit migrations.
- Server-side `POST /api/v1/waitlist` endpoint with validation, duplicate detection, and bot protection.
- Authentication and user profile management.
- Live APIs and data pipelines for Confirmed Jobs, Hiring Signals, Company Intelligence, Contact Discovery, Opportunity Matching, Saved Opportunities, Application Tracking, Personalized Outreach drafts, and Signal Copilot.
- CORS configuration, rate limiting, automated CI/CD workflows, and frontend automated tests.

---

## 15. Contribution Guidance

No separate `docs/` directory exists in the repository; this `README.md` is the primary technical reference.

### Where to Look

| Area | Path |
|---|---|
| App shell, providers, and routes | [`apps/web/src/app/`](apps/web/src/app/router.tsx) |
| Top-level pages (`/`, `/privacy`, `/terms`) | [`apps/web/src/pages/`](apps/web/src/pages/LandingPage.tsx) |
| Landing sections & interactive demo | [`apps/web/src/sections/landing/`](apps/web/src/sections/landing/HeroSection.tsx) |
| Waitlist UI, Zod schema, and API client | [`apps/web/src/features/waitlist/`](apps/web/src/features/waitlist/services/waitlist.service.ts) |
| Shared UI primitives & site config | [`apps/web/src/components/`](apps/web/src/components/ui/Button.tsx) and [`apps/web/src/config/site.config.ts`](apps/web/src/config/site.config.ts) |
| Worker entry point & route dispatch | [`apps/api/src/index.ts`](apps/api/src/index.ts) |
| API route handlers & response helpers | [`apps/api/src/routes/`](apps/api/src/routes/health.routes.ts) and [`apps/api/src/lib/response.ts`](apps/api/src/lib/response.ts) |
| API config & TypeScript contracts | [`apps/api/src/config/app.config.ts`](apps/api/src/config/app.config.ts) and [`apps/api/src/types/api.types.ts`](apps/api/src/types/api.types.ts) |
| Worker tests | [`apps/api/test/index.spec.ts`](apps/api/test/index.spec.ts) |

### Engineering Guidelines

- Prefer small, single-purpose pull requests and reusable components.
- Keep TypeScript types strict (`strict: true` is enabled in both workspaces) and avoid `any`.
- Always validate untrusted inputs on the server in `apps/api` before persisting or acting on them.
- Avoid adding new runtime dependencies unless a clear requirement cannot be met cleanly with existing tools.
- Preserve the product distinctions between **Confirmed Jobs** and **Hiring Signals**, and keep outreach strictly user-reviewed.

---

## License

Copyright © 2026 Earlynix. All rights reserved.
