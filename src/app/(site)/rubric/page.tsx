import type { Metadata } from "next";
import { RubricLanding } from "@/components/rubric/rubric-landing";
import { SHARE_IMAGE } from "@/lib/seo/share-image";

const TITLE = "Free 1-Page AI Classification Rubric";
const DESCRIPTION =
  "Want to test one of your 1099 roles? Grab the free 1-Page AI Classification Rubric from Geek @ Your Spot, with the exact copy-paste AI prompt, or book a quick 15-minute diagnostic walkthrough.";
const CANONICAL = "/rubric";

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

export default function RubricPage(): React.JSX.Element {
  return <RubricLanding path="/rubric" />;
}
