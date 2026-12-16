import { NextResponse } from "next/server";
import { attachAssessmentEmail } from "@/lib/assessment/geek-api-client";
import { isUuid } from "@/lib/visitors/visitor-events";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

function isValidEmailAddress(raw: unknown): raw is string {
  if (typeof raw !== "string") return false;
  const candidate = raw.trim();
  if (candidate.length === 0 || candidate.length > 254 || /\s/.test(candidate)) {
    return false;
  }

  const atIndex = candidate.indexOf("@");
  if (
    atIndex <= 0 ||
    atIndex !== candidate.lastIndexOf("@") ||
    atIndex === candidate.length - 1
  ) {
    return false;
  }

  const domain = candidate.slice(atIndex + 1);
  const dotIndex = domain.lastIndexOf(".");
  if (
    dotIndex <= 0 ||
    dotIndex === domain.length - 1 ||
    domain.includes("..")
  ) {
    return false;
  }

  return true;
}

export async function PATCH(
  request: Request,
  context: RouteContext,
): Promise<Response> {
  const { id } = await context.params;
  if (!isUuid(id)) {
    return NextResponse.json(
      { error: "Invalid assessment ID." },
      { status: 400 },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const email =
    typeof raw === "object" && raw !== null && "email" in raw
      ? (raw as { email: unknown }).email
      : null;

  if (!isValidEmailAddress(email)) {
    return NextResponse.json(
      { error: "A valid email address is required." },
      { status: 400 },
    );
  }

  const result = await attachAssessmentEmail(id, email.trim());
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}
