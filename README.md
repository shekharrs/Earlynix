# Earlynix

**Discover career opportunities before they become obvious public job postings.**

Earlynix is an India-first career opportunity intelligence platform built for professionals across the technology industry. Instead of starting and ending with traditional job-board listings, Earlynix helps people spot growing companies, inspect evidence-backed hiring signals alongside confirmed job openings, understand company context, identify relevant contacts, prepare personalized outreach drafts, and organize their career search in one workspace.

> **Repository Status:** Early-stage `npm Workspaces` monorepo (`apps/web` + `apps/api`). The public landing page, responsive interactive product walkthrough (sample data), waitlist registration UI, legal pages, and Cloudflare Workers health API (`GET /api/v1/health`) are implemented. Live waitlist persistence (`POST /api/v1/waitlist`), authentication, Neon PostgreSQL / Drizzle ORM, and automated intelligence pipelines are **planned** and not yet implemented.

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. What Earlynix Does & Who It Is For](#2-what-earlynix-does--who-it-is-for)
- [3. Core Features & Concepts Explained Simply](#3-core-features--concepts-explained-simply)
- [4. High-Level System Architecture](#4-high-level-system-architecture)
- [5. Complete User Journey](#5-complete-user-journey)
- [6. Opportunity Discovery & Hiring Signal Lifecycle](#6-opportunity-discovery--hiring-signal-lifecycle)
- [7. Company Intelligence & Contact Discovery](#7-company-intelligence--contact-discovery)
- [8. Personalized Outreach Workflow](#8-personalized-outreach-workflow)
- [9. Opportunity & Application Tracking](#9-opportunity--application-tracking)
- [10. Technology Stack](#10-technology-stack)
- [11. Repository Structure](#11-repository-structure)
- [12. Backend API & Request Lifecycle](#12-backend-api--request-lifecycle)
- [13. Local Development Setup & Environment Configuration](#13-local-development-setup--environment-configuration)
- [14. API Overview & Testing](#14-api-overview--testing)
- [15. Understanding the Codebase Before Contributing](#15-understanding-the-codebase-before-contributing)
- [16. Current Implementation Status & Future Direction](#16-current-implementation-status--future-direction)

---

## 1. Project Overview

Conventional job portals usually work one way: wait until a company publishes a formal listing, browse hundreds of similar posts, and submit an application alongside large applicant volume.

Earlynix approaches opportunity discovery earlier and with better context:

1. **Start from your career profile** (skills, roles, locations, experience).
2. **Surface confirmed openings alongside early evidence** from public company activity.
3. **Explain why each company or role appeared** with supporting source references and observation dates.
4. **Connect discovery to real action**: inspect the company, discover relevant public contacts, draft your own personalized message, and track saved opportunities, applications, and follow-ups cleanly.

### Core Product Guardrails

Every feature, UI state, and future backend service in Earlynix follows three rules:

1. **Never mix early signals with confirmed vacancies:** An `Early Signal` or `Strong Evidence` item indicates possible hiring activity based on observable clues—it is **not** a confirmed open job and does not automatically become one.
2. **Never claim guaranteed hiring outcomes:** Earlynix never promises interviews, replies, referrals, private contact details, or job offers.
3. **Human-in-the-loop outreach only:** Earlynix prepares editable drafts for the user to review and copy or send manually. It does **not** send automated emails on anyone's behalf.

---

## 2. What Earlynix Does & Who It Is For

### Who Uses Earlynix

Earlynix is built first for professionals across India's technology ecosystem, expanding from an initial founding cohort of software developers across engineering specialties:

- **Software Developers & Software Engineers**
- **Frontend, Backend & Full Stack Engineers**
- **Forward Deployed Engineers**
- **DevOps, Cloud, Platform & Site Reliability Engineers (SRE)**
- **Data Engineers & AI/ML Engineers**
- **Cybersecurity Engineers & other technology professionals**

### What Happens When a User Visits Today vs. Future Platform

- **Today (Implemented in `apps/web`):** Visitors explore Earlynix through the interactive landing page, inspect the 6-stage dashboard walkthrough on tablet and desktop screens (`768px+`) using sample data, read the comparison/architecture/transparency sections, and submit the Join Waitlist form (`POST /api/v1/waitlist` client call ready, backend endpoint planned).
- **Future Authenticated Platform (Planned):** Users create an account, maintain a live career profile, receive personalized feeds backed by Neon PostgreSQL and scheduled ingestion pipelines, save companies/opportunities, manage outreach drafts, and track real applications.

---

## 3. Core Features & Concepts Explained Simply

If you are new to system design or the codebase, here is what each product concept means in plain terms:

### Feature Matrix (Implemented Demo UI vs. Planned Live Platform)

| Feature | What It Does | Current Status in Repo |
|---|---|---|
| **Career Profile** | Captures skills, preferred roles, target locations, and experience band | Interactive setup UI & client-side ranking (`ProfileSetupView.tsx`, `CareerProfilePanel.tsx`) |
| **Opportunity Radar** | Shows ranked opportunities matched to your profile with *"Why in radar"* explanations | Client-side matching engine using sample fixtures (`DiscoveryFeedView.tsx`, `radarEngine.ts`) |
| **Strong Evidence, Early Signal & Confirmed Jobs** | Clearly separates advertised jobs (`Confirmed Jobs`) from multi-clue leads (`Strong Evidence`) and emerging clues (`Early Signal`) | Interactive badges, filters, and transparency matrix (`OpportunityCategoryBadge.tsx`, `SignalExplanationSection.tsx`) |
| **Company Intelligence** | Displays overview, products, observed stack, hiring evidence, recent activity, and linked roles | Interactive demo view (`CompanyIntelligenceView.tsx`) |
| **Contact Discovery** | Lists relevant founders, engineering leaders, or recruiters from public sources (no guaranteed private details) | Interactive demo view (`ContactDiscoveryView.tsx`) |
| **Personalized Outreach** | Generates editable company-specific draft subject + body for manual user review and sending | Interactive editor with save/copy states (`OutreachEditorView.tsx`) |
| **My Career Tracker & Saved Opportunities** | Tracks saved opportunities independently from `Application Status` and `Outreach Activity` | Interactive tracker with activity timeline (`TrackerView.tsx`) |
| **Waitlist Conversion Flow** | Direct modal CTA from navbar (`Join the First 50`) and hero (`Get Early Access`), plus footer-above email pill (`#waitlist`) | Implemented UI + Zod schema (`WaitlistModal.tsx`, `WaitlistForm.tsx`); backend `POST /api/v1/waitlist` planned |
| **API Health Check** | Verifies Worker availability at `GET /api/v1/health` | Implemented & tested in `apps/api` (`health.routes.ts`) |

### Key Concepts with Simple Examples

- **What is an Opportunity?**
  An opportunity is any company situation worth exploring for your career—either a publicly advertised job opening or a company showing credible signs of team or product expansion aligned with your profile.
- **What is a Hiring Signal?**
  A hiring signal is an observable clue in public data suggesting a company *might* be growing a team or preparing to hire—for example, shipping a new TypeScript product surface, expanding infrastructure repositories, or leadership posts about scaling a team. **It is a clue, not a job post.**
- **What is the difference between a Confirmed Job and a Hiring Signal?**
  - *Example 1 (Confirmed Job):* CloudNova Systems publishes *"Software Engineer (Frontend / Full Stack)"* on its public careers page with a direct job link. Earlynix displays this as a **Confirmed Job**.
  - *Example 2 (Strong Evidence / Early Signal):* KubeScale Infrastructure ships multiple public control-plane updates and leadership roadmap notes matching your React/TypeScript stack, but has no open job link. Earlynix displays this as **Strong Evidence** (multiple corroborated clues) or **Early Signal** (single emerging clue) with source references and observation dates, explicitly marked as **not a confirmed vacancy**.
- **What is Company Intelligence?**
  A structured summary of what a company builds, the technologies observed in its engineering work, recent updates, and why evidence points to relevant teams—so you do not have to piece together five browser tabs before deciding whether to apply or reach out.
- **What is Contact Discovery?**
  Identifying relevant engineering managers, founders, or recruiters associated with the company from public information (such as team pages, open-source maintainers, and public talks). Not every company has publicly listed contacts or verified direct contact details.
- **What is Personalized Outreach?**
  A draft assistant that turns your profile + company evidence into a tailored introductory email draft you edit and send yourself. Nothing is ever sent automatically.
- **What is Opportunity & Application Tracking?**
  Keeping three distinct actions separate in **My Career Tracker**:
  1. **Saving** an opportunity to monitor it.
  2. **Applying** to a role (`Application Status`).
  3. **Messaging** someone (`Outreach Activity` and follow-up dates).

---

## 4. High-Level System Architecture

This diagram shows how the pieces fit together today (solid boxes) versus planned infrastructure (dashed subgraphs).

```mermaid
flowchart TB
    User["User Browser (Desktop, Tablet, Mobile)"]

    subgraph Frontend["apps/web - Implemented SPA (React + Vite + TypeScript)"]
        UI["Landing Sections & Legal Routes (/, /privacy, /terms)"]
        Demo["Hero Dashboard Preview (>= 768px only, Sample Data)"]
        Form["WaitlistModal & WaitlistForm (React Hook Form + Zod)"]
        Service["waitlist.service.ts (fetch POST /api/v1/waitlist)"]
        UI --> Form
        Form --> Service
        UI --> Demo
    end

    subgraph Backend["apps/api - Cloudflare Workers Edge API"]
        Router["src/index.ts (Pathname Router)"]
        Health["routes/health.routes.ts - IMPLEMENTED (GET /api/v1/health)"]
        Resp["lib/response.ts (JSON & Error Helpers)"]
        PlannedRoutes["PLANNED Routes (Waitlist, Auth, Profiles, Signals, Jobs, Tracker)"]
        PlannedVal["PLANNED Server Validation (Zod) & Services Layer"]
        Router --> Health
        Health --> Resp
        Router -. "Future routing" .-> PlannedRoutes
        PlannedRoutes -.-> PlannedVal
    end

    subgraph PlannedData["PLANNED Persistence Layer (Not Yet Implemented)"]
        Drizzle["Planned: Drizzle ORM + Migrations"]
        Neon[("Planned: Neon PostgreSQL")]
        Drizzle -.-> Neon
    end

    subgraph PlannedIngestion["PLANNED External Ingestion Sources (Not Yet Implemented)"]
        ATS["Public Career Pages & ATS Boards"]
        Public["Public Engineering Blogs, Repos & Changelogs"]
        Workers["Planned: Background Ingestion & Signal Evaluation Workers"]
        ATS -.-> Workers
        Public -.-> Workers
        Workers -.-> Neon
    end

    User --> UI
    Service -. "POST /api/v1/waitlist (Planned backend route + Vite dev proxy)" .-> Router
    User -->|"Health check GET /api/v1/health"| Router
    PlannedVal -.-> Drizzle
```

**How communication works right now:**
- The browser renders the React SPA from `apps/web`, including the waitlist UI and interactive sample-data dashboard walkthrough.
- Waitlist submissions call `POST /api/v1/waitlist` in `apps/web/src/features/waitlist/services/waitlist.service.ts`.
- Currently, `apps/api` implements `GET /api/v1/health`, standardized response/error utilities, and Wrangler worker configuration (`wrangler.jsonc`). Waitlist persistence, CORS configuration, database tables, and background ingestion are planned next steps.

---

## 5. Complete User Journey

```mermaid
flowchart LR
    P["1. Profile\nSet skills, roles,\nlocations & experience"]
    D["2. Discover\nExplore Radar leads\n& Confirmed Jobs"]
    C["3. Company Intelligence\nInspect stack, activity\n& dated evidence"]
    N["4. Contacts\nIdentify relevant\npublic contacts"]
    O["5. Outreach\nReview, edit & send\npersonalised draft"]
    T["6. Track\nManage saved items,\napplications & follow-ups"]

    P -->|"Matches against profile"| D
    D -->|"Select company to inspect"| C
    C -->|"View people on relevant team"| N
    N -->|"Pre-fill context into draft"| O
    O -->|"Log outreach & reminders"| T
    D -. "Bookmark or start application" .-> T
    T -. "Refine preferences or cycle" .-> P
```

### Stage-by-Stage Summary

1. **Profile:** User enters technical skills, preferred roles (`Frontend`, `Full Stack`, `Software Engineer`, etc.), preferred locations, and years of experience.
2. **Discover:** Earlynix scores and classifies items into **Confirmed Jobs**, **Strong Evidence**, and **Early Signal** leads, showing *Why in radar* match breakdowns.
3. **Company Intelligence:** User inspects what the company builds, its observed stack, recent activity timeline, and source-linked evidence.
4. **Contacts:** User inspects relevant public team leads (when available in public sources) and chooses someone appropriate for an introduction.
5. **Outreach:** Earlynix prepares an editable draft referencing both the user's profile and company context. The user manually reviews, copies, or sends it.
6. **Track:** User manages saved opportunities, application pipeline status, outreach status, and follow-up dates in **My Career Tracker**.

---

## 6. Opportunity Discovery & Hiring Signal Lifecycle

This conceptual workflow shows how Earlynix turns public sources into transparent, personalized results—while protecting the boundary between clues and real vacancies.

```mermaid
flowchart TD
    S1["1. Collect Public Sources\n(Career boards, engineering blogs,\npublic repos, release notes)"]
    S2["2. Identify Activity & Evidence\n(Attach source URL, evidence summary,\nand observation date)"]
    S3["3. Evaluate & Organise\n(Assess credibility and whether a\nreal open job posting exists)"]

    S4{"4. Classify Result"}
    CJ["Confirmed Jobs\nPublicly advertised vacancy\nbacked by an active job posting"]
    SE["Strong Evidence\nMultiple corroborated indicators\n(NOT a confirmed vacancy)"]
    ES["Early Signal\nEmerging single/early indicator\n(NOT a confirmed vacancy)"]

    RULE["Invariant Rule: A Hiring Signal NEVER automatically becomes a Confirmed Job.\nUpgrading requires an actual public job posting."]

    S5["5. Link to Company Intelligence\n(Attach overview, stack & timeline)"]
    S6["6. Match Against User Profile\n(Skill, role, location & experience fit)"]
    S7["7. Display in Opportunity Radar\n(Badge, Why in radar, source URL & date)"]

    S1 --> S2 --> S3 --> S4
    S4 -->|"Active job link exists"| CJ
    S4 -->|"Multiple clues, no job link"| SE
    S4 -->|"Emerging clue, no job link"| ES
    SE -.-> RULE
    ES -.-> RULE
    CJ --> S5
    SE --> S5
    ES --> S5
    S5 --> S6 --> S7
```

**Why source references and observation dates matter:**
Every surfaced item pairs what happened with **where it was observed** and **when it was observed** so users can judge freshness and verify evidence directly instead of trusting opaque scores. *(In the current repository, this evaluation logic is demonstrated client-side via [`radarEngine.ts`](apps/web/src/sections/landing/hero-preview/radarEngine.ts) on static sample fixtures in [`heroPreviewData.ts`](apps/web/src/sections/landing/hero-preview/heroPreviewData.ts); automated server ingestion is planned.)*

---

## 7. Company Intelligence & Contact Discovery

```mermaid
flowchart LR
    CO["Company Record\n(Overview, industry, locations)"]
    ACT["Company Activity\n(Releases, engineering posts,\nproduct milestones)"]
    EVID["Hiring Evidence\n(Dated clues + source URLs)"]
    OPPS["Opportunities\n(Confirmed Jobs / Radar Leads)"]
    SRC["Public Professional Sources\n(Team pages, public maintainers,\ntalks & public bios)"]
    CONT["Relevant Contacts (Optional)\n(Founders, Eng Managers, Recruiters)"]

    CO --> ACT
    CO --> EVID
    CO --> OPPS
    ACT --> EVID
    EVID --> OPPS
    CO --> SRC
    SRC -->|"When publicly available"| CONT
    OPPS -. "Guides which team matters" .-> CONT
```

**Important boundary:** Company Intelligence explains the *why* behind an opportunity before you spend effort writing to someone. Contact Discovery relies strictly on public information; if a company does not publish team leads or contact channels, Earlynix never fabricates or guarantees private contact information.

---

## 8. Personalized Outreach Workflow

```mermaid
flowchart LR
    A["Select Opportunity\nor Company"]
    B["Select Relevant\nContact"]
    C["Earlynix Prepares\nPersonalized Draft"]
    D["User Reviews &\nEdits Subject/Body"]
    E["User Copies or\nManually Sends Note"]
    F["Record Outreach\nActivity"]
    G["Track Follow-up\nStatus"]

    A --> B --> C --> D --> E --> F --> G
```

**User control is explicit:** Earlynix prepares context-aware drafts (demonstrated in [`OutreachEditorView.tsx`](apps/web/src/sections/landing/hero-preview/OutreachEditorView.tsx)) so users do not start from a blank screen. Every message displays `"Reviewed & sent by you"`—Earlynix never connects to a user's inbox to fire off unsolicited automated messages.

---

## 9. Opportunity & Application Tracking

```mermaid
flowchart TD
    D["Discover Opportunity\n(Radar or Confirmed Jobs)"]
    SAVE["Save Opportunity\nBookmark for watching later\n(No application or message yet)"]
    APP["Record Application Activity\n(Application Status:\nPreparing -> Applied -> Interview -> Offer)"]
    OUT["Record Outreach Activity\n(Outreach Status:\nDraft -> Note Sent -> Follow-up Due)"]
    REV["Review Progress in My Career Tracker\n(Summary metrics + Activity Log timeline)"]

    D --> SAVE
    SAVE --> APP
    SAVE --> OUT
    D --> APP
    D --> OUT
    APP --> REV
    OUT --> REV
```

**Why these three states stay separate:** Saving a promising early-signal company does not mean you applied to a job; and sending an intro message to an engineering manager (`Outreach Activity`) is tracked separately from submitting an application (`Application Status`) so your progress stays honest and clear.

---

## 10. Technology Stack

### Implemented in the Repository

| Technology | Workspace | Plain-English Purpose & Why It Is Used |
|---|---|---|
| **React 18 + React DOM** | `apps/web` | Builds reusable interactive UI components (landing sections, interactive workspace preview, modals) |
| **Vite (`^6.1.0`)** | `apps/web` | Provides fast local HMR development and bundles optimized production HTML/CSS/JS |
| **TypeScript (`~5.7.2`, strict)** | Both | Catches type mismatches across props, API types, and schemas before runtime |
| **Tailwind CSS (`^3.4.17`)** | `apps/web` | Utility-first dark obsidian styling, responsive breakpoints (`sm`, `md`, `lg`, `xl`), and consistent tokens |
| **React Router (`^6.29.0`)** | `apps/web` | Handles client-side routes (`/`, `/privacy`, `/terms`, fallback `*`) |
| **React Hook Form + Zod** | `apps/web` | Manages waitlist form inputs cleanly and validates fields (`waitlistSchema`) with clear error messages |
| **Lucide React** | `apps/web` | Lightweight SVG icon set used across sections, buttons, and dashboard previews |
| **Cloudflare Workers + Wrangler 4** | `apps/api` | Runs backend API endpoints at the edge with low latency and zero server provisioning |
| **Vitest + `@cloudflare/vitest-plugin`** | `apps/api` | Runs automated tests against the actual Workers runtime locally |
| **npm Workspaces** | Root | Manages `@earlynix/web` and `@earlynix/api` from one root `package.json` and lockfile |

### Planned Infrastructure (Not Yet Installed or Configured)

| Technology | Planned Location | Why It Is Planned |
|---|---|---|
| **Neon PostgreSQL** | `apps/api` | Serverless PostgreSQL database for storing waitlist entries, companies, signals, jobs, outreach drafts, and tracking records |
| **Drizzle ORM + Drizzle Kit** | `apps/api` | Type-safe SQL queries and versioned database migrations sharing TypeScript types cleanly with Worker handlers |
| **Shared Workspace Package** | `packages/shared` (planned) | Will house shared API request/response contracts and Zod validation schemas once frontend and backend share live endpoints |

---

## 11. Repository Structure

### Visual Map of Existing Workspaces

```mermaid
flowchart TD
    Root["Earlynix Root (package.json Workspaces)"]
    Web["apps/web (@earlynix/web)"]
    Api["apps/api (@earlynix/api)"]
    PlannedPkg["PLANNED: packages/ & docs/\n(Do not exist yet)"]

    Root --> Web
    Root --> Api
    Root -.-> PlannedPkg

    Web --> WebApp["src/app/\nApp shell, providers & router"]
    Web --> WebPages["src/pages/\nLandingPage, PrivacyPage, TermsPage"]
    Web --> WebSec["src/sections/landing/\nHero, Comparison, Architecture,\nClarity, FAQ, FinalCTA + hero-preview"]
    Web --> WebFeat["src/features/waitlist/\nModal, Form, Zod schema & API service"]
    Web --> WebUI["src/components/\nNavbar, Footer, PageLayout, ui/ primitives"]

    Api --> ApiIdx["src/index.ts\nFetch entrypoint & route lookup"]
    Api --> ApiRoutes["src/routes/health.routes.ts\nGET /api/v1/health"]
    Api --> ApiLib["src/lib/response.ts\nJSON & error response builders"]
    Api --> ApiTest["test/index.spec.ts\nVitest Worker specs"]
```

### Actual Directory Tree

```text
Earlynix/
├── apps/
│   ├── api/                                  # Cloudflare Workers backend (@earlynix/api)
│   │   ├── src/
│   │   │   ├── config/app.config.ts          # API name, version (1.0.0), /api/v1 prefix, default headers
│   │   │   ├── lib/response.ts               # Standardized jsonResponse and errorResponse helpers
│   │   │   ├── routes/health.routes.ts       # GET /api/v1/health handler (Implemented)
│   │   │   ├── types/api.types.ts            # Shared API response and RouteHandler types
│   │   │   └── index.ts                      # Worker fetch entrypoint and pathname router
│   │   ├── test/
│   │   │   ├── index.spec.ts                 # Vitest suite for /api/v1/health, 405, and 404 handling
│   │   │   └── tsconfig.json                 # Test-specific TypeScript config
│   │   ├── .prettierrc                       # API formatting config
│   │   ├── package.json                      # API scripts & dependencies
│   │   ├── tsconfig.json                     # Worker TypeScript config
│   │   ├── vitest.config.mts                 # Vitest + Cloudflare Worker plugin config
│   │   ├── worker-configuration.d.ts         # Wrangler Env & runtime types
│   │   └── wrangler.jsonc                    # Cloudflare Worker manifest
│   └── web/                                  # React + Vite frontend (@earlynix/web)
│       ├── public/                           # favicon.svg, logo SVGs, hero-flame.webp, og-image.svg, robots.txt
│       ├── src/
│       │   ├── app/                          # App.tsx, providers.tsx, router.tsx
│       │   ├── components/
│       │   │   ├── common/                   # Logo.tsx, SEO.tsx
│       │   │   ├── layout/                   # Navbar.tsx, Footer.tsx, PageLayout.tsx
│       │   │   └── ui/                       # Button.tsx, Container.tsx, Input.tsx, Select.tsx
│       │   ├── config/site.config.ts         # Site metadata, contact email fallback, First 50 target
│       │   ├── features/waitlist/            # WaitlistModal, WaitlistForm, WaitlistSuccess, notification popup, schema & service
│       │   ├── hooks/useScrollTo.ts          # Anchor & cross-route smooth scroll hook
│       │   ├── lib/utils.ts                  # Tailwind cn() helper
│       │   ├── pages/                        # LandingPage.tsx, PrivacyPage.tsx, TermsPage.tsx
│       │   ├── sections/landing/             # Hero, Comparison, CapabilitiesGrid, SignalExplanation, FAQ, FinalCTA + hero-preview/
│       │   ├── styles/globals.css            # Tailwind setup, CSS variables, grain/gradients, autofill & reduced-motion rules
│       │   ├── main.tsx                      # React DOM entry point
│       │   └── vite-env.d.ts                 # Vite client & env typings
│       ├── .env.example                      # Frontend env template
│       ├── index.html                        # HTML template & fonts
│       ├── package.json                      # Frontend scripts & dependencies
│       ├── postcss.config.js                 # PostCSS plugins
│       ├── tailwind.config.js                # Color & font theme tokens
│       ├── tsconfig.json                     # Frontend TypeScript config
│       ├── tsconfig.node.json                # Node/Vite config TS project reference
│       └── vite.config.ts                    # Vite config (@/* path alias)
├── .gitignore
├── package-lock.json
├── package.json                              # Monorepo root workspace scripts
└── README.md
```

> **Note on planned directories:** `packages/` (shared schemas/types), `docs/` (extra long-form docs), and `apps/api/src/db/` (Drizzle schemas & migrations) do **not** exist yet.

---

## 12. Backend API & Request Lifecycle

This sequence diagram separates **what works today** in `apps/api` from the **intended lifecycle** for upcoming endpoints like `POST /api/v1/waitlist`.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Web as Frontend (apps/web)
    participant Router as Worker index.ts (apps/api)
    participant Route as health.routes.ts (Implemented)
    participant Planned as Planned: Waitlist / Product Route + Zod + Service
    participant DB as Planned: Neon PostgreSQL (Drizzle ORM)

    Note over User,Route: 1. CURRENT IMPLEMENTED FLOW (GET /api/v1/health)
    User->>Router: GET /api/v1/health
    Router->>Router: Normalize URL pathname & match ROUTE_HANDLERS
    Router->>Route: handleHealthRoute(request)
    Route-->>User: 200 OK JSON { success: true, version: "1.0.0" } (or 405/404)

    Note over User,DB: 2. INTENDED FUTURE FLOW (Waitlist & Live Product Endpoints - NOT YET IMPLEMENTED)
    User->>Web: Submit WaitlistForm (React Hook Form + client Zod check)
    Web->>Router: POST /api/v1/waitlist (currently returns 404 until implemented)
    Router-.->Planned: Dispatch to waitlist route handler
    Planned-.->Planned: Server-side Zod validation + honeypot/rate check
    Planned-.->DB: Insert/check duplicate email via Drizzle ORM
    DB-.->Planned: Registration result
    Planned-.->Web: 201 Created / 200 Duplicate JSON response
    Web-->>User: Show WaitlistSuccess confirmation pass
```

---

## 13. Local Development Setup & Environment Configuration

### Prerequisites

- **Node.js:** v20 LTS or v22 LTS recommended (verified on `v22.16.0`).
- **npm:** v9+ with Workspaces support (verified on `10.9.2`).

### Setup Steps

1. **Install dependencies** from the repository root:

   ```bash
   npm install
   ```

2. **Copy frontend environment template** (optional defaults work out of the box):

   ```bash
   cp apps/web/.env.example apps/web/.env
   ```

3. **Run frontend and backend in separate terminals** (there is no combined root dev script yet):

   - **Frontend (`@earlynix/web`):** `npm run dev` (starts Vite at `http://localhost:5173`).
   - **Backend (`@earlynix/api`):** `npm run dev:api` (starts `wrangler dev` at `http://localhost:8787`).
   - Verify backend health at `http://localhost:8787/api/v1/health`.

> **Important local limitation:** `apps/web/vite.config.ts` does not configure a `/api` proxy to `http://localhost:8787`, and `POST /api/v1/waitlist` is not yet implemented in `apps/api`. Submitting the live waitlist form will fail the network `POST` cleanly and display an inline retry error banner without crashing the UI.

### Environment Variables

Defined in [`apps/web/.env.example`](apps/web/.env.example) and typed in [`apps/web/src/vite-env.d.ts`](apps/web/src/vite-env.d.ts):

| Variable | Workspace | Visibility | Default / Fallback | Purpose |
|---|---|---|---|---|
| `VITE_SITE_URL` | `@earlynix/web` | Public (browser bundle) | `window.location.origin` / `https://earlynix.com` | Canonical/SEO site URL |
| `VITE_CONTACT_EMAIL` | `@earlynix/web` | Public (browser bundle) | `hello@shekharthakur.in` | Contact mailto displayed on Privacy, Terms, and FAQ |

- **Backend secrets (`apps/api`):** No environment variables or bindings are configured yet (`Env` in `worker-configuration.d.ts` is empty). Future database URLs and auth secrets will use `apps/api/.dev.vars` locally (gitignored) and `npx wrangler secret put <SECRET_NAME> --cwd apps/api` in production. **Never prefix secrets with `VITE_`.**

---

## 14. API Overview & Testing

### Implemented Endpoints (`apps/api`)

#### `GET /api/v1/health`

- **200 OK:** `{ "success": true, "message": "Earlynix API is running", "version": "1.0.0" }` (`Cache-Control: no-store`).
- **405 Method Not Allowed:** Returned for non-`GET` methods on `/api/v1/health` (`Allow: GET`).
- **404 Not Found:** Returned for any unregistered path.
- **500 Internal Server Error:** Safe JSON fallback without stack traces.

### Workspace Scripts & Verification Commands

Run from repository root:

```bash
npm run typecheck      # Frontend tsc --noEmit
npm run typecheck:api  # Backend Worker tsc --noEmit
npm run build          # Frontend Vite production build -> apps/web/dist
npm run build:api      # Wrangler dry-run bundle validation
npm run test:api       # Vitest Worker test suite (apps/api/test/index.spec.ts)
```

> Note: Backend unit tests (`vitest`) cover `/api/v1/health`, `405`, and `404`. No frontend unit test runner or CI/CD pipeline (`.github/workflows/`) is configured yet.

---

## 15. Understanding the Codebase Before Contributing

If you are joining or revisiting the codebase later, use this quick map before writing code:

1. **Where the frontend lives:** [`apps/web/src/`](apps/web/src/main.tsx) — all React pages, landing sections, UI primitives, and client forms.
2. **Where the backend lives:** [`apps/api/src/`](apps/api/src/index.ts) — Cloudflare Worker HTTP entrypoint and handlers.
3. **Where API routes are defined:** Mapped in `ROUTE_HANDLERS` inside [`apps/api/src/index.ts`](apps/api/src/index.ts), with individual handlers in `apps/api/src/routes/`.
4. **Where business logic belongs:**
   - Future server business rules & orchestration belong in `apps/api/src/services/` (planned alongside route handlers), never trusted only on the client.
   - Sample demo logic for the hero walkthrough currently lives in `apps/web/src/sections/landing/hero-preview/` (`radarEngine.ts`, `useGuidedWalkthrough.ts`).
5. **Where validation schemas belong:** Waitlist client validation lives in [`apps/web/src/features/waitlist/schemas/waitlist.schema.ts`](apps/web/src/features/waitlist/schemas/waitlist.schema.ts). Server-side Zod validation must also live in `apps/api` (or a future shared `packages/shared` workspace) before database writes are enabled.
6. **Where database schemas and migrations belong (Planned):** Will live inside `apps/api/src/db/` using Drizzle ORM + Drizzle Kit once Neon PostgreSQL is connected (not present yet).
7. **How frontend requests reach the backend:** Frontend service modules such as [`waitlist.service.ts`](apps/web/src/features/waitlist/services/waitlist.service.ts) call relative paths (`/api/v1/...`). Locally, a Vite dev proxy (to be added to `apps/web/vite.config.ts`) or same-origin deployment will route `/api/v1/*` to the Worker.
8. **How to run the project locally:** Run `npm install`, start `npm run dev` (frontend) and `npm run dev:api` (Worker API) in separate terminals.
9. **How to test the application:** Run `npm run test:api`, `npm run typecheck`, `npm run typecheck:api`, `npm run build`, and `npm run build:api`. Check UI changes manually across mobile (`320px–460px`), tablet (`768px–1023px`), and desktop (`1024px+`).
10. **What to read first:** Start with this `README.md`, then [`apps/web/src/app/router.tsx`](apps/web/src/app/router.tsx), [`apps/web/src/pages/LandingPage.tsx`](apps/web/src/pages/LandingPage.tsx), and [`apps/api/src/index.ts`](apps/api/src/index.ts).

### Simple Contribution Workflow

```text
Understand the feature
→ Locate the relevant workspace & module (apps/web or apps/api)
→ Read the existing implementation and integrity rules
→ Make a focused, well-typed change
→ Run typechecks, builds, and tests across workspaces
→ Open a small pull request explaining what changed and how it was verified
```

---

## 16. Current Implementation Status & Future Direction

### Implemented Today

- `npm Workspaces` monorepo (`apps/web`, `apps/api`) with Cloudflare Workers API scaffold (`GET /api/v1/health` + Vitest tests).
- Responsive obsidian landing page (`/`) with unified header/grid alignment, **Other Platforms vs Earlynix**, **Platform Architecture**, **Clarity & Transparency**, **FAQ**, Waitlist CTA flow (`WaitlistModal` + `#waitlist` pill), and legal routes (`/privacy`, `/terms`).
- Interactive 6-stage tablet/desktop hero dashboard walkthrough (`Profile → Discover → Company → Contacts → Outreach → Track`) with hover pause/resume, manual sidebar controls, and automatic `< 768px` mobile suspension + `prefers-reduced-motion` support.

### In Progress / Gaps to Address Next

- Implement `POST /api/v1/waitlist` in `apps/api` with server-side Zod validation, honeypot verification, rate limiting, CORS headers, and `/api` dev proxy in `apps/web/vite.config.ts`.
- Align remaining legacy references (e.g., Supabase/Cloudflare Pages wording in `PrivacyPage.tsx`, "copilot" in `TermsPage.tsx` and `apps/web/index.html`) with the Cloudflare Workers + Neon PostgreSQL stack and updated product positioning.

### Planned Future Development Direction

1. Connect **Neon PostgreSQL + Drizzle ORM** inside `apps/api`.
2. Ship persistent **Waitlist** registration and confirmation emails.
3. Build **Authentication & Candidate Profiles**.
4. Introduce **Company, Opportunity & Signal Pipelines** preserving strict `Confirmed Jobs` vs. `Strong Evidence` / `Early Signal` boundaries with full source/date evidence trails.
5. Add saved workspaces, user-edited **Outreach Drafts**, **My Career Tracker** APIs, and automated CI checks.

---

## License

Copyright © 2026 Earlynix. All rights reserved.
