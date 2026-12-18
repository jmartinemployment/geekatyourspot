"use client";

import { LandingSection } from "@/components/shared/landing-pattern";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  Mail,
  MapPin,
  PlayCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PromptCard } from "@/components/assessment/prompt-card";
import SchedulerWidget from "@/components/shared/scheduler/scheduler-widget";
import {
  CHANNEL_CONFIG,
  normalizeSourceChannel,
} from "@/lib/assessment/channels";
import type {
  AssessmentDepartment,
  AssessmentResultResponse,
  ReadinessTier,
  RecommendationOfferRecord,
} from "@/lib/assessment/types";
import { gtmClickId, gtmLinkIdFromHref } from "@/lib/gtm/link-id";
import { cn } from "@/lib/utils";

export interface ResultsViewProps {
  result: AssessmentResultResponse;
}

const TIER_META: Record<
  ReadinessTier,
  {
    label: string;
    badgeClassName: string;
    summary: string;
  }
> = {
  Beginner: {
    label: "AI Curious",
    badgeClassName: "border-amber-200 bg-amber-50 text-amber-900",
    summary:
      "You have immediate, low-friction wins available with simple copy-paste workflows and lightweight tools.",
  },
  Intermediate: {
    label: "AI Explorer",
    badgeClassName: "border-[#025e73]/25 bg-[#bdf2f2]/60 text-[#023059]",
    summary:
      "You already have momentum. Connecting your highest-friction workflows into a repeatable system will multiply your time savings.",
  },
  Advanced: {
    label: "AI Scaler",
    badgeClassName: "border-emerald-200 bg-emerald-50 text-emerald-900",
    summary:
      "Your foundation is strong. Standardized automations, custom integrations, and team-wide playbooks will unlock the biggest ROI.",
  },
};

const DEPARTMENT_LABELS: Record<AssessmentDepartment, string> = {
  CustomerService: "Customer Service",
  Marketing: "Marketing & Content",
  Accounting: "Accounting & Finance",
  Operations: "Operations & Admin",
};

const CONSULTING_PHASES = [
  {
    step: "1",
    title: "Objectives",
    description:
      "Pinpoint the exact hours, handoffs, and KPIs that deliver the fastest payback.",
  },
  {
    step: "2",
    title: "Data",
    description:
      "Map your existing inbox, CRM, spreadsheets, and SOPs so automations have clean inputs.",
  },
  {
    step: "3",
    title: "Tech",
    description:
      "Build and wire secure AI workflows matched to your stack, with no unnecessary software bloat.",
  },
  {
    step: "4",
    title: "Deployment",
    description:
      "Launch with guardrails, team training, and measurable time-saved tracking from week one.",
  },
] as const;

const USD_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function formatUsd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return USD_FORMATTER.format(safe);
}

