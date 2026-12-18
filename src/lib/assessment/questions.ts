import type {
  AiMaturityOption,
  AssessmentDepartment,
  ImplementationPreference,
  ReadinessTier,
  TeamSizeOption,
  ToolStackOption,
  WeeklyHoursLostOption,
} from "@/lib/assessment/types";

export interface QuestionOption<TValue extends string = string> {
  value: TValue;
  label: string;
  description: string;
}

export type ChoiceQuestionField =
  | "department"
  | "aiMaturity"
  | "weeklyHoursLost"
  | "teamSize"
  | "toolStack"
  | "implementationPreference";

export interface SingleChoiceQuestion<
  TField extends ChoiceQuestionField = ChoiceQuestionField,
  TValue extends string = string,
> {
  step: number;
  kind: "single-choice";
  field: TField;
  title: string;
  subtitle: string;
  options: readonly QuestionOption<TValue>[];
}

export interface ContextQuestion {
  step: number;
  kind: "context";
  field: "context";
  title: string;
  subtitle: string;
  optional: true;
  businessNameLabel: string;
  businessNamePlaceholder: string;
  primaryGoalLabel: string;
  primaryGoalPlaceholder: string;
}

export type AssessmentQuestion =
  | SingleChoiceQuestion<"department", AssessmentDepartment>
  | SingleChoiceQuestion<"aiMaturity", AiMaturityOption>
  | SingleChoiceQuestion<"weeklyHoursLost", WeeklyHoursLostOption>
  | SingleChoiceQuestion<"teamSize", TeamSizeOption>
  | SingleChoiceQuestion<"toolStack", ToolStackOption>
  | SingleChoiceQuestion<"implementationPreference", ImplementationPreference>
  | ContextQuestion;

export const ASSESSMENT_QUESTIONS: readonly AssessmentQuestion[] = [
  {
    step: 1,
    kind: "single-choice",
    field: "department",
    title: "Where does your business lose the most time or money right now?",
    subtitle: "Pick the area where repetitive work slows you down most.",
    options: [
      {
        value: "CustomerService",
        label: "Customer Service & Front Desk",
        description: "Missed calls, repetitive inquiries, scheduling, and lead follow-up",
      },
      {
        value: "Marketing",
        label: "Marketing & Content",
        description: "Content creation, email campaigns, social posts, and ad optimization",
      },
      {
        value: "Accounting",
        label: "Accounting & Admin",
        description: "Invoicing, cash flow forecasting, spreadsheets, and back-office admin",
      },
      {
        value: "Operations",
        label: "Operations & Workflows",
        description: "Manual handoffs, data entry, reporting, and disconnected tools",
      },
    ],
  },
  {
    step: 2,
    kind: "single-choice",
    field: "aiMaturity",
    title: "How are you using AI today?",
    subtitle: "No wrong answers. This helps us tailor your starting point.",
    options: [
      {
        value: "none",
        label: "Not using AI yet",
        description: "Almost everything is still handled manually",
      },
      {
        value: "occasional",
        label: "Occasional ChatGPT or Claude",
        description: "Ad-hoc drafting, brainstorming, or one-off questions",
      },
      {
        value: "regular",
        label: "Using a few AI tools regularly",
        description: "Helpful day-to-day, but nothing is connected into workflows yet",
      },
      {
        value: "automated",
        label: "Running automated AI workflows",
        description: "Connected automations already handle recurring parts of the business",
      },
    ],
  },
  {
    step: 3,
    kind: "single-choice",
    field: "weeklyHoursLost",
    title: "Roughly how many hours per week does your team spend on repetitive tasks in that area?",
    subtitle: "Used to estimate your realistic monthly time and cost recovery.",
    options: [
      {
        value: "under-5",
        label: "Under 5 hours / week",
        description: "A few nagging tasks that eat into your focus",
      },
      {
        value: "5-15",
        label: "5 to 15 hours / week",
        description: "Roughly a full day or two lost every week",
      },
      {
        value: "15-30",
        label: "15 to 30 hours / week",
        description: "Equivalent to a part-time role spent on repetitive work",
      },
      {
        value: "30+",
        label: "30+ hours / week",
        description: "A major operational drag across the team",
      },
    ],
  },
  {
    step: 4,
    kind: "single-choice",
    field: "teamSize",
    title: "How big is your team?",
    subtitle: "Helps us size the right tools and rollout complexity.",
    options: [
      {
        value: "solo",
        label: "Solo (1 person)",
        description: "Owner-operator wearing every hat",
      },
      {
        value: "2-5",
        label: "2 to 5 people",
        description: "Small, nimble team",
      },
      {
        value: "6-20",
        label: "6 to 20 people",
        description: "Growing business with defined roles",
      },
      {
        value: "21+",
        label: "21+ people",
        description: "Established multi-department organization",
      },
    ],
  },
  {
    step: 5,
    kind: "single-choice",
    field: "toolStack",
    title: "How organized are your current tools and data?",
    subtitle: "Think about your CRM, calendar, inbox, and spreadsheets.",
    options: [
      {
        value: "manual",
        label: "Mostly manual",
        description: "Scattered spreadsheets, notes, and email threads",
      },
      {
        value: "disconnected",
        label: "Standard SaaS, mostly disconnected",
        description: "We use modern software, but tools don't talk to each other",
      },
      {
        value: "connected",
        label: "Connected CRM & clean data",
        description: "Systems are organized and ready for automation",
      },
    ],
  },
  {
    step: 6,
    kind: "single-choice",
    field: "implementationPreference",
    title: "How do you prefer to solve this?",
    subtitle: "We match your recommendations strictly to your preferred style and budget.",
    options: [
      {
        value: "DiyLowBudget",
        label: "Affordable AI tools I can set up myself",
        description: "DIY-friendly, fast wins ($0 to $100/mo)",
      },
      {
        value: "TurnkeySaaS",
        label: "Ready-made software that works out of the box",
        description: "Turnkey platform with minimal setup ($100 to $500/mo)",
      },
      {
        value: "DoneForYou",
        label: "An expert to design & implement a custom solution",
        description: "Done-for-you strategy, build, and rollout ($1,500+ project)",
      },
    ],
  },
  {
    step: 7,
    kind: "context",
    field: "context",
    title: "Want us to personalize your report? (Optional)",
    subtitle: "Skip straight to your results or add your business name. No email required.",
    optional: true,
    businessNameLabel: "Business Name",
    businessNamePlaceholder: "e.g., Coastal Dental Group",
    primaryGoalLabel: "Anything specific you want AI to help with?",
    primaryGoalPlaceholder: "e.g., Stop missing after-hours calls or speed up weekly invoicing",
  },
] as const;

export const DEPARTMENT_LABELS: Record<AssessmentDepartment, string> = {
  CustomerService: "Customer Service & Front Desk",
  Marketing: "Marketing & Content",
  Accounting: "Accounting & Admin",
  Operations: "Operations & Workflows",
};

export const READINESS_TIER_META: Record<
  ReadinessTier,
  { badge: string; summary: string }
> = {
  Beginner: {
    badge: "AI Curious",
    summary:
      "You have major low-hanging fruit. Simple prompts and plug-and-play tools can free up hours immediately.",
  },
  Intermediate: {
    badge: "AI Explorer",
    summary:
      "You have the foundations in place. Connecting key workflows or adopting turnkey AI software will multiply your gains.",
  },
  Advanced: {
    badge: "AI Scaler",
    summary:
      "Your team and systems are ready for end-to-end automation and high-ROI custom workflows.",
  },
};
