"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CHANNEL_CONFIG,
  normalizeSourceChannel,
  type SourceChannel,
} from "@/lib/assessment/channels";
import {
  ASSESSMENT_QUESTIONS,
  type ChoiceQuestionField,
} from "@/lib/assessment/questions";
import type {
  AiMaturityOption,
  AssessmentDepartment,
  CreateAssessmentRequest,
  DeviceType,
  ImplementationPreference,
  TeamSizeOption,
  ToolStackOption,
  WeeklyHoursLostOption,
} from "@/lib/assessment/types";
import { gtmClickId } from "@/lib/gtm/link-id";
import { cn } from "@/lib/utils";

export interface AssessmentWizardProps {
  initialChannel: SourceChannel;
}

interface ChoiceAnswers {
  department?: AssessmentDepartment;
  aiMaturity?: AiMaturityOption;
  weeklyHoursLost?: WeeklyHoursLostOption;
  teamSize?: TeamSizeOption;
  toolStack?: ToolStackOption;
  implementationPreference?: ImplementationPreference;
}

interface CreateAssessmentApiResponse {
  id?: unknown;
  submission?: { id?: unknown } | null;
  error?: unknown;
}

function detectDeviceType(): DeviceType {
  if (typeof window === "undefined") return "unknown";
  const isNarrowViewport = window.innerWidth < 768;
  const isMobileUa =
    typeof navigator !== "undefined" &&
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(
      navigator.userAgent,
    );
  return isNarrowViewport || isMobileUa ? "mobile" : "desktop";
}

function extractSubmissionId(data: CreateAssessmentApiResponse): string | null {
  if (typeof data.id === "string" && data.id.trim().length > 0) {
    return data.id.trim();
  }
  if (
    data.submission &&
    typeof data.submission === "object" &&
    typeof data.submission.id === "string" &&
    data.submission.id.trim().length > 0
  ) {
    return data.submission.id.trim();
  }
  return null;
}

