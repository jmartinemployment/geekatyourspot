import { Suspense } from "react";
import type { Metadata } from "next";
import { landingBreadcrumb } from "@/components/shared/landing-breadcrumb";
import {
  AssessmentWizard,
  AssessmentWizardSkeleton,
} from "@/components/assessment/assessment-wizard";

export const metadata: Metadata = {
  title: "Free AI Readiness Assessment",
  description:
    "Answer 7 practical questions in 90 seconds to get your AI Readiness Score, estimated monthly time and cost savings, copy-paste prompts, and best-fit next step.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/assessment",
  },
};

export default function AssessmentPage(): React.JSX.Element {
  return (
    <Suspense fallback={<AssessmentWizardSkeleton />}>
      <AssessmentWizard initialChannel="direct" breadcrumb={landingBreadcrumb("/assessment", "AI Readiness Assessment")} />
    </Suspense>
  );
}
