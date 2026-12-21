import type { Metadata } from "next";
import { AiEmployeesLanding } from "@/components/ai-employees/ai-employees-landing";
import { SHARE_IMAGE } from "@/lib/seo/share-image";

const TITLE = "AI Employees Starter Pack for Google Antigravity";
const DESCRIPTION =
  "Download the Geek @ Your Spot AI Employees plugin for Google Antigravity: four specialized small-business agents, 6 slash commands, /learn graduated autonomy, and human approval gates.";
const CANONICAL = "/ai-employees";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    title: `${TITLE} | Geek @ Your Spot LLC`,
    description: DESCRIPTION,
    url: `https://geekatyourspot.com${CANONICAL}`,
    siteName: "Geek @ Your Spot LLC",
    locale: "en_US",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Geek @ Your Spot LLC`,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function AiEmployeesPage(): React.JSX.Element {
  return <AiEmployeesLanding />;
}
