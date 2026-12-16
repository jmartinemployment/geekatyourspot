import type { Metadata } from "next";
import { UnsubscribeCard } from "@/components/assessment/unsubscribe-card";
import { isUuid } from "@/lib/visitors/visitor-events";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Unsubscribe from Assessment Emails",
  description:
    "Manage your email preferences for the Geek @ Your Spot AI Readiness Assessment.",
  robots: {
    index: false,
    follow: false,
  },
};

interface AssessmentUnsubscribePageProps {
  searchParams: Promise<{ token?: string | string[] }>;
}

export default async function AssessmentUnsubscribePage({
  searchParams,
}: Readonly<AssessmentUnsubscribePageProps>): Promise<React.JSX.Element> {
  const resolvedParams = await searchParams;
  const rawToken = Array.isArray(resolvedParams.token)
    ? resolvedParams.token[0]
    : resolvedParams.token;
  const token = typeof rawToken === "string" ? rawToken.trim() : null;
  const valid = isUuid(token);

  return <UnsubscribeCard token={token} isValidToken={valid} />;
}
