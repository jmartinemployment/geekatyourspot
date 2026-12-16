# AI Readiness Assessment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the end-to-end free AI Readiness Assessment across `GeekBackend` (.NET 10) and `geekatyourspot` (Next.js 16) with dedicated channel landing pages, instant personalized Copy-Paste Prompt Cards, 3-track monetization routing, click/email attribution, and a 3-part Resend follow-up sequence.

**Architecture:** `GeekBackend` hosts the new `geek_assessment` product boundary (`GeekApplication` contracts + deterministic scorer, `GeekRepository` Postgres schema `0198_geek_assessment.sql` + EF repository under `repo/assessment/*`, and `GeekAPI` HTTP client + `/api/assessment/*` + Resend scheduled email sequence). `geekatyourspot` adds a distraction-free `src/app/(assessment)` route group with statically generated `/assessment` and `/assessment/[channel]` entry pages, server-side proxy Route Handlers calling `GeekAPI` with `GEEK_BACKEND_API_KEY`, and `/assessment/results/[id]` rendering the personalized report, Copy-Paste Prompt Cards, 3-track CTA, and optional email capture.

**Tech Stack:** .NET 10, ASP.NET Core, EF Core + Npgsql (Supabase Postgres), xUnit, Resend HTTP API; Next.js 16, React 19, TypeScript (strict), Tailwind v4, shadcn/ui.

