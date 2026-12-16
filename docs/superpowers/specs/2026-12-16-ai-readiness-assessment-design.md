# AI Readiness Assessment — Design Specification

**Date:** 2026-12-16  
**Repositories:** `geekatyourspot` (Next.js 16 frontend) and `GeekBackend` (.NET 10 API + Repository)  
**Status:** Approved (2026-12-16)

---

## 1. Intent & Why

Geek @ Your Spot LLC publishes educational AI videos ("How to Use AI", AI SaaS software) across YouTube, Instagram, Facebook, LinkedIn, and Google Business Profile, offering a **free AI Readiness ("How AI can help") assessment** as the primary lead magnet.

Visitors coming from videos want immediate clarity on where to start with AI without feeling overwhelmed or hitting an email wall. At the same time, Geek @ Your Spot runs a **hybrid 3-stream business model** (Affiliate/Partner tools, Proprietary SaaS such as Geek-Receptionist, and AI Consultancy). Routing every visitor to the same offer wastes traffic—a $50/month DIY viewer needs curated affiliate tools, a turnkey buyer needs proprietary SaaS, and an established business with complex workflows needs a 1-on-1 consulting audit.

This feature delivers an instant, personalized AI action plan on `/assessment/results/[id]` tailored to both **their readiness/bottleneck/budget** (monetization track) and **where they came from** (channel framing), while capturing optional emails for a 3-part follow-up sequence and tracking attribution + CTA clicks end-to-end.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Frictionless, instant value:** Show the full personalized AI Opportunity Report immediately on completion—never gate results behind a mandatory email wall.
- **Dedicated channel entry pages + UTM capture:** Support clean, sayable channel URLs (`/assessment/youtube`, `/assessment/instagram`, `/assessment/facebook`, `/assessment/linkedin`, `/assessment/gbp`) plus `/assessment` for direct/UTM traffic, preserving `utm_source`, `utm_campaign` (video/campaign ID), and `DeviceType` (`mobile` vs `desktop`).
- **3-track monetization routing:** Deterministically route each submission into `AffiliateTools`, `ProprietarySaaS`, or `ConsultingAudit` based on score, bottleneck department, and budget/implementation preference.
- **Channel-adapted results framing:** Keep the core AI Opportunity Report consistent while adapting layout density and CTA framing by `SourceChannel` (e.g., ultra-scannable mobile layout for Instagram/Facebook, dollar ROI emphasis for LinkedIn, video-topic tie-in for YouTube, Delray Beach/local credibility for Google Business).
- **Attribution & conversion tracking:** Persist every submission, track CTA clicks (`POST /api/assessment/{id}/track-click`), and attach optional emails (`PATCH /api/assessment/{id}/email`).
- **3-part follow-up email sequence:** When a visitor saves their roadmap via email, deliver Email 1 immediately (full report + primary track link), Email 2 on Day 3 (local case study), and Email 3 on Day 7 (soft consultancy safety-net pitch).

### Non-Goals
- User authentication or GeekOAuth login (this is a public top-of-funnel experience; results are accessed by unguessable submission ID).
- Admin CMS UI for editing `RecommendationOffer` rows (seed data via SQL migration + repository CRUD endpoints are sufficient for v1; offers can be updated in Postgres or via API later).
- PDF file generation on the server for v1 (Email 1 delivers a clean, printable HTML/text roadmap and checklist directly in the email body; a downloadable/printable view can be triggered via browser print on the results page).
- Modifying or disrupting the existing `(site)` marketing pages on `geekatyourspot.com`.

### Anti-Goals
- **No mandatory email gate:** Blocking results behind an email form destroys trust for video traffic.
- **No filler prompts to hit an arbitrary count:** Every prompt a listener implements must produce a real, immediate result—quality and real outcomes over hitting a quota (never pad with generic fluff just to reach 10).
- **No per-request bot traffic on Vercel:** Do not create dynamic/ISR routes that crawlers can hit and run up Vercel Fast Origin Transfer (violates `scripts/check-static.ts`).
- **No direct DB access from `geekatyourspot` or `GeekAPI`:** Violates `GeekBackend` hard rule #1 (`GeekAPI` → `GeekRepository` over HTTP with ES256 JWT only).
- **No PII in logs:** Follow `GeekAPI`'s existing `ResendEmailSender` convention—never log visitor emails, bodies, or API keys.

