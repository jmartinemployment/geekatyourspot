import "server-only";

import { isUuid } from "@/lib/visitors/visitor-events";
import type {
  AssessmentResultResponse,
  CaptureEmailResponse,
  CreateAssessmentRequest,
  UnsubscribeResponse,
} from "@/lib/assessment/types";

/**
 * Server-only client for GeekAPI's `/api/assessment/*` routes.
 * Authenticates with `GEEK_BACKEND_API_KEY` (`x-api-key`) and never logs
 * visitor email addresses, request/response bodies, or API keys.
 */
const TIMEOUT_MS = 10_000;

export type GeekApiResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: string };

interface Target {
  url: string;
  key: string;
}

export function isAssessmentApiConfigured(): boolean {
  return target("/") !== null;
}

function target(path: string): Target | null {
  const base = process.env.GEEK_API_URL?.trim().replace(/\/+$/, "");
  const key = process.env.GEEK_BACKEND_API_KEY?.trim();
  if (!base || !key) return null;
  return { url: `${base}${path}`, key };
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const json: unknown = await response.json();
    if (
      typeof json === "object" &&
      json !== null &&
      "error" in json &&
      typeof (json as { error: unknown }).error === "string"
    ) {
      const msg = (json as { error: string }).error.trim();
      if (msg.length > 0) return msg;
    }
  } catch {
    // Non-JSON error body; fall back to generic status message.
  }

  if (response.status === 404) return "Assessment submission not found.";
  if (response.status === 400) return "Invalid assessment request.";
  return "Assessment service is temporarily unavailable.";
}

async function requestJson<T>(
  routeLabel: string,
  method: "GET" | "POST" | "PATCH",
  path: string,
  body?: unknown,
): Promise<GeekApiResult<T>> {
  const to = target(path);
  if (!to) {
    console.error(`[assessment] ${routeLabel} not configured`);
    return {
      ok: false,
      status: 503,
      error: "Assessment service is not configured.",
    };
  }

  let response: Response;
  try {
    response = await fetch(to.url, {
      method,
      headers: {
        ...(body !== undefined ? { "content-type": "application/json" } : {}),
        "x-api-key": to.key,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    console.error(`[assessment] ${routeLabel} unreachable`);
    return {
      ok: false,
      status: 503,
      error: "Assessment service is temporarily unavailable.",
    };
  }

  if (!response.ok) {
    console.error(`[assessment] ${routeLabel} failed with status ${response.status}`);
    if (response.status === 400 || response.status === 404) {
      const error = await parseErrorMessage(response);
      return {
        ok: false,
        status: response.status,
        error,
      };
    }

    return {
      ok: false,
      status: 503,
      error: "Assessment service is temporarily unavailable.",
    };
  }

  if (response.status === 204) {
    return { ok: true, status: 204, data: null as T };
  }

  try {
    const data = (await response.json()) as T;
    return { ok: true, status: response.status, data };
  } catch {
    console.error(`[assessment] ${routeLabel} returned invalid JSON`);
    return {
      ok: false,
      status: 502,
      error: "Assessment service returned an unexpected response.",
    };
  }
}

export function createAssessment(
  payload: CreateAssessmentRequest,
): Promise<GeekApiResult<AssessmentResultResponse>> {
  return requestJson<AssessmentResultResponse>(
    "create",
    "POST",
    "/api/assessment",
    payload,
  );
}

export function getAssessment(
  id: string,
): Promise<GeekApiResult<AssessmentResultResponse>> {
  if (!isUuid(id)) {
    return Promise.resolve({
      ok: false,
      status: 400,
      error: "Invalid assessment ID.",
    });
  }

  return requestJson<AssessmentResultResponse>(
    "get",
    "GET",
    `/api/assessment/${encodeURIComponent(id)}`,
  );
}

export function trackAssessmentClick(
  id: string,
  offerSlug: string,
): Promise<GeekApiResult<null>> {
  if (!isUuid(id)) {
    return Promise.resolve({
      ok: false,
      status: 400,
      error: "Invalid assessment ID.",
    });
  }

  const trimmedSlug = offerSlug.trim();
  if (!trimmedSlug) {
    return Promise.resolve({
      ok: false,
      status: 400,
      error: "offerSlug is required.",
    });
  }

  return requestJson<null>(
    "track-click",
    "POST",
    `/api/assessment/${encodeURIComponent(id)}/track-click`,
    { offerSlug: trimmedSlug },
  );
}

export function attachAssessmentEmail(
  id: string,
  email: string,
): Promise<GeekApiResult<CaptureEmailResponse>> {
  if (!isUuid(id)) {
    return Promise.resolve({
      ok: false,
      status: 400,
      error: "Invalid assessment ID.",
    });
  }

  const trimmedEmail = email.trim();
  if (!trimmedEmail) {
    return Promise.resolve({
      ok: false,
      status: 400,
      error: "A valid email address is required.",
    });
  }

  return requestJson<CaptureEmailResponse>(
    "capture-email",
    "PATCH",
    `/api/assessment/${encodeURIComponent(id)}/email`,
    { email: trimmedEmail },
  );
}

export function unsubscribeAssessment(
  token: string,
): Promise<GeekApiResult<UnsubscribeResponse>> {
  if (!isUuid(token)) {
    return Promise.resolve({
      ok: false,
      status: 400,
      error: "A valid unsubscribe token is required.",
    });
  }

  return requestJson<UnsubscribeResponse>(
    "unsubscribe",
    "POST",
    "/api/assessment/unsubscribe",
    { token },
  );
}

export const geekApiClient = {
  isConfigured: isAssessmentApiConfigured,
  createAssessment,
  getAssessment,
  trackAssessmentClick,
  attachAssessmentEmail,
  unsubscribeAssessment,
};