export function AssessmentWizardSkeleton(): React.JSX.Element {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 space-y-3">
        <div className="h-6 w-40 animate-pulse rounded-full bg-slate-200" />
        <div className="h-9 w-3/4 animate-pulse rounded-md bg-slate-200" />
        <div className="h-5 w-full animate-pulse rounded-md bg-slate-100" />
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 h-2 w-full animate-pulse rounded-full bg-slate-100" />
        <div className="mb-6 h-7 w-2/3 animate-pulse rounded-md bg-slate-200" />
        <div className="space-y-3">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-20 w-full animate-pulse rounded-xl border border-slate-100 bg-slate-50"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AssessmentWizard({
  initialChannel,
}: Readonly<AssessmentWizardProps>): React.JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  const utmSource = searchParams.get("utm_source");
  const resolvedChannel: SourceChannel =
    initialChannel === "direct"
      ? normalizeSourceChannel(utmSource)
      : initialChannel;

  const campaignOrVideoId =
    searchParams.get("utm_campaign")?.trim() ||
    searchParams.get("v")?.trim() ||
    null;

  const channelConfig = CHANNEL_CONFIG[resolvedChannel];
  const totalSteps = ASSESSMENT_QUESTIONS.length;

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<ChoiceAnswers>({});
  const [businessName, setBusinessName] = useState("");
  const [primaryGoalNote, setPrimaryGoalNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const hasNavigatedRef = useRef(false);

  const currentQuestion = ASSESSMENT_QUESTIONS[stepIndex];
  const progressPercent = Math.round((currentQuestion.step / totalSteps) * 100);

  const clearPendingAdvance = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingAdvance();
    };
  }, [clearPendingAdvance]);

  useEffect(() => {
    if (!hasNavigatedRef.current) {
      hasNavigatedRef.current = true;
      return;
    }
    stepHeadingRef.current?.focus();
  }, [stepIndex]);

  const goBack = useCallback(() => {
    clearPendingAdvance();
    setErrorMessage(null);
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, [clearPendingAdvance]);

  const goForward = useCallback(() => {
    clearPendingAdvance();
    setErrorMessage(null);
    setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }, [clearPendingAdvance, totalSteps]);

  const handleSelectChoice = useCallback(
    (field: ChoiceQuestionField, value: string) => {
      if (isSubmitting) return;
      clearPendingAdvance();
      setErrorMessage(null);
      setAnswers((prev) => ({ ...prev, [field]: value }));
      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
      }, 120);
    },
    [clearPendingAdvance, isSubmitting, totalSteps],
  );

  const submitAssessment = useCallback(
    async (skipContext: boolean) => {
      if (isSubmitting) return;

      const {
        department,
        aiMaturity,
        weeklyHoursLost,
        teamSize,
        toolStack,
        implementationPreference,
      } = answers;

      if (
        !department ||
        !aiMaturity ||
        !weeklyHoursLost ||
        !teamSize ||
        !toolStack ||
        !implementationPreference
      ) {
        setErrorMessage(
          "Please answer all required assessment questions before submitting.",
        );
        return;
      }

      setIsSubmitting(true);
      setErrorMessage(null);

      const payload: CreateAssessmentRequest = {
        answers: {
          department,
          aiMaturity,
          weeklyHoursLost,
          teamSize,
          toolStack,
          implementationPreference,
          businessName: skipContext ? null : businessName.trim() || null,
          primaryGoalNote: skipContext ? null : primaryGoalNote.trim() || null,
        },
        sourceChannel: resolvedChannel,
        campaignOrVideoId,
        deviceType: detectDeviceType(),
      };

      try {
        const response = await fetch("/api/assessment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        let data: CreateAssessmentApiResponse = {};
        try {
          data = (await response.json()) as CreateAssessmentApiResponse;
        } catch {
          data = {};
        }

        if (!response.ok) {
          const serverError =
            typeof data.error === "string" && data.error.trim().length > 0
              ? data.error.trim()
              : "We couldn't generate your assessment right now. Please try again.";
          setErrorMessage(serverError);
          setIsSubmitting(false);
          return;
        }

        const submissionId = extractSubmissionId(data);
        if (!submissionId) {
          setErrorMessage(
            "We received an unexpected response from the server. Please try again.",
          );
          setIsSubmitting(false);
          return;
        }

        router.push(`/assessment/results/${encodeURIComponent(submissionId)}`);
      } catch {
        setErrorMessage(
          "Network error while saving your assessment. Check your connection and try again.",
        );
        setIsSubmitting(false);
      }
    },
    [
      answers,
      businessName,
      campaignOrVideoId,
      isSubmitting,
      primaryGoalNote,
      resolvedChannel,
      router,
    ],
  );

  // Keyboard shortcuts for single-choice steps (1-4 to select, ArrowUp/ArrowDown to move focus, Enter to advance).
  useEffect(() => {
    if (currentQuestion.kind !== "single-choice" || isSubmitting) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const optionCount = currentQuestion.options.length;

      if (event.key >= "1" && event.key <= String(optionCount)) {
        const idx = Number(event.key) - 1;
        const option = currentQuestion.options[idx];
        if (option) {
          event.preventDefault();
          handleSelectChoice(currentQuestion.field, option.value);
        }
        return;
      }

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const buttons = optionRefs.current
          .slice(0, optionCount)
          .filter((el): el is HTMLButtonElement => el !== null);
        if (buttons.length === 0) return;

        event.preventDefault();
        const activeIndex = buttons.findIndex(
          (btn) => btn === document.activeElement,
        );
        if (event.key === "ArrowDown") {
          const nextIndex =
            activeIndex === -1 ? 0 : (activeIndex + 1) % buttons.length;
          buttons[nextIndex]?.focus();
        } else {
          const prevIndex =
            activeIndex <= 0 ? buttons.length - 1 : activeIndex - 1;
          buttons[prevIndex]?.focus();
        }
        return;
      }

      if (event.key === "Enter" && target?.tagName !== "BUTTON") {
        const selectedValue = answers[currentQuestion.field];
        if (selectedValue) {
          event.preventDefault();
          goForward();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [answers, currentQuestion, goForward, handleSelectChoice, isSubmitting]);

  const currentSelectedChoice =
    currentQuestion.kind === "single-choice"
      ? answers[currentQuestion.field]
      : undefined;

  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 sm:px-6",
        channelConfig.compactHero ? "py-5 sm:py-8" : "py-7 sm:py-12",
      )}
    >
      {stepIndex === 0 && (
        <section
          aria-label="Assessment introduction"
          className={cn(
            "text-center",
            channelConfig.compactHero ? "mb-5" : "mb-7 sm:mb-8",
          )}
        >
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#025e73]/20 bg-[#bdf2f2]/40 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#023059]">
            <Sparkles className="h-3.5 w-3.5 text-[#C83803]" aria-hidden="true" />
            <span>{channelConfig.badge}</span>
          </div>

          <h1
            className={cn(
              "font-sora font-bold tracking-tight text-[#012840]",
              channelConfig.compactHero
                ? "text-2xl leading-tight sm:text-3xl"
                : "text-2xl leading-tight sm:text-4xl",
            )}
          >
            {channelConfig.heroHeadline}
          </h1>

          <p
            className={cn(
              "mx-auto mt-3 max-w-xl text-slate-600",
              channelConfig.compactHero
                ? "text-sm leading-relaxed sm:text-base"
                : "text-base leading-relaxed",
            )}
          >
            {channelConfig.heroSubhead}
          </p>

          {!channelConfig.compactHero && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#025e73]" aria-hidden="true" />
                Takes ~90 seconds
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-[#025e73]"
                  aria-hidden="true"
                />
                Instant results &mdash; no email gate
              </span>
            </div>
          )}
        </section>
      )}

      <section
        aria-label={`Step ${currentQuestion.step} of ${totalSteps}`}
        className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-md shadow-slate-900/5 sm:p-8"
      >
        {/* Progress Header */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold tracking-wide text-slate-500">
            <span className="text-[#023059]">
              Step {currentQuestion.step} of {totalSteps}
            </span>
            <span>{progressPercent}% complete</span>
          </div>
          <div
            role="progressbar"
            aria-label="Assessment progress"
            aria-valuenow={currentQuestion.step}
            aria-valuemin={1}
            aria-valuemax={totalSteps}
            className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="h-full rounded-full bg-[#025e73] transition-[width] duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Heading */}
        <div className="mb-6">
          <h2
            ref={stepHeadingRef}
            tabIndex={-1}
            className="font-sora text-xl font-bold leading-snug text-[#012840] outline-none sm:text-2xl"
          >
            {currentQuestion.title}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {currentQuestion.subtitle}
          </p>
        </div>

        {/* Error Banner */}
        {errorMessage && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
              aria-hidden="true"
            />
            <p className="m-0 leading-relaxed">{errorMessage}</p>
          </div>
        )}

        {/* Step Body */}
        {currentQuestion.kind === "single-choice" ? (
          <div
            role="radiogroup"
            aria-label={currentQuestion.title}
            className="space-y-3"
          >
            {currentQuestion.options.map((option, idx) => {
              const isSelected = currentSelectedChoice === option.value;
              return (
                <button
                  key={option.value}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  id={gtmClickId([
                    "assessment",
                    currentQuestion.field,
                    option.value,
                  ])}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isSubmitting}
                  onClick={() =>
                    handleSelectChoice(currentQuestion.field, option.value)
                  }
                  className={cn(
                    "group flex min-h-[72px] w-full items-start gap-3.5 rounded-xl border-2 px-4 py-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#025e73] sm:px-5 sm:py-4",
                    isSelected
                      ? "border-[#025e73] bg-[#bdf2f2]/25 shadow-sm"
                      : "border-slate-200 bg-white hover:border-[#025e73]/60 hover:bg-slate-50/80",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                      isSelected
                        ? "border-[#025e73] bg-[#025e73] text-white"
                        : "border-slate-300 bg-slate-50 text-slate-500 group-hover:border-[#025e73]/70 group-hover:text-[#023059]",
                    )}
                    aria-hidden="true"
                  >
                    {isSelected ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                  </span>

                  <span className="flex-1">
                    <span className="block text-base font-semibold leading-snug text-[#012840]">
                      {option.label}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void submitAssessment(false);
            }}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="assessment-business-name"
                className="mb-1.5 block text-sm font-semibold text-[#012840]"
              >
                {currentQuestion.businessNameLabel}{" "}
                <span className="font-normal text-slate-500">(optional)</span>
              </label>
              <input
                id="assessment-business-name"
                name="businessName"
                type="text"
                autoComplete="organization"
                maxLength={120}
                disabled={isSubmitting}
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                placeholder={currentQuestion.businessNamePlaceholder}
                className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#025e73] focus:outline-none focus:ring-2 focus:ring-[#025e73]/20 disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="assessment-primary-goal"
                className="mb-1.5 block text-sm font-semibold text-[#012840]"
              >
                {currentQuestion.primaryGoalLabel}{" "}
                <span className="font-normal text-slate-500">(optional)</span>
              </label>
              <textarea
                id="assessment-primary-goal"
                name="primaryGoalNote"
                rows={3}
                maxLength={500}
                disabled={isSubmitting}
                value={primaryGoalNote}
                onChange={(event) => setPrimaryGoalNote(event.target.value)}
                placeholder={currentQuestion.primaryGoalPlaceholder}
                className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#025e73] focus:outline-none focus:ring-2 focus:ring-[#025e73]/20 disabled:opacity-60"
              />
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <button
                id={gtmClickId(["assessment", "submit"])}
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#C83803] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#8C4E2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83803] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span>Calculating Your Score&hellip;</span>
                  </>
                ) : (
                  <>
                    <span>See My AI Readiness Score</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <button
                id={gtmClickId(["assessment", "skip-context"])}
                type="button"
                disabled={isSubmitting}
                onClick={() => void submitAssessment(true)}
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#025e73] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Skip &amp; View Results
              </button>
            </div>
          </form>
        )}

        {/* Footer Navigation */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          {stepIndex > 0 ? (
            <button
              id={gtmClickId(["assessment", "back"])}
              type="button"
              disabled={isSubmitting}
              onClick={goBack}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#012840] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#025e73] disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
          ) : (
            <span className="text-xs text-slate-500">
              Tap an option to continue
            </span>
          )}

          {currentQuestion.kind === "single-choice" && currentSelectedChoice && (
            <button
              id={gtmClickId(["assessment", "next"])}
              type="button"
              disabled={isSubmitting}
              onClick={goForward}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#023059] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#025e73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#025e73] disabled:opacity-50"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
