import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RubricLanding } from "@/components/rubric/rubric-landing";
import {
  RUBRIC_PLATFORMS,
  isRubricPlatform,
  type RubricPlatform,
} from "@/lib/rubric/platforms";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ platform: RubricPlatform }> {
  return RUBRIC_PLATFORMS.map((platform) => ({ platform }));
}

interface PlatformRubricPageProps {
  params: Promise<{ platform: string }>;
}

export function generateMetadata(): Metadata {
  return {
    title: "Free 1-Page AI Classification Rubric",
    description:
      "Want to test one of your 1099 roles? Grab the free 1-Page AI Classification Rubric from Geek @ Your Spot, with the exact copy-paste AI prompt, or book a quick 15-minute diagnostic walkthrough.",
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: "/rubric",
    },
  };
}

export default async function PlatformRubricPage({
  params,
}: Readonly<PlatformRubricPageProps>): Promise<React.JSX.Element> {
  const { platform } = await params;
  if (!isRubricPlatform(platform)) {
    notFound();
  }

  return <RubricLanding path={`/rubric/${platform}`} />;
}
