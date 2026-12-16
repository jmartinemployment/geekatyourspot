import { NextResponse } from "next/server";
import { unsubscribeAssessment } from "@/lib/assessment/geek-api-client";
import { isUuid } from "@/lib/visitors/visitor-events";

export const dynamic = "force-dynamic";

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

  const token =
    typeof raw === "object" && raw !== null && "token" in raw
      ? (raw as { token: unknown }).token
      : null;

  if (!isUuid(token)) {
    return NextResponse.json(
      { error: "A valid unsubscribe token is required." },
      { status: 400 },
    );
  }

  const result = await unsubscribeAssessment(token);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}
