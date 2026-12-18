/**
 * Per-platform rubric landing pages, the same idea as /assessment/[channel]: each social post
 * links to its own address so visits can be told apart by platform. The Google Business Profile
 * page lives at /rubric/google.
 */
export const RUBRIC_PLATFORMS = ["instagram", "facebook", "linkedin", "google"] as const;

export type RubricPlatform = (typeof RUBRIC_PLATFORMS)[number];

export function isRubricPlatform(value: unknown): value is RubricPlatform {
  return typeof value === "string" && (RUBRIC_PLATFORMS as readonly string[]).includes(value);
}

export const RUBRIC_PDF_PATH = "/ai-classification-rubric.pdf";