---

## 3. Approaches Considered

| Approach | Summary | Trade-offs |
|---|---|---|
| **1. Standalone Next.js + .NET 10 (`assess.geekatyourspot.com`)** | Separate frontend & backend repos deployed on a subdomain. | Extra hosting/DNS setup; duplicates existing booking, Resend, and `GeekAPI` integration already built in `geekatyourspot` + `GeekBackend`. |
| **2. All-in-One Next.js App** | Single Next.js repo with its own DB, no .NET backend. | Simplest single-deploy, but breaks standardization on `GeekBackend` (.NET 10) and duplicates platform data/email infrastructure. |
| **3. Build directly inside `geekatyourspot` + `GeekBackend` (Selected)** | Distraction-free `(assessment)` route group in `geekatyourspot` + new `geek_assessment` product boundary in `GeekBackend`. | Zero new hosting, keeps SEO/domain authority on `geekatyourspot.com`, reuses existing `GeekAPI` caller key, `ResendEmailSender`, and `src/components/shared/scheduler` Google Calendar booking. |

**Decision:** **Approach 3**—both repos already exist with the exact Next.js 16 + .NET 10 stack and shared infrastructure.

---

## 4. Technical Constraints (from Existing Repos)

### `GeekBackend` (.NET 10)
- **Strict product boundary (`Architecture.md`):**
  - Contracts in `GeekApplication/Models/Assessment/` and `GeekApplication/Interfaces/Assessment/`.
  - Persistence in `GeekRepository`: dedicated Postgres schema `geek_assessment` via numbered SQL migration (`Migrations/Sql/0198_geek_assessment.sql`), dedicated `AssessmentDbContext` and repository, internal endpoints under `repo/assessment/*` protected by `InternalService` policy (ES256 JWT).
  - Gateway in `GeekAPI`: `HttpClient` calling `GeekRepository` (never a project reference to `GeekRepository`), public/caller-authenticated routes under `/api/assessment/*` protected by existing `X-API-Key` (`geekatyourspot` caller).
- **No silent fallbacks:** Failing DB writes or email sends return explicit `Result<T>` errors.
- **Email delivery:** Reuse `GeekAPI`'s existing `ResendEmailSender` / `IEmailSender` (extend `EmailMessage` cleanly if needed for `ScheduledAt` support, or use a `geek_assessment.email_jobs` table—see Section 7).

### `geekatyourspot` (Next.js 16 + React 19 + Tailwind v4 + shadcn/ui)
- **Build checks (`npm run build`):** Runs `check:nav`, `check:dates`, `next build`, `check:static`, and `check:faq`.
  - **`check:static`:** `/assessment` and `/assessment/[channel]` MUST be statically generated once (`initialRevalidateSeconds: false`, `generateStaticParams` with `dynamicParams = false`). UTM query params are read client-side via `useSearchParams()` inside `<Suspense>`.
  - `/assessment/results/[id]` and the thin server-side proxy routes (`/api/assessment`, `/api/assessment/[id]`, `/api/assessment/[id]/track-click`, `/api/assessment/[id]/email`) MUST be explicitly added to `RUNS_PER_REQUEST` in `scripts/check-static.ts` with clear reasons, and `/assessment/results/` MUST be disallowed in `src/app/robots.ts` and carry `robots: { index: false, follow: false }` so bots never trigger per-request origin transfer.
  - **`check:nav`:** Scans `src/app/(site)` only, so placing assessment pages in `src/app/(assessment)` keeps them clean of navbar coupling and gives a distraction-free funnel layout without the main site nav.
  - **`check:dates`:** Run `npm run dates` when `/assessment` is added to `static-routes.ts` / sitemap.
  - **Indexing & canonicals *(our call)*:** `/assessment` is indexed and included in `static-routes.ts` / sitemap with canonical `/assessment`. The 5 `/assessment/[channel]` pages carry `robots: { index: false, follow: true }` and `alternates.canonical: "/assessment"` to avoid duplicate-content indexing across near-identical entry pages. `/assessment/results/[id]` carries `robots: { index: false, follow: false }` and `/assessment/results/` is disallowed in `src/app/robots.ts`.
