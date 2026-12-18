import {
  CHANNEL_SLUGS,
  type ChannelSlug,
  type SourceChannel,
} from "@/lib/assessment/types";

export { CHANNEL_SLUGS, type ChannelSlug, type SourceChannel };

export interface ChannelResultsFraming {
  layoutDensity: "compact" | "standard" | "executive";
  leadWithRoi: boolean;
  showLocalCredibility: boolean;
  referenceVideoContext: boolean;
  resultsEyebrow: string;
  resultsSubhead: string;
  emailCtaLabel: string;
}

export interface ChannelConfig {
  slug: SourceChannel;
  label: string;
  badge: string;
  heroHeadline: string;
  heroSubhead: string;
  startButtonLabel: string;
  compactHero: boolean;
  framing: ChannelResultsFraming;
}

export function isChannelSlug(value: unknown): value is ChannelSlug {
  return (
    typeof value === "string" &&
    (CHANNEL_SLUGS as readonly string[]).includes(value)
  );
}

export function normalizeSourceChannel(
  raw: string | null | undefined,
): SourceChannel {
  if (!raw) return "direct";
  const normalized = raw.trim().toLowerCase();
  return isChannelSlug(normalized) ? normalized : "direct";
}

export const CHANNEL_CONFIG: Record<SourceChannel, ChannelConfig> = {
  youtube: {
    slug: "youtube",
    label: "YouTube",
    badge: "From the Video Walkthrough",
    heroHeadline: "Ready to put what you just watched into action?",
    heroSubhead:
      "Answer 7 quick questions to get your AI Readiness Score, estimated monthly time savings, and copy-paste prompts tailored to your biggest bottleneck.",
    startButtonLabel: "Build My Action Plan",
    compactHero: false,
    framing: {
      layoutDensity: "standard",
      leadWithRoi: false,
      showLocalCredibility: false,
      referenceVideoContext: true,
      resultsEyebrow: "Your Video-to-Action AI Blueprint",
      resultsSubhead:
        "Use these ready-to-paste prompts and recommended next steps to implement what you saw in under 15 minutes.",
      emailCtaLabel: "Email Me My Starter Prompt Pack",
    },
  },
  instagram: {
    slug: "instagram",
    label: "Instagram",
    badge: "90-Second AI Checkup",
    heroHeadline: "See where AI saves you hours every week.",
    heroSubhead:
      "7 fast taps. Instant score, monthly savings estimate, and copy-paste prompts. No email required.",
    startButtonLabel: "Start Free Checkup",
    compactHero: true,
    framing: {
      layoutDensity: "compact",
      leadWithRoi: false,
      showLocalCredibility: false,
      referenceVideoContext: false,
      resultsEyebrow: "Your Instant AI Snapshot",
      resultsSubhead:
        "Quick wins you can try today, plus the simplest path forward for your budget.",
      emailCtaLabel: "Email Me My Checklist",
    },
  },
  facebook: {
    slug: "facebook",
    label: "Facebook",
    badge: "Free AI Checkup for Small Businesses",
    heroHeadline: "Find out how AI can take busywork off your plate.",
    heroSubhead:
      "7 quick questions. Get your instant AI Readiness Score, estimated monthly savings, and practical prompts.",
    startButtonLabel: "Get My Free Score",
    compactHero: true,
    framing: {
      layoutDensity: "compact",
      leadWithRoi: false,
      showLocalCredibility: false,
      referenceVideoContext: false,
      resultsEyebrow: "Your Small Business AI Snapshot",
      resultsSubhead:
        "Practical, no-hype steps and copy-paste prompts built for busy owners.",
      emailCtaLabel: "Email Me My Checklist",
    },
  },
  linkedin: {
    slug: "linkedin",
    label: "LinkedIn",
    badge: "Executive AI ROI Assessment",
    heroHeadline:
      "Calculate how many hours and dollars AI can recover for your team.",
    heroSubhead:
      "Benchmark your operational readiness in 90 seconds and receive a prioritized ROI projection, department prompts, and implementation track.",
    startButtonLabel: "Calculate My Team ROI",
    compactHero: false,
    framing: {
      layoutDensity: "executive",
      leadWithRoi: true,
      showLocalCredibility: false,
      referenceVideoContext: false,
      resultsEyebrow: "Executive AI Readiness & ROI Brief",
      resultsSubhead:
        "Conservative monthly and annualized recovery estimates paired with your highest-leverage automation track.",
      emailCtaLabel: "Send Executive Brief to My Inbox",
    },
  },
  gbp: {
    slug: "gbp",
    label: "Google Business Profile",
    badge: "Built for South Florida Small Businesses",
    heroHeadline: "See how Delray Beach & South Florida businesses use AI to save hours.",
    heroSubhead:
      "Take our 90-second assessment for an instant AI Readiness Score, estimated monthly savings, and local-business-tested prompts.",
    startButtonLabel: "Start Free Assessment",
    compactHero: false,
    framing: {
      layoutDensity: "standard",
      leadWithRoi: false,
      showLocalCredibility: true,
      referenceVideoContext: false,
      resultsEyebrow: "Your Personalized AI Opportunity Report",
      resultsSubhead:
        "Built by Geek @ Your Spot in Delray Beach for practical, measurable small-business wins.",
      emailCtaLabel: "Email Me My Full Roadmap",
    },
  },
  direct: {
    slug: "direct",
    label: "Direct",
    badge: "Free 90-Second Assessment",
    heroHeadline: "Discover where AI can save your business the most time and money.",
    heroSubhead:
      "Answer 7 practical questions to get your instant AI Readiness Score, estimated monthly savings, copy-paste quick-win prompts, and your best-fit next step.",
    startButtonLabel: "Start Free Assessment",
    compactHero: false,
    framing: {
      layoutDensity: "standard",
      leadWithRoi: false,
      showLocalCredibility: false,
      referenceVideoContext: false,
      resultsEyebrow: "Your AI Opportunity Report",
      resultsSubhead:
        "Immediate copy-paste prompts and a clear next step matched to your bottleneck and budget.",
      emailCtaLabel: "Email Me My Roadmap & Prompts",
    },
  },
};
