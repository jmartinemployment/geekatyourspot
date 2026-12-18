import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight } from "lucide-react";
import { landingBreadcrumb } from "@/components/shared/landing-breadcrumb";
import { CHANNEL_CONFIG, normalizeSourceChannel } from "@/lib/assessment/channels";
import { LandingHero, LandingSection } from "@/components/shared/landing-pattern";
import { ResultsView } from "@/components/assessment/results-view";
import { RetryButton } from "@/components/assessment/retry-button";
import { getAssessment } from "@/lib/assessment/geek-api-client";
import { gtmLinkIdFromHref } from "@/lib/gtm/link-id";
import { isUuid } from "@/lib/visitors/visitor-events";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your AI Readiness Results",
  description:
    "Your personalized AI Readiness Score, estimated monthly time and cost savings, copy-paste prompts, and best-fit implementation roadmap.",
  robots: {
    index: false,
    follow: false,
  },
};

interface AssessmentResultsPageProps {
  params: Promise<{ id: string }>;
}

export default async function AssessmentResultsPage({
  params,
}: Readonly<AssessmentResultsPageProps>): Promise<React.JSX.Element> {
  const { id } = await params;

  if (!isUuid(id)) {
    notFound();
  }

  const response = await getAssessment(id);

  if (!response.ok) {
    if (response.status === 404 || response.status === 400) {
      notFound();
    }

    return (
      <>
      <LandingHero
        breadcrumb={landingBreadcrumb("/assessment", "AI Readiness Assessment")}
        title="Unable to Load Your Results Right Now"
        summary={<p>Your results are saved. Please try again in a moment.</p>}
      />
      <LandingSection>
      <div className="mx-auto flex w-full max-w-xl items-center">
        <section
          role="alert"
          className="w-full space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
            <p className="text-sm leading-relaxed text-slate-600">
              {response.error ||
                "Our assessment service is temporarily unavailable. Your results are saved. Please refresh in a moment."}
            </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <RetryButton
              id={gtmLinkIdFromHref(
                `/assessment/results/${id}`,
                "results-error-retry",
              )}
            />
            <Link
              href="/assessment"
              id={gtmLinkIdFromHref("/assessment", "results-error-restart")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#023059] transition-colors hover:bg-slate-50"
            >
              <span>Start New Assessment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
      </LandingSection>
      </>
    );
  }

  const result = response.data;
  const framing = CHANNEL_CONFIG[normalizeSourceChannel(result.sourceChannel)].framing;
  const businessTitle = result.businessName?.trim()
    ? `AI Readiness Report for ${result.businessName.trim()}`
    : "Your AI Readiness Report";

  return (
    <>
      <LandingHero
        breadcrumb={landingBreadcrumb("/assessment", "AI Readiness Assessment")}
        eyebrow={framing.resultsEyebrow}
        title={businessTitle}
        summary={<p>{framing.resultsSubhead}</p>}
      />
      <ResultsView result={result} />
    </>
  );
}
