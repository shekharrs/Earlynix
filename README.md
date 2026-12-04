# earlynix.

> **Discover opportunities before they become obvious.**  
> *Your next opportunity might not be on a job board yet.*

---

## 1. What is Earlynix?

**Earlynix** is a job-search copilot and opportunity discovery platform tailored for early-career software developers starting in the Indian technology ecosystem.

---

## 2. Repository Structure

This repository uses **npm Workspaces** as a monorepo foundation:

```text
Earlynix/
├── apps/
│   ├── api/                  # Cloudflare Workers + TypeScript API (@earlynix/api)
│   │   ├── src/              # Worker entry point, routes, config, types
│   │   ├── test/             # Vitest Worker unit & integration tests
│   │   ├── package.json      # API workspace manifest
│   │   ├── tsconfig.json
│   │   ├── vitest.config.mts
│   │   └── wrangler.jsonc    # Cloudflare Workers configuration
│   └── web/                  # React + Vite + TypeScript frontend (@earlynix/web)
│       ├── public/           # Static assets (favicon, logos, hero media, OG image)
│       ├── src/              # Application source code
│       ├── index.html        # Vite HTML entry point
│       ├── package.json      # Frontend workspace manifest
│       ├── .env.example      # Frontend environment variables template
│       ├── vite.config.ts
│       ├── tsconfig.json
│       ├── tsconfig.node.json
│       ├── tailwind.config.js
│       └── postcss.config.js
├── package.json              # Root workspace configuration & scripts
├── package-lock.json         # Single monorepo lockfile
└── README.md
```

---

## 3. Prerequisites

- **Node.js:** v18.0.0 or higher (v20+ recommended)
- **npm:** v9+ (with npm Workspaces support)

---

## 4. Installing Dependencies

Install all workspace dependencies from the repository root:

```bash
npm install
```

---

## 5. Environment Configuration

Frontend environment variables live inside the `apps/web` workspace. To configure local environment variables, copy the example file:

```bash
cp apps/web/.env.example apps/web/.env
```

Available `VITE_` variables in `apps/web/.env.example`:

- `VITE_SITE_URL` — Base URL for the frontend (default: `http://localhost:5173`)
- `VITE_CONTACT_EMAIL` — Public contact email address (default: `hello@earlynix.com`)

---

## 6. Available Commands (From Repository Root)

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server for `@earlynix/web` |
| `npm run build` | Type-check and build the production bundle in `apps/web/dist` |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) for `@earlynix/web` |
| `npm run preview` | Preview the production build locally |
| `npm run dev:api` | Start the local Cloudflare Worker dev server (`wrangler dev`) for `@earlynix/api` |
| `npm run build:api` | Validate and dry-run bundle the `@earlynix/api` Worker |
| `npm run typecheck:api` | Run TypeScript type checking (`tsc --noEmit`) for `@earlynix/api` |
| `npm run test:api` | Run `@earlynix/api` Worker tests with Vitest |
| `npm run deploy:api` | Deploy `@earlynix/api` to Cloudflare Workers (`wrangler deploy`) |

You can also target workspaces directly:

```bash
npm run dev --workspace=@earlynix/web
npm run build --workspace=@earlynix/web
npm run typecheck --workspace=@earlynix/web

npm run dev --workspace=@earlynix/api
npm run build --workspace=@earlynix/api
npm run deploy --workspace=@earlynix/api
```

---

## 7. Frontend Architecture (`apps/web/src`)

- `src/app/` — App shell, providers, and React Router setup (`/`, `/privacy`, `/terms`)
- `src/pages/` — Top-level route pages (`LandingPage`, `PrivacyPage`, `TermsPage`)
- `src/sections/landing/` — Active landing sections and interactive `hero-preview/` workspace demo
- `src/features/waitlist/` — Waitlist modal, form, Zod validation, and service abstraction (`POST /api/v1/waitlist`)
- `src/components/` — Shared layout (`Navbar`, `Footer`, `PageLayout`), common (`Logo`, `SEO`), and UI primitives

---

## License

Copyright © 2026 Earlynix. All rights reserved.
