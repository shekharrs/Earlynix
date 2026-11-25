# earlynix.

> **Discover opportunities before they become obvious.**  
> *Your next opportunity might not be on a job board yet.*

---

## 1. What is Earlynix?

**Earlynix** is a job-search copilot and opportunity discovery platform tailored for early-career software developers (0–3 years of experience) starting in the Indian technology ecosystem.

### The Problem
Traditional job platforms primarily feature publicly advertised vacancies that receive hundreds of applications within hours. Early-career developers compete in overcrowded applicant pools, rarely discover high-growth early-stage startups, struggle to reach relevant hiring contacts, and often resort to generic applications with low reply rates.

### The Solution
Earlynix helps developers:
1. **Discover emerging startups** with high-growth engineering teams.
2. **Explore verified job vacancies** alongside **evidence-backed hiring signals** (e.g. leadership appointments, expansion, repository activity).
3. **Connect with relevant professional contacts** (founders, engineering managers, team leads).
4. **Draft personalized outreach messages** with contextual company insights.
5. **Organize and track** the entire discovery and application journey in a single copilot.

> **Important Distinction:** A published vacancy is a confirmed public job listing. A hiring signal is verifiable evidence of organizational momentum that may precede or accompany hiring—never advertised as a guaranteed job.

---

## 2. What this repository currently contains

This repository houses the **production-ready marketing website and waitlist registration system** for Earlynix's first 50 founding members:

- **Public Marketing Website:** High-conversion, mobile-responsive SaaS landing page built with custom typography, clean visual hierarchy, and subtle interactions.
- **Founding Member Waitlist:** Complete registration flow collecting verified developer signups with real-time Zod validation, honeypot anti-spam defense, and instant feedback.
- **Serverless Cloudflare Pages Edge Function (`functions/api/waitlist.ts`):** Secure server-side endpoint that normalizes data, protects database credentials, and manages registration deduplication.
- **Supabase PostgreSQL Schema (`supabase/migrations/001_create_waitlist.sql`):** Migration script providing an indexed table, automatic timestamp triggers, format constraints, and Row Level Security (RLS).
- **Scalable Feature Architecture:** Built to easily accommodate future product modules (dashboard, companies, hiring signals, outreach, matching) without refactoring.

---

## 3. Technologies used

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend Framework** | React 18 / 19 | Declarative UI rendering |
| **Language** | TypeScript (Strict mode) | Type safety and autocompletion |
| **Bundler & Dev Server** | Vite | Instant HMR and optimized production bundling |
| **Styling** | Tailwind CSS | Utility-first design system with custom brand tokens |
| **Icons** | Lucide React | Clean, tree-shakeable SVG icons |
| **Routing** | React Router DOM | Client-side routing with smooth anchor scrolling |
| **Forms & Validation** | React Hook Form + Zod | Performant, accessible validation |
| **Edge Serverless** | Cloudflare Pages Functions | Serverless edge API handler with secret protection |
| **Database** | Supabase (PostgreSQL) | Secure cloud PostgreSQL with Row Level Security |
| **Hosting Target** | Cloudflare Pages | Global edge static and serverless hosting |

---

## 4. Prerequisites

Before running or deploying the project, ensure you have:

