import { NextResponse } from "next/server";
import { trackAssessmentClick } from "@/lib/assessment/geek-api-client";
import { isUuid } from "@/lib/visitors/visitor-events";

export const dynamic = "force-dynamic";

const MAX_OFFER_SLUG_LENGTH = 128;

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(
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

  const offerSlug =
    typeof raw === "object" && raw !== null && "offerSlug" in raw
      ? (raw as { offerSlug: unknown }).offerSlug
      : null;

  if (typeof offerSlug !== "string") {
    return NextResponse.json(
      { error: "offerSlug is required." },
      { status: 400 },
    );
  }

  const trimmedSlug = offerSlug.trim();
  if (trimmedSlug.length === 0 || trimmedSlug.length > MAX_OFFER_SLUG_LENGTH) {
    return NextResponse.json(
      { error: "offerSlug must be a non-empty string." },
      { status: 400 },
    );
  }

  const result = await trackAssessmentClick(id, trimmedSlug);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status },
    );
  }

  return new Response(null, { status: 204 });
}
