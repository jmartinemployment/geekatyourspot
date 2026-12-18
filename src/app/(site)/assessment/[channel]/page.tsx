import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { landingBreadcrumb } from "@/components/shared/landing-breadcrumb";
import {
  AssessmentWizard,
  AssessmentWizardSkeleton,
} from "@/components/assessment/assessment-wizard";
import {
  CHANNEL_CONFIG,
  CHANNEL_SLUGS,
  isChannelSlug,
  type ChannelSlug,
} from "@/lib/assessment/channels";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ channel: ChannelSlug }> {
  return CHANNEL_SLUGS.map((channel) => ({ channel }));
}

interface ChannelAssessmentPageProps {
  params: Promise<{ channel: string }>;
}

export async function generateMetadata({
  params,
}: Readonly<ChannelAssessmentPageProps>): Promise<Metadata> {
  const { channel } = await params;
  if (!isChannelSlug(channel)) {
    return {
      title: "Free AI Readiness Assessment",
      robots: {
        index: false,
        follow: true,
      },
      alternates: {
        canonical: "/assessment",
      },
    };
  }

  const config = CHANNEL_CONFIG[channel];
  return {
    title: `${config.badge} | AI Readiness Assessment`,
    description: config.heroSubhead,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: "/assessment",
    },
  };
}

export default async function ChannelAssessmentPage({
  params,
}: Readonly<ChannelAssessmentPageProps>): Promise<React.JSX.Element> {
  const { channel } = await params;
  if (!isChannelSlug(channel)) {
    notFound();
  }

  return (
    <Suspense fallback={<AssessmentWizardSkeleton />}>
      <AssessmentWizard
        initialChannel={channel}
        breadcrumb={landingBreadcrumb(`/assessment/${channel}`, "AI Readiness Assessment")}
      />
    </Suspense>
  );
}