- **Server-side API key:** `geekatyourspot` proxies assessment calls through its own Next.js Route Handlers using its server-side `GEEK_API_KEY`—never expose `X-API-Key` to the browser.

---

## 5. User Experience & Assessment Design

### 5.1 Entry Routes & Channel Attribution
- **`/assessment`** — Default entry page (`SourceChannel = "direct"`, overridden if `?utm_source=` matches a known channel: `youtube`, `instagram`, `facebook`, `linkedin`, `gbp`).
- **`/assessment/[channel]`** — Statically generated for `["youtube", "instagram", "facebook", "linkedin", "gbp"]` (`dynamicParams = false`). All five render the same shared assessment shell driven by a single typed `CHANNEL_CONFIG` map:
  - `youtube`: Video-native hero ("Ready to put what you just watched into action?"), reads `?utm_campaign=` or `?v=` as `CampaignOrVideoId`.
  - `instagram` / `facebook`: Ultra-compact, mobile-first hero, minimal copy, big tap targets.
  - `linkedin`: B2B ROI-focused hero ("Calculate how many hours and dollars AI can recover for your team").
  - `gbp`: Local Delray Beach / South Florida credibility badge ("Trusted by South Florida SMBs").
- **Captured context on submit:**
  - `SourceChannel`: `youtube | instagram | facebook | linkedin | gbp | direct`
  - `CampaignOrVideoId`: nullable string (from `utm_campaign` or `v` query param)
  - `DeviceType`: `mobile | desktop` (detected from viewport/UA on client at submit)

### 5.2 Assessment Questions (7 Steps, ~90 Seconds) *(Builder/Designer Proposal — adjustable)*
Each step is a single-focus card with large clickable options (mobile-friendly, keyboard navigable) and a progress bar:

1. **Primary Bottleneck (`Department`)** — *Where does your business lose the most time or money right now?*
   - `CustomerService` (Front Desk, missed calls, inquiries, lead follow-up)
   - `Marketing` (Content creation, email campaigns, ad optimization)
   - `Accounting` (Invoicing, cash flow forecasting, spreadsheets, admin)
   - `Operations` (Manual workflows, data entry, disconnected tools)
2. **Current AI Usage (`AiMaturity`, 0–30 pts)** — *How are you using AI today?*
   - Not using AI yet / manual workflows (5 pts)
   - Occasional ChatGPT/Claude for ad-hoc tasks (15 pts)
   - Using a few AI tools regularly, but nothing connected (22 pts)
   - Running automated AI workflows across parts of the business (30 pts)
3. **Weekly Manual Hours (`WeeklyHoursLost`, 0–25 pts)** — *Roughly how many hours per week does your team spend on repetitive tasks in that area?*
   - Under 5 hrs/wk (midpoint: 3 hrs → 10 pts)
   - 5–15 hrs/wk (midpoint: 10 hrs → 18 pts)
   - 15–30 hrs/wk (midpoint: 22 hrs → 22 pts)
   - 30+ hrs/wk (midpoint: 35 hrs → 25 pts)
4. **Team Size (`TeamSize`, 0–15 pts)** — *How big is your team?*
   - Solo / 1 person (5 pts)
   - 2–5 people (10 pts)
   - 6–20 people (13 pts)
   - 21+ people (15 pts)
5. **Tool Stack Readiness (`ToolStack`, 0–15 pts)** — *How organized are your current tools & data (CRM, calendar, spreadsheets)?*
   - Mostly manual / scattered spreadsheets & email (5 pts)
   - We use standard SaaS tools, mostly disconnected (10 pts)
   - Connected CRM/tools with clean data ready to automate (15 pts)
6. **Implementation Style & Budget (`ImplementationPreference`, 0–15 pts)** — *How do you prefer to solve this?*
   - `DiyLowBudget`: Show me affordable AI tools I can set up myself ($0–$100/mo) (5 pts)
   - `TurnkeySaaS`: Give me a ready-made software tool that works out of the box ($100–$500/mo) (10 pts)
   - `DoneForYou`: I want an expert to design and implement a custom solution for us ($1,500+ project) (15 pts)
7. **Business Context (Optional, skippable)** — *Business name* (used to personalize the results page and pre-fill SaaS onboarding links) + *optional primary goal note*. No email required here.