function buildPrefilledSaaSUrl(
  rawUrl: string,
  businessName: string | null,
  department: AssessmentDepartment,
): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "/#consultationAppointment2xl";

  try {
    const isAbsolute = /^https?:\/\//i.test(trimmed);
    const parsed = isAbsolute
      ? new URL(trimmed)
      : new URL(trimmed, "https://geekatyourspot.com");

    if (businessName && businessName.trim().length > 0) {
      parsed.searchParams.set("business", businessName.trim());
    }
    parsed.searchParams.set("bottleneck", department);

    return isAbsolute
      ? parsed.toString()
      : `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return trimmed;
  }
}

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

function isValidEmailInput(email: string): boolean {
  const candidate = email.trim();
  if (candidate.length === 0 || candidate.length > 254 || /\s/.test(candidate)) {
    return false;
  }
  const atIndex = candidate.indexOf("@");
  if (
    atIndex <= 0 ||
    atIndex !== candidate.lastIndexOf("@") ||
    atIndex === candidate.length - 1
  ) {
    return false;
  }
  const domain = candidate.slice(atIndex + 1);
  const dotIndex = domain.lastIndexOf(".");
  return (
    dotIndex > 0 && dotIndex < domain.length - 1 && !domain.includes("..")
  );
}

export function ResultsView({
  result,
}: Readonly<ResultsViewProps>): React.JSX.Element {
  const normalizedChannel = normalizeSourceChannel(result.sourceChannel);
  const channelConfig = CHANNEL_CONFIG[normalizedChannel];
  const framing = channelConfig.framing;
  const isCompact = framing.layoutDensity === "compact";

  const tierMeta = TIER_META[result.readinessTier] ?? TIER_META.Beginner;
  const departmentLabel =
    DEPARTMENT_LABELS[result.department] ?? result.department;
  const clampedScore = Math.max(
    0,
    Math.min(100, Math.round(result.readinessScore)),
  );
  const monthlySavings = Math.max(
    0,
    Math.round(result.estimatedMonthlySavingsUsd),
  );
  const annualSavings = monthlySavings * 12;

  const visiblePrompts = useMemo(() => {
    const sorted = [...result.prompts].sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );
    const onScreen = sorted.filter((item) => item.isOnScreen);
    return (onScreen.length > 0 ? onScreen : sorted).slice(0, 3);
  }, [result.prompts]);

  const sortedOffers = useMemo(() => {
    const sorted = [...result.offers].sort((a, b) => a.sortOrder - b.sortOrder);
    const matchingTrack = sorted.filter(
      (offer) => offer.track === result.recommendedTrack,
    );
    return matchingTrack.length > 0 ? matchingTrack : sorted;
  }, [result.offers, result.recommendedTrack]);

  const primaryOffer: RecommendationOfferRecord | undefined = sortedOffers[0];

  const [emailInput, setEmailInput] = useState("");
  const [emailStatus, setEmailStatus] = useState<
    "idle" | "submitting" | "saved" | "error"
  >(result.emailCaptured ? "saved" : "idle");
  const [emailError, setEmailError] = useState<string | null>(null);

  const trackClick = useCallback(
    (offerSlug: string) => {
      const slug = offerSlug.trim();
      if (!slug) return;

      const endpoint = `/api/assessment/${encodeURIComponent(result.id)}/track-click`;
      const payload = JSON.stringify({ offerSlug: slug });

      try {
        if (
          typeof navigator !== "undefined" &&
          typeof navigator.sendBeacon === "function"
        ) {
          const blob = new Blob([payload], { type: "application/json" });
          const queued = navigator.sendBeacon(endpoint, blob);
          if (queued) return;
        }
      } catch {
        // Fall through to keepalive fetch.
      }

      try {
        void fetch(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: payload,
          keepalive: true,
        });
      } catch {
        // Non-blocking telemetry: never block outbound navigation.
      }
    },
    [result.id],
  );

  const handleSaveEmail = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (emailStatus === "submitting" || emailStatus === "saved") return;

      const trimmed = emailInput.trim();
      if (!isValidEmailInput(trimmed)) {
        setEmailError("Please enter a valid email address.");
        setEmailStatus("error");
        return;
      }

      setEmailStatus("submitting");
      setEmailError(null);

      try {
        const response = await fetch(
          `/api/assessment/${encodeURIComponent(result.id)}/email`,
          {
            method: "PATCH",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ email: trimmed }),
          },
        );

        if (!response.ok) {
          let message =
            "We couldn't save your email right now. Please try again.";
          try {
            const body = (await response.json()) as { error?: unknown };
            if (typeof body.error === "string" && body.error.trim().length > 0) {
              message = body.error.trim();
            }
          } catch {
            // Ignore non-JSON error payload.
          }
          setEmailError(message);
          setEmailStatus("error");
          return;
        }

        setEmailStatus("saved");
      } catch {
        setEmailError(
          "Network error while saving your roadmap. Please try again.",
        );
        setEmailStatus("error");
      }
    },
    [emailInput, emailStatus, result.id],
  );

  const scrollToEmailForm = useCallback(() => {
    const el = document.getElementById("save-roadmap");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const businessTitle = result.businessName?.trim()
    ? `AI Readiness Report for ${result.businessName.trim()}`
    : "Your AI Readiness Report";

  return (
    <>
      <LandingSection>
    <div
      className={cn(
        "mx-auto w-full max-w-3xl",
        isCompact ? "space-y-5" : "space-y-8",
      )}
    >
      {/* YouTube video tie-in banner */}
      {framing.referenceVideoContext && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#025e73]/20 bg-[#023059] px-4 py-3 text-white shadow-sm sm:px-5">
          <PlayCircle
            className="h-5 w-5 shrink-0 text-[#bdf2f2]"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed sm:text-sm">
            <span className="font-semibold text-[#bdf2f2]">
              Video Walkthrough Action Plan:
            </span>{" "}
            {result.campaignOrVideoId
              ? `Tailored from video "${result.campaignOrVideoId}" so you can implement the exact workflow right away.`
              : "Tailored from the walkthrough you just watched so you can implement these steps in under 15 minutes."}
          </p>
        </div>
      )}

      {/* Header + Score & Savings Summary */}
      <section
        className={cn(
          "rounded-2xl border border-slate-200 bg-white shadow-sm",
          isCompact ? "p-5 sm:p-6" : "p-6 sm:p-8",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bdf2f2]/70 px-3 py-1 text-xs font-semibold text-[#023059]">
            <Sparkles className="h-3.5 w-3.5 text-[#025e73]" aria-hidden="true" />
            {framing.resultsEyebrow}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
            <Building2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Focus: {departmentLabel}
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#023059] sm:text-3xl">
          {businessTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {framing.resultsSubhead}
        </p>

        {/* Compact mobile quick jump for IG / FB */}
        {isCompact && emailStatus !== "saved" && (
          <div className="mt-4">
            <button
              id={gtmClickId(["assessment", "jump-to-checklist"])}
              type="button"
              onClick={scrollToEmailForm}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#025e73]/30 bg-[#bdf2f2]/35 px-3 py-1.5 text-xs font-semibold text-[#023059] transition-colors hover:bg-[#bdf2f2]/60"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{framing.emailCtaLabel}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Score + Savings Metrics Grid */}
        <div
          className={cn(
            "mt-6 grid gap-4",
            framing.leadWithRoi
              ? "sm:grid-cols-2"
              : "sm:grid-cols-2",
          )}
        >
          {/* LinkedIn leads visually with ROI first */}
          <div
            className={cn(
              "rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5",
              framing.leadWithRoi && "order-2",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                AI Readiness Score
              </span>
              <span
                className={cn(
                  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold",
                  tierMeta.badgeClassName,
                )}
              >
                {tierMeta.label}
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight text-[#023059]">
                {clampedScore}
              </span>
              <span className="text-sm font-semibold text-slate-500">/ 100</span>
            </div>

            <div
              className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-valuenow={clampedScore}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="AI Readiness Score"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#025e73] to-[#023059] transition-all duration-500"
                style={{ width: `${clampedScore}%` }}
              />
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {tierMeta.summary}
            </p>
          </div>

          <div
            className={cn(
              "rounded-xl border p-4 sm:p-5",
              framing.leadWithRoi
                ? "order-1 border-[#023059]/25 bg-[#023059] text-white"
                : "border-[#025e73]/25 bg-[#bdf2f2]/30 text-[#023059]",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "text-xs font-semibold uppercase tracking-wide",
                  framing.leadWithRoi ? "text-[#bdf2f2]" : "text-[#025e73]",
                )}
              >
                {framing.leadWithRoi
                  ? "Projected Annualized ROI"
                  : "Estimated Monthly Savings"}
              </span>
              <TrendingUp
                className={cn(
                  "h-4 w-4",
                  framing.leadWithRoi ? "text-[#bdf2f2]" : "text-[#025e73]",
                )}
                aria-hidden="true"
              />
            </div>

            {framing.leadWithRoi ? (
              <>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    {formatUsd(annualSavings)}
                  </span>
                  <span className="text-sm font-semibold text-[#bdf2f2]">
                    / yr
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white/90">
                  {formatUsd(monthlySavings)}/mo in recoverable team capacity
                </p>
              </>
            ) : (
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold tracking-tight text-[#023059]">
                  {formatUsd(monthlySavings)}
                </span>
                <span className="text-sm font-semibold text-[#025e73]">
                  / mo
                </span>
              </div>
            )}

            <p
              className={cn(
                "mt-3 text-xs leading-relaxed",
                framing.leadWithRoi ? "text-white/80" : "text-slate-700",
              )}
            >
              Based on automating 60% of repetitive hours at $45/hr
            </p>
          </div>
        </div>

        {/* GBP Delray Beach / South Florida local credibility strip */}
        {framing.showLocalCredibility && (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-[#025e73]/20 bg-slate-50 px-4 py-3 text-xs text-slate-700 sm:text-sm">
            <MapPin
              className="h-4 w-4 shrink-0 text-[#C83803]"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#023059]">
                Local South Florida Expertise:
              </strong>{" "}
              Built by Geek @ Your Spot in Delray Beach, helping small businesses
              across Palm Beach, Broward, and Miami-Dade put AI to work safely.
            </span>
          </div>
        )}
      </section>

      {/* Section 2: 2 to 3 Copy-Paste Prompt Cards */}
      {visiblePrompts.length > 0 && (
        <section aria-labelledby="quick-win-prompts-heading" className="space-y-4">
          <div className="space-y-1">
            <h2
              id="quick-win-prompts-heading"
              className="text-xl font-bold text-[#023059] sm:text-2xl"
            >
              Your Copy-Paste Quick-Win Prompts
            </h2>
            <p className="text-sm text-slate-600">
              Start saving time in the next 5 minutes. Copy any prompt below and
              fill in the bracketed details for your business.
            </p>
          </div>

          <div className={cn("grid", isCompact ? "gap-3.5" : "gap-4")}>
            {visiblePrompts.map((prompt, index) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                index={index}
                compact={isCompact}
              />
            ))}
          </div>
        </section>
      )}

      {/* Section 3: Primary Monetization CTA Block */}
      <section aria-labelledby="recommended-next-step-heading">
        {result.recommendedTrack === "AffiliateTools" && (
          <div
            className={cn(
              "rounded-2xl border border-[#025e73]/20 bg-white shadow-sm",
              isCompact ? "p-5 sm:p-6" : "p-6 sm:p-8",
            )}
          >
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bdf2f2]/70 px-3 py-1 text-xs font-semibold text-[#023059]">
                <Layers className="h-3.5 w-3.5 text-[#025e73]" aria-hidden="true" />
                Best-Fit DIY Stack
              </span>
              <h2
                id="recommended-next-step-heading"
                className="text-xl font-bold text-[#023059] sm:text-2xl"
              >
                Recommended Low-Cost AI Tools for {departmentLabel}
              </h2>
              <p className="text-sm text-slate-600">
                Matched to your DIY preference so you can automate repetitive
                work without a heavy consulting budget.
              </p>
            </div>

            {sortedOffers.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {sortedOffers.map((offer) => (
                  <div
                    key={offer.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
                  >
                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-[#023059]">
                        {offer.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {offer.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-2">
                      <a
                        id={gtmClickId(["assessment", "offer", offer.slug])}
                        href={offer.targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackClick(offer.slug)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C83803] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8C2703] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83803]"
                      >
                        <span>{offer.ctaLabel || `Try ${offer.title} Free`}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-600">
                Start with the copy-paste prompts above in ChatGPT, Claude, or
                Gemini, and save your roadmap below to receive our curated tool
                checklist.
              </p>
            )}

            <p className="mt-4 text-xs text-slate-500">
              Partner disclosure: Some outbound tool links above are affiliate
              links. We may earn a referral commission at no extra cost to you.
            </p>
          </div>
        )}

        {result.recommendedTrack === "ProprietarySaaS" && (
          <div
            className={cn(
              "rounded-2xl border border-[#023059]/20 bg-gradient-to-br from-[#023059] via-[#023059] to-[#025e73] text-white shadow-md",
              isCompact ? "p-5 sm:p-6" : "p-6 sm:p-8",
            )}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#bdf2f2]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Turnkey Automation Platform
            </span>
            <h2
              id="recommended-next-step-heading"
              className="mt-3 text-xl font-extrabold tracking-tight sm:text-2xl"
            >
              {primaryOffer?.title ??
                `Automate Your ${departmentLabel} Bottleneck Out of the Box`}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
              {primaryOffer?.summary ??
                `Geek @ Your Spot's turnkey AI platform is built specifically to eliminate repetitive ${departmentLabel.toLowerCase()} work, so you recover up to ${formatUsd(monthlySavings)}/mo without piecing together fragile tools yourself.`}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {(() => {
                const offerSlug = primaryOffer?.slug ?? "proprietary-saas";
                const targetUrl = buildPrefilledSaaSUrl(
                  primaryOffer?.targetUrl ?? "/#consultationAppointment2xl",
                  result.businessName,
                  result.department,
                );
                const external = isExternalUrl(targetUrl);

                return external ? (
                  <a
                    id={gtmClickId(["assessment", "offer", offerSlug])}
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick(offerSlug)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C83803] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#8C2703] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>
                      {primaryOffer?.ctaLabel || "Start Pre-Configured Setup"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    id={gtmClickId(["assessment", "offer", offerSlug])}
                    href={targetUrl}
                    onClick={() => trackClick(offerSlug)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C83803] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#8C2703] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>
                      {primaryOffer?.ctaLabel || "Start Pre-Configured Setup"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                );
              })()}

              <span className="text-xs text-[#bdf2f2]">
                Pre-filled for {departmentLabel}
                {result.businessName?.trim()
                  ? ` • ${result.businessName.trim()}`
                  : ""}
              </span>
            </div>
          </div>
        )}

        {result.recommendedTrack === "ConsultingAudit" && (
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bdf2f2]/70 px-3 py-1 text-xs font-semibold text-[#023059]">
                <CalendarCheck
                  className="h-3.5 w-3.5 text-[#025e73]"
                  aria-hidden="true"
                />
                Done-For-You Implementation Roadmap
              </span>
              <h2
                id="recommended-next-step-heading"
                className="text-xl font-extrabold text-[#023059] sm:text-2xl"
              >
                {primaryOffer?.title ??
                  `Your 4-Phase ${departmentLabel} AI Implementation Plan`}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {primaryOffer?.summary ??
                  `Based on your team profile, a hands-on implementation can recover an estimated ${formatUsd(monthlySavings)}/mo (${formatUsd(annualSavings)}/yr) in repetitive ${departmentLabel.toLowerCase()} work.`}
              </p>
            </div>

            {/* 4-Phase Implementation Roadmap */}
            <ol className="grid gap-3 sm:grid-cols-2">
              {CONSULTING_PHASES.map((phase) => (
                <li
                  key={phase.step}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#023059] text-xs font-bold text-white">
                      {phase.step}
                    </span>
                    <h3 className="text-sm font-bold text-[#023059]">
                      {phase.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {phase.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Projected ROI Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#025e73]/20 bg-[#bdf2f2]/30 px-4 py-3 text-sm text-[#023059]">
              <span className="font-semibold">
                Projected Recovery Target: {formatUsd(monthlySavings)}/mo (
                {formatUsd(annualSavings)}/yr)
              </span>
              <span className="text-xs font-medium text-[#025e73]">
                Free 30-Minute AI Consultation
              </span>
            </div>

            {/* Embedded Live Scheduler Widget */}
            <div className="rounded-2xl bg-[#023059] p-5 text-white sm:p-6">
              <div className="mb-5 space-y-1">
                <h3 className="text-lg font-bold text-white">
                  Book Your Free AI Implementation Consultation
                </h3>
                <p className="text-sm text-white/80">
                  Pick a date and time below. We&apos;ll walk through your
                  assessment results and map out Phase 1 together.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <SchedulerWidget
                  onBookingConfirmed={() =>
                    trackClick(primaryOffer?.slug ?? "consulting-audit")
                  }
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Section 4: Optional "Save Your Roadmap" Email Capture */}
      <section
        id="save-roadmap"
        aria-labelledby="save-roadmap-heading"
        className={cn(
          "scroll-mt-20 rounded-2xl border border-slate-200 bg-white shadow-sm",
          isCompact ? "p-5 sm:p-6" : "p-6 sm:p-8",
        )}
      >
        {emailStatus === "saved" ? (
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2
                id="save-roadmap-heading"
                className="text-lg font-bold text-[#023059]"
              >
                Your Starter Prompt Pack &amp; Roadmap Are on the Way!
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                We&apos;ve saved your personalized AI Readiness Report and
                scheduled your Starter Prompt Pack for {departmentLabel}. Check
                your inbox shortly. You can unsubscribe in 1 click anytime.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#025e73]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Optional • Free Bonus
              </div>
              <h2
                id="save-roadmap-heading"
                className="text-lg font-bold text-[#023059] sm:text-xl"
              >
                Save Your Roadmap &amp; Get the Full Starter Prompt Pack
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Want a copy of your score, savings breakdown, and extra{" "}
                {departmentLabel.toLowerCase()} prompts in your inbox? Drop your
                email below. It is completely optional.
              </p>
            </div>

            <form
              onSubmit={(e) => void handleSaveEmail(e)}
              noValidate
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="assessment-save-email" className="sr-only">
                Work or business email address
              </label>
              <input
                id="assessment-save-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@yourbusiness.com"
                value={emailInput}
                disabled={emailStatus === "submitting"}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  if (emailStatus === "error") {
                    setEmailStatus("idle");
                    setEmailError(null);
                  }
                }}
                className="min-h-11 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#025e73] focus:outline-none focus:ring-2 focus:ring-[#025e73]/25 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60"
              />
              <button
                id={gtmClickId(["assessment", "save-roadmap-email"])}
                type="submit"
                disabled={emailStatus === "submitting"}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#023059] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#025e73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#025e73] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {emailStatus === "submitting" && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {emailStatus === "submitting"
                    ? "Sending…"
                    : framing.emailCtaLabel}
                </span>
              </button>
            </form>

            {emailStatus === "error" && emailError && (
              <p role="alert" className="text-sm font-medium text-red-700">
                {emailError}
              </p>
            )}

            <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-[#025e73]"
                aria-hidden="true"
              />
              <span>
                No spam, ever. We&apos;ll send your roadmap and 3 practical
                follow-up tips. Unsubscribe in 1 click anytime.
              </span>
            </p>
          </div>
        )}
      </section>

      {/* Footer Utility Action */}
      <div className="flex justify-center pt-1">
        <Link
          href="/assessment"
          id={gtmLinkIdFromHref("/assessment", "results-retake")}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#023059]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Run another department assessment</span>
        </Link>
      </div>
    </div>
      </LandingSection>
    </>
  );
}
