import { NextResponse } from "next/server";
import { normalizeSourceChannel } from "@/lib/assessment/channels";
import { createAssessment } from "@/lib/assessment/geek-api-client";
import {
  isAiMaturityOption,
  isAssessmentDepartment,
  isImplementationPreference,
  isTeamSizeOption,
  isToolStackOption,
  isWeeklyHoursLostOption,
  type CreateAssessmentRequest,
  type DeviceType,
} from "@/lib/assessment/types";

export const dynamic = "force-dynamic";

const MAX_BUSINESS_NAME_LENGTH = 120;
const MAX_GOAL_NOTE_LENGTH = 500;
const MAX_CAMPAIGN_ID_LENGTH = 120;

function readOptionalTrimmed(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLength);
}

function normalizeDeviceType(value: unknown): DeviceType {
  if (typeof value !== "string") return "unknown";
  const normalized = value.trim().toLowerCase();
  if (normalized === "mobile" || normalized === "desktop") {
    return normalized;
  }
  return "unknown";
}

export async function POST(request: Request): Promise<Response> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (typeof raw !== "object" || raw === null) {
    return NextResponse.json(
      { error: "Assessment answers are required." },
      { status: 400 },
    );
  }

  const body = raw as Record<string, unknown>;
  const rawAnswers = body.answers;
  if (typeof rawAnswers !== "object" || rawAnswers === null) {
    return NextResponse.json(
      { error: "Assessment answers are required." },
      { status: 400 },
    );
  }

  const answers = rawAnswers as Record<string, unknown>;
  if (!isAssessmentDepartment(answers.department)) {
    return NextResponse.json(
      { error: "A valid department is required." },
      { status: 400 },
    );
  }
  if (!isAiMaturityOption(answers.aiMaturity)) {
    return NextResponse.json(
      { error: "A valid aiMaturity option is required." },
      { status: 400 },
    );
  }
  if (!isWeeklyHoursLostOption(answers.weeklyHoursLost)) {
    return NextResponse.json(
      { error: "A valid weeklyHoursLost option is required." },
      { status: 400 },
    );
  }
  if (!isTeamSizeOption(answers.teamSize)) {
    return NextResponse.json(
      { error: "A valid teamSize option is required." },
      { status: 400 },
    );
  }
  if (!isToolStackOption(answers.toolStack)) {
    return NextResponse.json(
      { error: "A valid toolStack option is required." },
      { status: 400 },
    );
  }
  if (!isImplementationPreference(answers.implementationPreference)) {
    return NextResponse.json(
      { error: "A valid implementationPreference is required." },
      { status: 400 },
    );
  }

  const payload: CreateAssessmentRequest = {
    answers: {
      department: answers.department,
      aiMaturity: answers.aiMaturity,
      weeklyHoursLost: answers.weeklyHoursLost,
      teamSize: answers.teamSize,
      toolStack: answers.toolStack,
      implementationPreference: answers.implementationPreference,
      businessName: readOptionalTrimmed(
        answers.businessName,
        MAX_BUSINESS_NAME_LENGTH,
      ),
      primaryGoalNote: readOptionalTrimmed(
        answers.primaryGoalNote,
        MAX_GOAL_NOTE_LENGTH,
      ),
    },
    sourceChannel: normalizeSourceChannel(
      typeof body.sourceChannel === "string" ? body.sourceChannel : null,
    ),
    campaignOrVideoId: readOptionalTrimmed(
      body.campaignOrVideoId,
      MAX_CAMPAIGN_ID_LENGTH,
    ),
    deviceType: normalizeDeviceType(body.deviceType),
  };

  const result = await createAssessment(payload);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data, { status: 201 });
}
