import { NextResponse } from "next/server";
import { getAssessment } from "@/lib/assessment/geek-api-client";
import { isUuid } from "@/lib/visitors/visitor-events";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(
  _request: Request,
  context: RouteContext,
): Promise<Response> {
  const { id } = await context.params;
  if (!isUuid(id)) {
    return NextResponse.json(
      { error: "Invalid assessment ID." },
      { status: 400 },
    );
  }

  const result = await getAssessment(id);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}