- **Node.js:** v18.0.0 or higher (v20+ recommended)
- **npm** (or **pnpm** / **yarn**)
- **Git**
- A free **Supabase** account ([supabase.com](https://supabase.com))
- A free **Cloudflare** account ([cloudflare.com](https://cloudflare.com)) for production deployment

---

## 5. Cloning the repository

```bash
git clone https://github.com/your-username/earlynix.git
cd earlynix
```

---

## 6. Installing dependencies

```bash
npm install
```

---

## 7. Configuring environment variables

Copy the example configuration file:

```bash
cp .env.example .env
```

### Environment Variables Reference

| Variable | Scope | Description | Example |
|---|---|---|---|
| `VITE_SITE_URL` | Frontend (Vite) | Base URL of the website | `http://localhost:5173` |
| `VITE_CONTACT_EMAIL` | Frontend (Vite) | Public contact address | `hello@earlynix.com` |
| `SUPABASE_URL` | Edge Secret (Cloudflare) | Supabase project REST URL | `https://xyzproject.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Edge Secret (Cloudflare) | Supabase service-role secret key (Never expose to client!) | `eyJhbGciOi...` |
| `VITE_SUPABASE_ANON_KEY` | Frontend (Optional) | Optional anon key for local fallbacks | `eyJhbGciOi...` |

> **Security Note:** `SUPABASE_SERVICE_ROLE_KEY` should **only** be added in Cloudflare Pages environment secrets or your private serverless `.env`. It is never bundled into client JavaScript.

---

## 8. Creating the Supabase project

1. Go to [database.new](https://database.new) and sign in to Supabase.
2. Click **New Project**, select an organization, name your project (e.g. `earlynix-production`), set a database password, and pick a region close to your primary audience (e.g. `ap-south-1` Mumbai).
3. Once provisioned, navigate to **Project Settings** -> **API**:
   - Copy the **Project URL** (`SUPABASE_URL`).
   - Copy the **service_role (secret)** key (`SUPABASE_SERVICE_ROLE_KEY`).

---

## 9. Running the SQL migration

1. Open your Supabase Dashboard and click on the **SQL Editor** tab in the sidebar.
2. Open the file [`supabase/migrations/001_create_waitlist.sql`](supabase/migrations/001_create_waitlist.sql).
3. Paste the contents into the SQL Editor and click **Run**.
4. The migration will:
   - Create the `public.waitlist` table.
   - Enforce unique email constraints and valid email regex.
   - Create indexes on `email`, `created_at`, and `status`.
   - Set up the automatic `handle_updated_at` trigger.
   - Enable Row Level Security (RLS) and grant full access exclusively to the serverless `service_role`.

---

## 10. Running the project locally

Start the local Vite development server:

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Running with Cloudflare Pages Functions locally (Wrangler)

To run the frontend together with the edge serverless function (`functions/api/waitlist.ts`):

```bash
# 1. Build the frontend assets
npm run build

# 2. Run with Wrangler Pages emulation
npx wrangler pages dev dist --binding SUPABASE_URL="https://your-project.supabase.co" --binding SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

---

## 11. Testing waitlist submissions

### A. Client Dev Mode (Instant UI Testing)
When running standalone `npm run dev`, the application includes an automatic simulated fallback in `src/features/waitlist/services/waitlist.service.ts`:
- Any valid email (e.g. `alex@example.com`) will test the **Success State**.
- Any email containing the word `duplicate` (e.g. `duplicate@example.com`) will test the **Duplicate Registration State**.
- Leaving the required field empty will test the **Validation Error State**.

### B. Full Database Integration Test
When running with Cloudflare Wrangler or in production:
1. Open the landing page and scroll to **Be one of the first 50** or click **Join Waitlist**.
2. Enter an email: `developer@test.com`, select experience `0–1 year`, and role `Frontend Developer`.
3. Click **Join the Founding Waitlist**.
4. Confirm the success message: *"You're on the Earlynix founding waitlist. We'll contact you when your early access is ready."*
5. Submit the identical email again to verify duplicate handling: *"You're already on the waitlist. We'll keep you updated."*
6. In Supabase Dashboard -> **Table Editor** -> **waitlist**, observe the inserted row with normalized lowercase email and timestamp.

---

## 12. Deploying to Cloudflare Pages

### Option 1: Git Integration (Recommended)
1. Push this repository to GitHub.
2. In Cloudflare Dashboard, go to **Workers & Pages** -> **Create Application** -> **Pages** -> **Connect to Git**.
3. Select the repository and configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**. Cloudflare automatically detects the `functions/` directory and mounts `/api/waitlist`.

### Option 2: Wrangler CLI
```bash
npm run build
npx wrangler pages deploy dist --project-name earlynix
```

---

## 13. Configuring production environment secrets

In Cloudflare Dashboard:
1. Navigate to your project in **Workers & Pages** -> **earlynix**.
2. Go to **Settings** -> **Environment variables** -> **Production**.
3. Add the following secrets:
   - `SUPABASE_URL`: e.g. `https://your-project-ref.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY`: e.g. `eyJhbGciOi...` (Click **Encrypt**)
4. Re-deploy your project or trigger a new commit to apply the secrets.

---

## 14. Adding future product modules

The project is structured according to a modular, feature-driven architecture. Future product capabilities can be added without modifying existing landing-page code:

```text
src/
├── features/
│   ├── waitlist/               # [Phase 1: Active]
│   ├── authentication/         # [Phase 2: Next] Supabase Auth, session guards
│   ├── onboarding/             # Developer preference onboarding
│   ├── candidate-profile/      # Skills, portfolio, experience
│   ├── companies/              # Startup directory & funding intelligence
│   ├── opportunities/          # Verified job listings
│   ├── hiring-signals/         # Signal detection engine
│   ├── matching/               # Algorithmic alignment scoring
│   ├── contacts/               # Engineering lead & founder discovery
│   ├── outreach/               # Contextual outreach generator
│   └── application-tracker/    # Pipeline kanban & status updates
│
├── pages/
│   ├── LandingPage.tsx         # Marketing landing page
│   ├── PrivacyPage.tsx         # Legal
│   ├── TermsPage.tsx           # Legal
│   └── dashboard/              # Authenticated product pages (Phase 2)
```

To add a new feature:
1. Create a new directory in `src/features/<feature-name>/` with its own `components/`, `services/`, and `types/`.
2. Register any authenticated routes in `src/app/router.tsx`.
3. Reuse core design primitives from `src/components/ui/` (`Button`, `Card`, `Input`, `Select`, `Badge`, `Container`).

---

## License

Copyright © 2026 Earlynix. All rights reserved.