**Spec:** [2026-12-16-ai-readiness-assessment-design.md](file:///Users/jeffmartin/development/geekatyourspot/docs/superpowers/specs/2026-12-16-ai-readiness-assessment-design.md)

## Global Constraints

- `GeekAPI` must NEVER reference `GeekRepository` directly; all persistence goes over HTTP (`HttpAssessmentStore` → `repo/assessment/*` with ES256 machine JWT).
- Never log visitor emails, email bodies, or API keys (`ResendEmailSender` policy: log purpose, HTTP status, and provider message ID only).
- No continuous `SELECT pending` polling tickers; Day 3 & Day 7 emails use Resend's native `scheduled_at` parameter and cancel via `POST /emails/{id}/cancel`.
- No mandatory email gate; results render immediately on `/assessment/results/[id]`.
- Quality over arbitrary counts: every prompt in `geek_assessment.prompt_templates` must produce a real, immediate result when pasted—never pad with filler prompts just to hit a number.
- `geekatyourspot` `npm run build` (`check:nav && check:dates && next build && check:static && check:faq`) must pass cleanly: `/assessment` and `/assessment/[channel]` must be statically built once (`initialRevalidateSeconds: false`, `dynamicParams = false`), and dynamic routes (`/assessment/results/[id]`, `/assessment/unsubscribe`, `/api/assessment/*`) must be allowlisted in `scripts/check-static.ts`.
- Never expose `GEEK_BACKEND_API_KEY` to browser code; all browser calls hit `geekatyourspot` `/api/assessment/*` Route Handlers.

## Review Focus

1. **Duplicate email submission / double-click on "Save Your Roadmap"** — submitting the same email twice on `/assessment/results/[id]` must be idempotent and never send duplicate Day 0 / Day 3 / Day 7 emails (pinned in Task 3).
2. **Invalid or unknown `utm_source` / channel / `submissionId` values** — malformed UUIDs on `/assessment/results/[id]` or unknown query params must return clean 400/404 responses (never 500) and default unknown `utm_source` to `direct` (pinned in Tasks 1, 4, and 5).
3. **`DiyLowBudget` visitor with high readiness score and large team** — must ALWAYS route to `AffiliateTools`, never overridden to `ConsultingAudit` or `ProprietarySaaS` (pinned in Task 1).
4. **`TurnkeySaaS` visitor in a department with no active proprietary SaaS** (`Marketing`, `Accounting`, `Operations`) — must cleanly fall back to `AffiliateTools` so the primary CTA block is never empty (pinned in Task 1 and Task 4).
5. **Unsubscribe after Email 1 already sent** — clicking unsubscribe must mark `unsubscribed_at`, cancel pending Day 3 & Day 7 Resend scheduled emails cleanly, and handle already-sent / already-cancelled IDs without failing the user-facing unsubscribe confirmation (pinned in Task 3).

---

## Sprint Breakdown

| Sprint | Scope | Tasks | Shippable Milestone |
|---|---|---|---|
| **Sprint 1: Backend Engine (`GeekBackend`)** | Domain scorer, `geek_assessment` Postgres schema + prompt/offer seed data, Resend 3-part scheduled email + unsubscribe service, and `/api/assessment/*` API endpoints. | Tasks 1–4 | `GeekBackend` builds and passes `dotnet test GEEKBACKEND.slnx`; ready to deploy to Railway. |
| **Sprint 2: Assessment Funnel & Results (`geekatyourspot`)** | Server-side `GeekAPI` proxy routes, distraction-free channel landing pages (`/assessment`, `/assessment/[channel]`), 7-step wizard, `/assessment/results/[id]` with Copy-Paste Prompt Cards, 3-track CTAs + scheduler, and `/assessment/unsubscribe`. | Tasks 5–7 | Complete visitor experience works end-to-end from channel link → wizard → instant results → email capture. |
| **Sprint 3: Launch Hardening, SEO & Verification** | Vercel `check:static` allowlist, `robots.ts` disallow rules, sitemap/page dates (`npm run dates`), and full cross-repo build & test verification. | Task 8 | `npm run build` and `dotnet test` pass all gates; ready to ship to `geekatyourspot.com` and link in videos. |

---

## File Structure

### `GeekBackend` (`/Users/jeffmartin/development/GeekBackend`)
- **Contracts & Domain (`GeekApplication`):**
  - `GeekApplication/Models/Assessment/AssessmentModels.cs` — Enums (`AssessmentDepartment`, `ReadinessTier`, `MonetizationTrack`, `ImplementationPreference`, `SourceChannel`) and immutable request/response/entity records.
  - `GeekApplication/Models/Assessment/AssessmentScorer.cs` — Pure deterministic scoring (0–100), tier mapping, monthly savings formula, and 3-track routing with budget respect + SaaS fallback.
  - `GeekApplication/Interfaces/Assessment/IAssessmentStore.cs` — Repository/HTTP store contract.
  - `GeekApplication/Models/Voice/VoiceEmailRecords.cs` — Add `DateTimeOffset? ScheduledAt { get; init; }` to `EmailMessage`.
  - `GeekApplication/Interfaces/Voice/IEmailSender.cs` — Add `CancelAsync(string messageId, CancellationToken ct = default)`.
- **Persistence (`GeekRepository`):**
  - `GeekRepository/Migrations/Sql/0198_geek_assessment.sql` — `geek_assessment` schema (`submissions`, `recommendation_offers`, `prompt_templates`, `email_deliveries`) + seed offers and high-impact copy-paste prompts.
  - `GeekRepository/Data/AssessmentDbContext.cs` — EF Core DbContext mapping `geek_assessment.*`.
  - `GeekRepository/Repositories/Assessment/AssessmentRepository.cs` — Implements `IAssessmentStore`.
  - `GeekRepository/Controllers/Assessment/AssessmentRepoController.cs` — Internal `repo/assessment/*` endpoints (`[Authorize(Policy = "InternalService")]`).
- **Gateway & Email (`GeekAPI`):**
  - `GeekAPI/Services/Voice/Email/ResendEmailSender.cs` — Support `scheduled_at` in `SendAsync` and implement `CancelAsync`.
  - `GeekAPI/Services/Assessment/AssessmentEmailSequenceService.cs` — Builds Day 0 / Day 3 / Day 7 emails, enforces idempotency per step, handles unsubscribe cancellation.
  - `GeekAPI/HttpClients/HttpAssessmentStore.cs` — Implements `IAssessmentStore` over `GeekRepository` `HttpClient`.
  - `GeekAPI/Controllers/Assessment/AssessmentController.cs` — `/api/assessment/*` routes.
- **Tests (`GeekBackend.Tests`):**
  - `GeekBackend.Tests/Assessment/AssessmentScorerTests.cs`
  - `GeekBackend.Tests/Assessment/AssessmentEmailSequenceServiceTests.cs`
  - `GeekBackend.Tests/Assessment/AssessmentControllerTests.cs`

### `geekatyourspot` (`/Users/jeffmartin/development/geekatyourspot`)
- **Domain & Proxy (`src/lib/assessment/`):**
  - `src/lib/assessment/types.ts` — Shared TS types matching `GeekAPI` JSON contracts.
  - `src/lib/assessment/channels.ts` — Typed `CHANNEL_CONFIG` map for `youtube`, `instagram`, `facebook`, `linkedin`, `gbp`, `direct`.
  - `src/lib/assessment/questions.ts` — The 7 assessment questions, options, and validation.
  - `src/lib/assessment/geek-api-client.ts` — `server-only` fetch wrapper calling `GEEK_API_URL` with `GEEK_BACKEND_API_KEY`.
- **Proxy Route Handlers (`src/app/api/assessment/`):**
  - `src/app/api/assessment/route.ts` (`POST`)
  - `src/app/api/assessment/[id]/route.ts` (`GET`)
  - `src/app/api/assessment/[id]/track-click/route.ts` (`POST`)
  - `src/app/api/assessment/[id]/email/route.ts` (`PATCH`)
  - `src/app/api/assessment/unsubscribe/route.ts` (`POST`)
- **Funnel Pages & Components (`src/app/(assessment)/`, `src/components/assessment/`):**
  - `src/app/(assessment)/layout.tsx` — Distraction-free funnel layout (brand header only, no main-site nav).
  - `src/app/(assessment)/assessment/page.tsx` — Static entry page (indexed, canonical `/assessment`).
  - `src/app/(assessment)/assessment/[channel]/page.tsx` — Statically generated channel entry pages (`noindex`, canonical `/assessment`).
  - `src/app/(assessment)/assessment/results/[id]/page.tsx` — Dynamic results page (`noindex, nofollow`).
  - `src/app/(assessment)/assessment/unsubscribe/page.tsx` — One-click email sequence unsubscribe confirmation.
  - `src/components/assessment/assessment-wizard.tsx` — 7-step interactive wizard + client-side UTM/device capture.
  - `src/components/assessment/results-view.tsx` — Score/savings header, 2–3 Copy-Paste Prompt Cards, channel-adapted Primary CTA block, optional email capture.
  - `src/components/assessment/prompt-card.tsx` — Copy-Paste Prompt Card with 1-click Copy button.
  - `src/components/shared/scheduler/scheduler-widget.tsx` — Add optional `onBookingConfirmed?: () => void` prop.
- **Build Gates & SEO:**
  - `scripts/check-static.ts`, `src/app/robots.ts`, `src/lib/seo/static-routes.ts`, `src/data/seo/page-dates.json`.

---

## Sprint 1: Backend Engine (`GeekBackend`)

### Task 1: `GeekApplication` Assessment Contracts & Deterministic Scorer

**Files:**
- Create: `/Users/jeffmartin/development/GeekBackend/GeekApplication/Models/Assessment/AssessmentModels.cs`
- Create: `/Users/jeffmartin/development/GeekBackend/GeekApplication/Models/Assessment/AssessmentScorer.cs`
- Create: `/Users/jeffmartin/development/GeekBackend/GeekApplication/Interfaces/Assessment/IAssessmentStore.cs`
- Test: `/Users/jeffmartin/development/GeekBackend/GeekBackend.Tests/Assessment/AssessmentScorerTests.cs`

**Interfaces:**
- Consumes: `GeekApplication.Results.Result<T>`
- Produces:
  - Enums: `AssessmentDepartment` (`CustomerService`, `Marketing`, `Accounting`, `Operations`), `ReadinessTier` (`Beginner`, `Intermediate`, `Advanced`), `MonetizationTrack` (`AffiliateTools`, `ProprietarySaaS`, `ConsultingAudit`), `ImplementationPreference` (`DiyLowBudget`, `TurnkeySaaS`, `DoneForYou`)
  - Records: `AssessmentAnswers`, `CreateAssessmentRequest`, `AssessmentSubmissionRecord`, `RecommendationOfferRecord`, `PromptTemplateRecord`, `EmailDeliveryRecord`, `AssessmentResultResponse`
  - Pure scorer: `AssessmentScorer.Evaluate(AssessmentAnswers answers, bool hasActiveProprietarySaasForDepartment)` returning `AssessmentEvaluation(int Score, ReadinessTier Tier, int EstimatedMonthlySavingsUsd, MonetizationTrack RecommendedTrack)`
  - Helper: `AssessmentScorer.NormalizeSourceChannel(string? raw)` returning one of `"youtube" | "instagram" | "facebook" | "linkedin" | "gbp" | "direct"`
  - Store interface: `IAssessmentStore` (`CreateSubmissionAsync`, `GetSubmissionAsync`, `GetOffersAsync`, `GetPromptsAsync`, `HasActiveProprietarySaasAsync`, `TrackClickAsync`, `AttachEmailAsync`, `RecordEmailDeliveryAsync`, `GetEmailDeliveriesAsync`, `UnsubscribeByTokenAsync`)

- [ ] **Step 1: Write failing unit tests in `AssessmentScorerTests.cs`**

Cover:
1. Score sum across Q2–Q6 (`Beginner` 0–44, `Intermediate` 45–74, `Advanced` 75–100).
2. Monthly savings formula: `Math.Round(weeklyHoursMidpoint * 0.60 * 4.33 * 45)` for all 4 hour brackets (`3`, `10`, `22`, `35` hrs/wk).
3. Review Focus #3: `DiyLowBudget` with `Advanced` score (90) and `TeamSize = 21+` STILL routes to `AffiliateTools`.
4. Review Focus #4: `TurnkeySaaS` with `hasActiveProprietarySaasForDepartment: false` falls back to `AffiliateTools`; with `true` routes to `ProprietarySaaS`.
5. `DoneForYou` or (`Advanced` + `TeamSize >= 6` + non-DIY) routes to `ConsultingAudit`.
6. Review Focus #2: `NormalizeSourceChannel` maps `"YouTube "` → `"youtube"`, `"unknown-site"` / `null` → `"direct"`.

- [ ] **Step 2: Run test to verify it fails**

Run: `dotnet test /Users/jeffmartin/development/GeekBackend/GeekBackend.Tests --filter AssessmentScorerTests`
Expected: FAIL (types do not exist yet).

- [ ] **Step 3: Implement `AssessmentModels.cs`, `AssessmentScorer.cs`, and `IAssessmentStore.cs`**

Pin exact point weights from spec Section 5.2 (Q2: 5/15/22/30, Q3: 10/18/22/25 with midpoints 3/10/22/35, Q4: 5/10/13/15, Q5: 5/10/15, Q6: 5/10/15) and exact routing precedence from Section 5.3.

- [ ] **Step 4: Run tests to verify pass**

Run: `dotnet test /Users/jeffmartin/development/GeekBackend/GeekBackend.Tests --filter AssessmentScorerTests`
Expected: PASS (all cases green).

- [ ] **Step 5: Commit in `GeekBackend`**

```bash
git -C /Users/jeffmartin/development/GeekBackend add GeekApplication/Models/Assessment GeekApplication/Interfaces/Assessment GeekBackend.Tests/Assessment/AssessmentScorerTests.cs
git -C /Users/jeffmartin/development/GeekBackend commit -m "feat(assessment): add domain contracts and deterministic scorer"
```

---

### Task 2: `GeekRepository` Schema (`0198_geek_assessment.sql`), DbContext & `repo/assessment/*`

**Files:**
- Create: `/Users/jeffmartin/development/GeekBackend/GeekRepository/Migrations/Sql/0198_geek_assessment.sql`
- Create: `/Users/jeffmartin/development/GeekBackend/GeekRepository/Data/AssessmentDbContext.cs`
- Create: `/Users/jeffmartin/development/GeekBackend/GeekRepository/Repositories/Assessment/AssessmentRepository.cs`
- Create: `/Users/jeffmartin/development/GeekBackend/GeekRepository/Controllers/Assessment/AssessmentRepoController.cs`
- Modify: `/Users/jeffmartin/development/GeekBackend/GeekRepository/Program.cs` (register `AssessmentDbContext` and `IAssessmentStore` → `AssessmentRepository`)

**Interfaces:**
- Consumes: `GeekApplication.Models.Assessment.*`, `GeekApplication.Interfaces.Assessment.IAssessmentStore`
- Produces: Internal HTTP endpoints under `repo/assessment`:
  - `POST repo/assessment/submissions`
  - `GET repo/assessment/submissions/{id:guid}`
  - `GET repo/assessment/offers?track=&department=&tier=`
  - `GET repo/assessment/offers/has-proprietary-saas?department=`
  - `GET repo/assessment/prompts?department=&tier=&onScreenOnly=`
  - `POST repo/assessment/submissions/{id:guid}/track-click`
  - `PATCH repo/assessment/submissions/{id:guid}/email`
  - `GET repo/assessment/submissions/{id:guid}/email-deliveries`
  - `POST repo/assessment/submissions/{id:guid}/email-deliveries`
  - `POST repo/assessment/unsubscribe`

- [ ] **Step 1: Write `0198_geek_assessment.sql`**

Create schema `geek_assessment` and tables `submissions` (including `unsubscribe_token uuid not null default gen_random_uuid()`, `unsubscribed_at timestamptz`), `recommendation_offers`, `prompt_templates`, and `email_deliveries` (with `UNIQUE (submission_id, step)`).
Seed:
- `recommendation_offers` for all 4 departments × 3 tiers: Geek-Receptionist (`ProprietarySaaS`, `CustomerService`, configurable placeholder URL), Consulting Audit (`ConsultingAudit`, all departments), and curated `AffiliateTools` offers (2–3 per department).
- `prompt_templates`: high-impact, copy-pasteable, interview-style / small-first-task prompts across all 4 departments × 3 tiers (2–3 `is_on_screen = true` + 2 bonus `is_on_screen = false` per department; every single prompt produces an immediate visible result, zero filler).

- [ ] **Step 2: Implement `AssessmentDbContext.cs`, `AssessmentRepository.cs`, `AssessmentRepoController.cs`, and wire DI in `GeekRepository/Program.cs`**

Match existing `VisitorsDbContext` / `CrmDbContext` conventions (`InternalService` authorization policy, `AsNoTracking()` on reads, idempotent `RecordEmailDeliveryAsync` handling unique constraint).

- [ ] **Step 3: Build solution to verify compilation & SQL file copy**

Run: `dotnet build /Users/jeffmartin/development/GeekBackend/GEEKBACKEND.slnx`
Expected: Build succeeded with 0 errors.

- [ ] **Step 4: Commit in `GeekBackend`**

```bash
git -C /Users/jeffmartin/development/GeekBackend add GeekRepository/Migrations/Sql/0198_geek_assessment.sql GeekRepository/Data/AssessmentDbContext.cs GeekRepository/Repositories/Assessment GeekRepository/Controllers/Assessment GeekRepository/Program.cs
git -C /Users/jeffmartin/development/GeekBackend commit -m "feat(assessment): add geek_assessment schema, repository, and internal endpoints"
```

---

### Task 3: Resend Scheduled/Cancel Support & `AssessmentEmailSequenceService`

**Files:**
- Modify: `/Users/jeffmartin/development/GeekBackend/GeekApplication/Models/Voice/VoiceEmailRecords.cs`
- Modify: `/Users/jeffmartin/development/GeekBackend/GeekApplication/Interfaces/Voice/IEmailSender.cs`
- Modify: `/Users/jeffmartin/development/GeekBackend/GeekAPI/Services/Voice/Email/ResendEmailSender.cs`
- Create: `/Users/jeffmartin/development/GeekBackend/GeekAPI/Services/Assessment/AssessmentEmailSequenceService.cs`
- Test: `/Users/jeffmartin/development/GeekBackend/GeekBackend.Tests/Assessment/AssessmentEmailSequenceServiceTests.cs`

**Interfaces:**
- Consumes: `IAssessmentStore`, `IEmailSender`
- Produces:
  - `EmailMessage.ScheduledAt` (`DateTimeOffset?`) — serialized to Resend `"scheduled_at"` (ISO-8601 UTC) when non-null.
  - `IEmailSender.CancelAsync(string messageId, CancellationToken ct = default)` → `Task<Result<bool>>` (`POST https://api.resend.com/emails/{id}/cancel`).
  - `AssessmentEmailSequenceService.EnqueueSequenceAsync(Guid submissionId, string email, string publicBaseUrl, CancellationToken ct)`
  - `AssessmentEmailSequenceService.UnsubscribeAsync(Guid unsubscribeToken, CancellationToken ct)`

- [ ] **Step 1: Write failing unit tests in `AssessmentEmailSequenceServiceTests.cs`**

Cover:
1. First email attachment sends Step 1 immediately (`ScheduledAt == null`), Step 2 at `+3 days`, Step 3 at `+7 days` with unsubscribe links in Steps 2 & 3 and booking-agnostic wording in Step 3.
2. Review Focus #1: Calling `EnqueueSequenceAsync` a second time for the same `submissionId` skips steps already recorded as `sent`/`scheduled` (zero duplicate Resend calls).
3. Review Focus #5: `UnsubscribeAsync` marks `unsubscribed_at`, calls `CancelAsync` for pending `scheduled` deliveries (Steps 2 & 3), skips already-`sent` Step 1, and succeeds cleanly even if Resend returns already-cancelled/non-cancellable for one ID.

- [ ] **Step 2: Run test to verify it fails**

Run: `dotnet test /Users/jeffmartin/development/GeekBackend/GeekBackend.Tests --filter AssessmentEmailSequenceServiceTests`
Expected: FAIL.

- [ ] **Step 3: Extend `EmailMessage` / `IEmailSender` / `ResendEmailSender` and implement `AssessmentEmailSequenceService`**

Ensure any existing test doubles implementing `IEmailSender` in `GeekBackend.Tests` are updated with `CancelAsync` so the entire test suite compiles. Keep Resend logging strictly PII-free (purpose, status, message ID only).

- [ ] **Step 4: Run tests to verify pass**

Run: `dotnet test /Users/jeffmartin/development/GeekBackend/GeekBackend.Tests`
Expected: PASS (all existing + new tests green).

- [ ] **Step 5: Commit in `GeekBackend`**

```bash
git -C /Users/jeffmartin/development/GeekBackend add GeekApplication/Models/Voice/VoiceEmailRecords.cs GeekApplication/Interfaces/Voice/IEmailSender.cs GeekAPI/Services/Voice/Email/ResendEmailSender.cs GeekAPI/Services/Assessment GeekBackend.Tests
git -C /Users/jeffmartin/development/GeekBackend commit -m "feat(assessment): add scheduled Resend support and 3-part email sequence"
```

---

### Task 4: `GeekAPI` `HttpAssessmentStore` & `/api/assessment/*` Controller

**Files:**
- Create: `/Users/jeffmartin/development/GeekBackend/GeekAPI/HttpClients/HttpAssessmentStore.cs`
- Create: `/Users/jeffmartin/development/GeekBackend/GeekAPI/Controllers/Assessment/AssessmentController.cs`
- Modify: `/Users/jeffmartin/development/GeekBackend/GeekAPI/Program.cs` (register `IAssessmentStore` → `HttpAssessmentStore` and `AssessmentEmailSequenceService`)
- Test: `/Users/jeffmartin/development/GeekBackend/GeekBackend.Tests/Assessment/AssessmentControllerTests.cs`

**Interfaces:**
- Consumes: `IAssessmentStore`, `AssessmentScorer`, `AssessmentEmailSequenceService`
- Produces: Caller-authenticated (`X-API-Key`) HTTP API on `GeekAPI`:
  - `POST /api/assessment` → `201 Created` (`AssessmentResultResponse`)
  - `GET /api/assessment/{id:guid}` → `200 OK` (`AssessmentResultResponse`) or `404 Not Found`
  - `POST /api/assessment/{id:guid}/track-click` (`{ offerSlug: string }`) → `204 No Content` or `404`
  - `PATCH /api/assessment/{id:guid}/email` (`{ email: string }`) → `200 OK` (`{ saved: true, sequenceScheduled: true }`) or `400`/`404`
  - `POST /api/assessment/unsubscribe` (`{ token: guid }`) → `200 OK` (`{ unsubscribed: true }`) or `404`

- [ ] **Step 1: Write failing controller tests in `AssessmentControllerTests.cs`**

Cover:
1. `POST /api/assessment` validates required answers, checks `HasActiveProprietarySaasAsync`, evaluates via `AssessmentScorer`, persists submission, and returns `201` with on-screen `PromptTemplates` + track-matched `Offers`.
2. Review Focus #4: `TurnkeySaaS` for `Accounting` (when `HasActiveProprietarySaasAsync` returns `false`) persists `RecommendedTrack = AffiliateTools` and returns non-empty `AffiliateTools` offers.
3. Review Focus #2: `GET /api/assessment/{id}` returns `404` when unknown; `PATCH /email` rejects malformed email with `400`.
4. `POST /track-click` records `ClickedCta = true` and `ClickedOfferSlug`.

- [ ] **Step 2: Run test to verify it fails**

Run: `dotnet test /Users/jeffmartin/development/GeekBackend/GeekBackend.Tests --filter AssessmentControllerTests`
Expected: FAIL.

- [ ] **Step 3: Implement `HttpAssessmentStore.cs`, `AssessmentController.cs`, and register in `GeekAPI/Program.cs`**

- [ ] **Step 4: Run full `GeekBackend` test suite**

Run: `dotnet test /Users/jeffmartin/development/GeekBackend/GEEKBACKEND.slnx`
Expected: PASS.

- [ ] **Step 5: Commit in `GeekBackend`**

```bash
git -C /Users/jeffmartin/development/GeekBackend add GeekAPI/HttpClients/HttpAssessmentStore.cs GeekAPI/Controllers/Assessment GeekAPI/Program.cs GeekBackend.Tests/Assessment/AssessmentControllerTests.cs
git -C /Users/jeffmartin/development/GeekBackend commit -m "feat(assessment): expose /api/assessment gateway endpoints"
```

---

## Sprint 2: Assessment Funnel & Results (`geekatyourspot`)

### Task 5: `geekatyourspot` Assessment Types, Channel Config, Questions & Proxy API Routes

**Files:**
- Create: `/Users/jeffmartin/development/geekatyourspot/src/lib/assessment/types.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/lib/assessment/channels.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/lib/assessment/questions.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/lib/assessment/geek-api-client.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/api/assessment/route.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/api/assessment/[id]/route.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/api/assessment/[id]/track-click/route.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/api/assessment/[id]/email/route.ts`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/api/assessment/unsubscribe/route.ts`

**Interfaces:**
- Consumes: `GeekAPI` `/api/assessment/*` via `process.env.GEEK_API_URL` + `process.env.GEEK_BACKEND_API_KEY` (same pattern as `src/lib/visitors/forward-pulse.ts`)
- Produces:
  - `CHANNEL_SLUGS = ["youtube", "instagram", "facebook", "linkedin", "gbp"] as const`
  - `CHANNEL_CONFIG: Record<SourceChannel, ChannelConfig>` (hero headline, subhead, badge, results framing hints)
  - `ASSESSMENT_QUESTIONS` (7 steps matching spec Section 5.2)
  - `geekApiClient` (`createAssessment`, `getAssessment`, `trackAssessmentClick`, `attachAssessmentEmail`, `unsubscribeAssessment`)
  - Browser-callable Next.js Route Handlers validating UUID `id` / request body (returning `400` on malformed UUID — Review Focus #2) and never leaking `GEEK_BACKEND_API_KEY`.

- [ ] **Step 1: Create `types.ts`, `channels.ts`, `questions.ts`, and `geek-api-client.ts`**

Validate UUID format using existing `isUuid` helper (or strict regex) before calling `GeekAPI`.

- [ ] **Step 2: Create all 5 proxy Route Handlers under `src/app/api/assessment/`**

- [ ] **Step 3: Verify TypeScript & ESLint**

Run: `npx --prefix /Users/jeffmartin/development/geekatyourspot tsc --noEmit && npm --prefix /Users/jeffmartin/development/geekatyourspot run lint`
Expected: 0 errors.

- [ ] **Step 4: Commit in `geekatyourspot`**

```bash
git -C /Users/jeffmartin/development/geekatyourspot add src/lib/assessment src/app/api/assessment
git -C /Users/jeffmartin/development/geekatyourspot commit -m "feat(assessment): add assessment config, GeekAPI client, and proxy routes"
```

---

### Task 6: Distraction-Free `(assessment)` Layout, Channel Entry Pages & 7-Step Wizard

**Files:**
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/(assessment)/layout.tsx`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/components/assessment/assessment-wizard.tsx`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/(assessment)/assessment/page.tsx`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/(assessment)/assessment/[channel]/page.tsx`

**Interfaces:**
- Consumes: `CHANNEL_CONFIG`, `CHANNEL_SLUGS`, `ASSESSMENT_QUESTIONS`, `POST /api/assessment`
- Produces:
  - Static `/assessment` (indexed, canonical `/assessment`)
  - Static `/assessment/[channel]` (`generateStaticParams` returning `CHANNEL_SLUGS`, `dynamicParams = false`, `robots: { index: false, follow: true }`, `alternates: { canonical: "/assessment" }`)
  - `<AssessmentWizard initialChannel={channel} />` wrapped in `<Suspense>` so `useSearchParams()` captures `utm_source`, `utm_campaign` / `v`, and detects `DeviceType` (`mobile` vs `desktop`) without making the page dynamic. Submits to `POST /api/assessment` and navigates to `/assessment/results/${id}`.

- [ ] **Step 1: Create `src/app/(assessment)/layout.tsx`**

Minimal header with Geek @ Your Spot logo linking to `/` and no main-site navigation bar.

- [ ] **Step 2: Create `src/components/assessment/assessment-wizard.tsx`**

Single-focus card per step, progress indicator, keyboard navigation, large mobile tap targets, optional skippable Step 7 (business name + optional goal note), explicit error state if submit fails.

- [ ] **Step 3: Create `/assessment/page.tsx` and `/assessment/[channel]/page.tsx`**

Verify both pages export static metadata and `assessment/[channel]/page.tsx` exports `export const dynamicParams = false;` and `generateStaticParams`.

- [ ] **Step 4: Verify TypeScript & ESLint**

Run: `npx --prefix /Users/jeffmartin/development/geekatyourspot tsc --noEmit && npm --prefix /Users/jeffmartin/development/geekatyourspot run lint`
Expected: 0 errors.

- [ ] **Step 5: Commit in `geekatyourspot`**

```bash
git -C /Users/jeffmartin/development/geekatyourspot add "src/app/(assessment)" src/components/assessment/assessment-wizard.tsx
git -C /Users/jeffmartin/development/geekatyourspot commit -m "feat(assessment): add distraction-free channel landing pages and 7-step wizard"
```

---

### Task 7: Results Screen (`/assessment/results/[id]`), Prompt Cards, 3-Track CTA & Unsubscribe Page

**Files:**
- Create: `/Users/jeffmartin/development/geekatyourspot/src/components/assessment/prompt-card.tsx`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/components/assessment/results-view.tsx`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/(assessment)/assessment/results/[id]/page.tsx`
- Create: `/Users/jeffmartin/development/geekatyourspot/src/app/(assessment)/assessment/unsubscribe/page.tsx`
- Modify: `/Users/jeffmartin/development/geekatyourspot/src/components/shared/scheduler/scheduler-widget.tsx` (add optional `onBookingConfirmed?: () => void` prop)

**Interfaces:**
- Consumes: `getAssessment(id)`, `POST /api/assessment/[id]/track-click`, `PATCH /api/assessment/[id]/email`, `POST /api/assessment/unsubscribe`, `SchedulerWidget`
- Produces:
  - `/assessment/results/[id]` (`robots: { index: false, follow: false }`, returns `notFound()` on invalid UUID or missing ID)
  - `<PromptCard />` with 1-click **Copy Prompt** button + copied state feedback
  - `<ResultsView />` rendering:
    1. Personalized header + AI Readiness Score & Tier badge + Estimated Monthly Savings (with 1-line assumption note) + channel framing overlay (YouTube video tie-in, IG/FB ultra-scannable mobile layout, LinkedIn dollar ROI lead, GBP Delray Beach local proof)
    2. 2–3 Copy-Paste Prompt Cards (`PromptTemplates` where `isOnScreen == true`)
    3. Primary Monetization CTA block (`AffiliateTools` tracked buttons / `ProprietarySaaS` pre-filled onboarding link / `ConsultingAudit` 4-phase roadmap + embedded `SchedulerWidget` firing `track-click` via `onBookingConfirmed`)
    4. Optional, non-blocking **"Save Your Roadmap"** email form (`PATCH /api/assessment/[id]/email`)
  - `/assessment/unsubscribe` reading `?token=` and calling `POST /api/assessment/unsubscribe`

- [ ] **Step 1: Add optional `onBookingConfirmed?: () => void` prop to `SchedulerWidget`**

Keep default behavior 100% unchanged when prop is omitted.

- [ ] **Step 2: Create `prompt-card.tsx` and `results-view.tsx`**

Use `navigator.sendBeacon` / `fetch(..., { keepalive: true })` for `track-click` so outbound affiliate/SaaS links open instantaneously.

- [ ] **Step 3: Create `results/[id]/page.tsx` and `unsubscribe/page.tsx`**

- [ ] **Step 4: Verify TypeScript & ESLint**

Run: `npx --prefix /Users/jeffmartin/development/geekatyourspot tsc --noEmit && npm --prefix /Users/jeffmartin/development/geekatyourspot run lint`
Expected: 0 errors.

- [ ] **Step 5: Commit in `geekatyourspot`**

```bash
git -C /Users/jeffmartin/development/geekatyourspot add src/components/assessment src/components/shared/scheduler/scheduler-widget.tsx "src/app/(assessment)/assessment/results" "src/app/(assessment)/assessment/unsubscribe"
git -C /Users/jeffmartin/development/geekatyourspot commit -m "feat(assessment): add results page, copy-paste prompt cards, 3-track CTAs, and unsubscribe"
```

---

## Sprint 3: Launch Hardening, SEO & Verification

### Task 8: Build Gates, SEO Compliance & End-to-End Verification

**Files:**
- Modify: `/Users/jeffmartin/development/geekatyourspot/scripts/check-static.ts`
- Modify: `/Users/jeffmartin/development/geekatyourspot/src/app/robots.ts`
- Modify: `/Users/jeffmartin/development/geekatyourspot/src/lib/seo/static-routes.ts`
- Modify: `/Users/jeffmartin/development/geekatyourspot/src/data/seo/page-dates.json` (via `npm run dates`)

**Interfaces:**
- Consumes: All routes created in Tasks 5–7
- Produces: Passing `npm run build` (`check:nav`, `check:dates`, `next build`, `check:static`, `check:faq`) and passing `dotnet test GEEKBACKEND.slnx`.

- [ ] **Step 1: Update `scripts/check-static.ts` `RUNS_PER_REQUEST`**

Allowlist `/assessment/results/[id]`, `/assessment/unsubscribe`, `/api/assessment`, `/api/assessment/[id]`, `/api/assessment/[id]/track-click`, `/api/assessment/[id]/email`, and `/api/assessment/unsubscribe` with clear reasons. Verify `/assessment` and `/assessment/[channel]` are NOT in `RUNS_PER_REQUEST` (must stay 100% static).

- [ ] **Step 2: Update `src/app/robots.ts` and `src/lib/seo/static-routes.ts`**

Disallow `/assessment/results/` and `/assessment/unsubscribe` in `robots.ts` when `ALLOW_INDEXING=true`. Add `/assessment` to `static-routes.ts` (and NOT `/assessment/[channel]`).

- [ ] **Step 3: Refresh page dates and run full builds & tests across both repos**

Run:
```bash
npm --prefix /Users/jeffmartin/development/geekatyourspot run dates
npm --prefix /Users/jeffmartin/development/geekatyourspot run build
dotnet test /Users/jeffmartin/development/GeekBackend/GEEKBACKEND.slnx
```
Expected: All checks (`check:nav`, `check:dates`, `next build`, `check:static`, `check:faq`) and all .NET unit tests PASS with 0 errors.

- [ ] **Step 4: Commit in `geekatyourspot`**

```bash
git -C /Users/jeffmartin/development/geekatyourspot add scripts/check-static.ts src/app/robots.ts src/lib/seo/static-routes.ts src/data/seo/page-dates.json
git -C /Users/jeffmartin/development/geekatyourspot commit -m "chore(assessment): update check-static allowlist, robots, and sitemap dates"
```
