export const ASSESSMENT_DEPARTMENTS = [
  "CustomerService",
  "Marketing",
  "Accounting",
  "Operations",
] as const;

export type AssessmentDepartment = (typeof ASSESSMENT_DEPARTMENTS)[number];

export const READINESS_TIERS = ["Beginner", "Intermediate", "Advanced"] as const;

export type ReadinessTier = (typeof READINESS_TIERS)[number];

export const MONETIZATION_TRACKS = [
  "AffiliateTools",
  "ProprietarySaaS",
  "ConsultingAudit",
] as const;

export type MonetizationTrack = (typeof MONETIZATION_TRACKS)[number];

export const IMPLEMENTATION_PREFERENCES = [
  "DiyLowBudget",
  "TurnkeySaaS",
  "DoneForYou",
] as const;

export type ImplementationPreference = (typeof IMPLEMENTATION_PREFERENCES)[number];

export const AI_MATURITY_OPTIONS = [
  "none",
  "occasional",
  "regular",
  "automated",
] as const;

export type AiMaturityOption = (typeof AI_MATURITY_OPTIONS)[number];

export const WEEKLY_HOURS_LOST_OPTIONS = [
  "under-5",
  "5-15",
  "15-30",
  "30+",
] as const;

export type WeeklyHoursLostOption = (typeof WEEKLY_HOURS_LOST_OPTIONS)[number];

export const TEAM_SIZE_OPTIONS = ["solo", "2-5", "6-20", "21+"] as const;

export type TeamSizeOption = (typeof TEAM_SIZE_OPTIONS)[number];

export const TOOL_STACK_OPTIONS = [
  "manual",
  "disconnected",
  "connected",
] as const;

export type ToolStackOption = (typeof TOOL_STACK_OPTIONS)[number];

export const CHANNEL_SLUGS = [
  "youtube",
  "instagram",
  "facebook",
  "linkedin",
  "gbp",
] as const;

export type ChannelSlug = (typeof CHANNEL_SLUGS)[number];

export type SourceChannel = ChannelSlug | "direct";

export type DeviceType = "mobile" | "desktop" | "unknown";

export interface AssessmentAnswers {
  department: AssessmentDepartment;
  aiMaturity: AiMaturityOption;
  weeklyHoursLost: WeeklyHoursLostOption;
  teamSize: TeamSizeOption;
  toolStack: ToolStackOption;
  implementationPreference: ImplementationPreference;
  businessName?: string | null;
  primaryGoalNote?: string | null;
}

export interface CreateAssessmentRequest {
  answers: AssessmentAnswers;
  sourceChannel?: SourceChannel | string | null;
  campaignOrVideoId?: string | null;
  deviceType?: DeviceType | string | null;
}

export interface RecommendationOfferRecord {
  id: string;
  slug: string;
  track: MonetizationTrack;
  department: AssessmentDepartment;
  readinessTier: ReadinessTier;
  title: string;
  summary: string;
  ctaLabel: string;
  targetUrl: string;
  sortOrder: number;
  isActive: boolean;
}

export interface PromptTemplateRecord {
  id: string;
  slug: string;
  department: AssessmentDepartment;
  readinessTier: ReadinessTier;
  title: string;
  promptText: string;
  recommendedToolHint: string;
  isOnScreen: boolean;
  sortOrder: number;
  isActive: boolean;
}

export interface AssessmentSubmissionRecord {
  id: string;
  createdAt: string;
  sourceChannel: SourceChannel;
  campaignOrVideoId: string | null;
  deviceType: string;
  businessName: string | null;
  department: AssessmentDepartment;
  answersJson: string;
  readinessScore: number;
  readinessTier: ReadinessTier;
  estimatedMonthlySavingsUsd: number;
  recommendedTrack: MonetizationTrack;
  email: string | null;
  emailCapturedAt: string | null;
  unsubscribeToken: string;
  unsubscribedAt: string | null;
  clickedCta: boolean;
  clickedOfferSlug: string | null;
  clickedAt: string | null;
}

export interface AssessmentResultResponse {
  id: string;
  createdAt: string;
  sourceChannel: SourceChannel;
  campaignOrVideoId: string | null;
  deviceType: string;
  businessName: string | null;
  department: AssessmentDepartment;
  readinessScore: number;
  readinessTier: ReadinessTier;
  estimatedMonthlySavingsUsd: number;
  recommendedTrack: MonetizationTrack;
  emailCaptured: boolean;
  prompts: PromptTemplateRecord[];
  offers: RecommendationOfferRecord[];
}

export interface TrackClickRequest {
  offerSlug: string;
}

export interface CaptureEmailRequest {
  email: string;
}

export interface CaptureEmailResponse {
  saved: boolean;
  sequenceScheduled: boolean;
}

export interface UnsubscribeRequest {
  token: string;
}

export interface UnsubscribeResponse {
  unsubscribed: boolean;
}

export function isAssessmentDepartment(value: unknown): value is AssessmentDepartment {
  return (
    typeof value === "string" &&
    (ASSESSMENT_DEPARTMENTS as readonly string[]).includes(value)
  );
}

export function isAiMaturityOption(value: unknown): value is AiMaturityOption {
  return (
    typeof value === "string" &&
    (AI_MATURITY_OPTIONS as readonly string[]).includes(value)
  );
}

export function isWeeklyHoursLostOption(value: unknown): value is WeeklyHoursLostOption {
  return (
    typeof value === "string" &&
    (WEEKLY_HOURS_LOST_OPTIONS as readonly string[]).includes(value)
  );
}

export function isTeamSizeOption(value: unknown): value is TeamSizeOption {
  return (
    typeof value === "string" &&
    (TEAM_SIZE_OPTIONS as readonly string[]).includes(value)
  );
}

export function isToolStackOption(value: unknown): value is ToolStackOption {
  return (
    typeof value === "string" &&
    (TOOL_STACK_OPTIONS as readonly string[]).includes(value)
  );
}

export function isImplementationPreference(
  value: unknown,
): value is ImplementationPreference {
  return (
    typeof value === "string" &&
    (IMPLEMENTATION_PREFERENCES as readonly string[]).includes(value)
  );
}