### 5.3 Scoring, Savings & 3-Track Routing Logic (Server-Side in `GeekAPI`)
- **AI Readiness Score (0–100):** Sum of points from Questions 2–6.
- **Readiness Tier:**
  - `0–44` → `Beginner` ("AI Curious")
  - `45–74` → `Intermediate` ("AI Explorer")
  - `75–100` → `Advanced` ("AI Scaler")
- **Estimated Monthly Savings (USD):**
  - Conservative, transparent formula: `Math.Round(weeklyHoursMidpoint * 0.60 * 4.33 * hourlyRate)` where default blended SMB `hourlyRate = $45/hr` (assuming 60% of repetitive hours are recoverable via AI automation). Displayed with a brief one-line assumption note so it feels credible, especially on LinkedIn.
- **Monetization Track (`MonetizationTrack` enum) *(our call — deterministic with budget respect & fallback)*:**
  1. If `ImplementationPreference == DiyLowBudget` → **always** `AffiliateTools` (respect explicit $0–$100/mo budget; never pitch high-ticket consulting on-screen to someone who asked for DIY tools).
  2. Else if `ImplementationPreference == DoneForYou` OR (`ReadinessTier == Advanced` AND `TeamSize >= 6`) → `ConsultingAudit`.
  3. Else if `ImplementationPreference == TurnkeySaaS` (or `ReadinessTier == Intermediate`) AND an active `ProprietarySaaS` offer exists for their `Department` (at launch: `CustomerService` → Geek-Receptionist, configurable URL placeholder with `?business=...&bottleneck=...`) → `ProprietarySaaS`.
  4. Otherwise (e.g., `TurnkeySaaS` in `Marketing`, `Accounting`, or `Operations` where no proprietary SaaS is active yet) → fall back to `AffiliateTools` (and let Day 7's email offer the soft bridge to consulting).

### 5.4 Results Screen (`/assessment/results/[id]`)
Renders immediately after `POST /api/assessment` redirects to `/assessment/results/{id}`:
1. **Header & Score Summary:** Personalized with business name (if given), **AI Readiness Score + Tier badge** (AI Curious / AI Explorer / AI Scaler), and **Estimated Monthly Savings** (e.g., `$1,170/mo in recovered time`).
2. **2–3 Copy-Paste Quick Win Prompt Cards *(on-screen, kept compact)*:** Pulled from `geek_assessment.prompt_templates` matching their `Department` + `ReadinessTier` (separate from `RecommendationOffer` so `AffiliateTools` never shows duplicates and `ConsultingAudit` never leaks competing affiliate links). Instead of vague advice, each card shows:
   - A 1-line outcome title (what it produces in 5–10 minutes)
   - An action-oriented, interview-style / small-first-task prompt in a clean code/quote block (e.g., *"Be my Chief of Staff and interview me one question at a time..."*)
   - A 1-click **Copy Prompt** button + short hint (*"Paste into ChatGPT, Claude, or Gemini"*)
   - Keeping it to **2–3 cards** keeps `/assessment/results/[id]` fast and scannable on mobile without overwhelming the visitor.
3. **Primary Monetization CTA Block** (styled & framed by both `RecommendedTrack` and `SourceChannel`, pulled from `RecommendationOffer` filtered by `track` + `department` + `readiness_tier`):
   - `AffiliateTools`: 2–3 recommended partner tool cards with tracked `"Try [Tool] Free"` buttons (`POST /api/assessment/{id}/track-click` before opening external link) + downloadable/emailed setup checklist.
   - `ProprietarySaaS`: Highlight card showing how Geek @ Your Spot's SaaS (at launch: Geek-Receptionist for `CustomerService`) solves their exact bottleneck, with a tracked CTA button linking to the configurable onboarding/pricing URL pre-filled via query params (`?business=...&bottleneck=...`).
   - `ConsultingAudit`: Custom 4-phase implementation roadmap (**Objectives → Data → Tech → Deployment**), projected ROI summary, and the embedded existing `src/components/shared/scheduler` (`SchedulerWidget`) reused with its existing booking duration + an optional `onBookingConfirmed` callback prop to fire `track-click` *(our call — keeps shared `(site)` Google Calendar booking server actions untouched)*.
   - **Channel framing overlay:**
     - `youtube`: References their video topic (`CampaignOrVideoId` when present) and highlights the walkthrough/template angle.
     - `instagram` / `facebook`: Ultra-scannable mobile card density (big numbers first, concise bullets, prominent 1-tap "Email me my checklist" button).
     - `linkedin`: Leads with monthly/annual dollar ROI and executive framing.
     - `gbp`: Shows Delray Beach / South Florida local credibility strip directly below the score.
4. **Optional "Save Your Roadmap" Capture:** Inline, non-blocking email input (`PATCH /api/assessment/{id}/email`) to email their personalized report + starter checklist and enroll them in the 3-part follow-up sequence.

---

## 6. Backend Domain Model & API Contracts (`GeekBackend`)

### 6.1 Postgres Schema (`geek_assessment` — `0198_geek_assessment.sql`)
- **`geek_assessment.submissions`** (`AssessmentSubmission`):
  - `id` (`uuid`, PK — used in `/assessment/results/[id]`)
  - `created_at` (`timestamptz`)
  - `source_channel` (`text`, not null: `youtube`, `instagram`, `facebook`, `linkedin`, `gbp`, `direct`)
  - `campaign_or_video_id` (`text`, nullable)
  - `device_type` (`text`, not null: `mobile`, `desktop`)
  - `business_name` (`text`, nullable)
  - `department` (`text`, not null: `CustomerService`, `Marketing`, `Accounting`, `Operations`)
  - `answers_json` (`jsonb`, not null — full raw answer payload for future analytics)
  - `readiness_score` (`int`, not null)
  - `readiness_tier` (`text`, not null: `Beginner`, `Intermediate`, `Advanced`)
  - `estimated_monthly_savings` (`int`, not null)
  - `recommended_track` (`text`, not null: `AffiliateTools`, `ProprietarySaaS`, `ConsultingAudit`)
  - `email` (`text`, nullable)
  - `email_captured_at` (`timestamptz`, nullable)
  - `unsubscribe_token` (`uuid`, not null, default `gen_random_uuid()`)
  - `unsubscribed_at` (`timestamptz`, nullable)
  - `clicked_cta` (`boolean`, not null, default `false`)
  - `clicked_offer_slug` (`text`, nullable)
  - `clicked_at` (`timestamptz`, nullable)
- **`geek_assessment.recommendation_offers`** (`RecommendationOffer`):
  - `id` (`uuid`, PK)
  - `slug` (`text`, unique, not null)
  - `track` (`text`, not null: `AffiliateTools`, `ProprietarySaaS`, `ConsultingAudit`)
  - `department` (`text`, not null)
  - `readiness_tier` (`text`, not null)
  - `title` (`text`, not null)
  - `summary` (`text`, not null)
  - `cta_label` (`text`, not null)
  - `target_url` (`text`, not null)
  - `sort_order` (`int`, not null, default `0`)
  - `is_active` (`boolean`, not null, default `true`)
  - Seeded in `0198_geek_assessment.sql` with realistic Geek @ Your Spot defaults across all 4 departments × 3 tiers (using Geek-Receptionist for Front Desk SaaS, Consulting Audit for high-touch, and clearly marked placeholder affiliate URLs easy to update).
- **`geek_assessment.prompt_templates`** (`PromptTemplate`):
  - `id` (`uuid`, PK)
  - `slug` (`text`, unique, not null)
  - `department` (`text`, not null: `CustomerService`, `Marketing`, `Accounting`, `Operations`)
  - `readiness_tier` (`text`, not null: `Beginner`, `Intermediate`, `Advanced`)
  - `title` (`text`, not null — short 5-minute outcome label)
  - `prompt_text` (`text`, not null — ready-to-paste, results-driven prompt)
  - `recommended_tool_hint` (`text`, not null — e.g., `"ChatGPT, Claude, or Gemini"`)
  - `is_on_screen` (`boolean`, not null — `true` for the top 2–3 shown on `/assessment/results/[id]`, `false` for bonus prompts included in Email 1's Starter Prompt Pack)
  - `sort_order` (`int`, not null, default `0`)
  - `is_active` (`boolean`, not null, default `true`)
  - Seeded in `0198_geek_assessment.sql` with concrete, interview-style, small-first-task prompts for every `Department × ReadinessTier` combination (2–3 on-screen + bonus email prompts), easily updatable to match new videos.
- **`geek_assessment.email_deliveries`** (audit/idempotency log for the 3-step sequence):
  - `id` (`uuid`, PK), `submission_id` (`uuid`, FK), `step` (`int`: 1, 2, 3), `scheduled_for` (`timestamptz`), `provider_message_id` (`text`, nullable), `status` (`text`: `sent`, `scheduled`, `failed`), `created_at` (`timestamptz`). Unique constraint on `(submission_id, step)` prevents duplicate sends on retries.

### 6.2 API Endpoints
- **`GeekAPI` (`/api/assessment/*`, protected by `X-API-Key`):**
  - `POST /api/assessment` — Validates answers, computes score/tier/savings/track, persists via `GeekRepository`, returns submission + matched `PromptTemplate` cards + matched `RecommendationOffer` items.
  - `GET /api/assessment/{id}` — Fetches submission + matched on-screen `PromptTemplate` cards + matched offers for `/assessment/results/[id]`.
  - `POST /api/assessment/{id}/track-click` — Records `ClickedCta = true` and `ClickedOfferSlug`.
  - `PATCH /api/assessment/{id}/email` — Attaches email to submission and dispatches the 3-part email sequence (idempotent per step).
  - `POST /api/assessment/unsubscribe` (proxied from `/assessment/unsubscribe?token=...`) — Marks `unsubscribed_at` and cancels any pending Day 3 / Day 7 scheduled emails via Resend's cancel API (`POST https://api.resend.com/emails/{id}/cancel`).
- **`GeekRepository` (`repo/assessment/*`, protected by `InternalService` ES256 JWT):**
  - Matching internal CRUD/query routes called exclusively by `GeekAPI`'s `HttpAssessmentStore`.
- **`geekatyourspot` Next.js Route Handlers (`/api/assessment/*`):**
  - Thin server-side proxies forwarding to `GeekAPI` with `X-API-Key`, validating request shape and never exposing backend secrets to the browser.

---

## 7. Follow-Up Email Sequence (My Call)

Resend's HTTP API (`POST https://api.resend.com/emails`) natively supports a `scheduled_at` ISO-8601 timestamp up to 30 days in advance. Extending `GeekAPI`'s existing `EmailMessage` / `ResendEmailSender` with an optional `DateTimeOffset? ScheduledAt` property and a `CancelAsync(string messageId)` method lets `PATCH /api/assessment/{id}/email` cleanly schedule all three emails in one flow without adding a polling background worker (which also honors `Architecture.md` hard rule #4: no continuous `SELECT pending` tickers). All emails send using `GeekAPI`'s default `EmailOptions` sender (`From`/`Reply-To`), and Emails 2 & 3 include a one-click unsubscribe link for CAN-SPAM compliance:

1. **Email 1 (Immediate):** Full AI Opportunity Report (score, tier, monthly savings, their 2–3 on-screen prompts + bonus copy-paste prompts for their department as a complete Starter Prompt Pack) + primary track CTA link.
2. **Email 2 (Day 3 — `scheduled_at: +3 days`):** Short South Florida / SMB case study matching their bottleneck department.
3. **Email 3 (Day 7 — `scheduled_at: +7 days`):** Soft safety-net pitch (*"Want us to set this up for you instead?"*) inviting `AffiliateTools` and `ProprietarySaaS` leads to book an audit, written booking-agnostic (*"Already booked a call with us? Feel free to ignore this..."*) so we don't couple the shared `(site)` booking flow to email cancellation.

All three Resend message IDs and statuses (`sent`, `scheduled`, `cancelled`, `failed`) are recorded in `geek_assessment.email_deliveries` for visibility and idempotency.

---

## 8. Left to the Builder

- Visual polish, typography, spacing, and transitions matching `geekatyourspot`'s existing Tailwind v4 / shadcn/ui design system.
- Exact microcopy for the 7 questions, channel hero variants, and the 3 email templates (keeping tone practical, non-hype, SMB-friendly).
- Exact unit tests (`GeekBackend.Tests`) for scoring, savings calculation, track routing, and email idempotency, plus integration tests (`GeekBackend.IntegrationTests`) gated by `TEST_DATABASE_URL`.
- Exact click-tracking beacon behavior (e.g., `navigator.sendBeacon` or non-blocking `fetch(..., { keepalive: true })`) so outbound affiliate/SaaS links open instantaneously without delay.
