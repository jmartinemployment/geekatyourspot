"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, MailX } from "lucide-react";
import { gtmClickId, gtmLinkIdFromHref } from "@/lib/gtm/link-id";

export interface UnsubscribeCardProps {
  token: string | null;
  isValidToken: boolean;
}

type UnsubscribeStatus = "idle" | "submitting" | "done" | "error";

export function UnsubscribeCard({
  token,
  isValidToken,
}: Readonly<UnsubscribeCardProps>): React.JSX.Element {
  const [status, setStatus] = useState<UnsubscribeStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleUnsubscribe(): Promise<void> {
    if (!token || !isValidToken || status === "submitting") return;

    setStatus("submitting");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/assessment/unsubscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ token }),
      });

      if (!response.ok) {
        let message =
          "We could not process your unsubscribe request. Please try again.";
        try {
          const body = (await response.json()) as { error?: unknown };
          if (typeof body.error === "string" && body.error.trim().length > 0) {
            message = body.error.trim();
          }
        } catch {
          // Ignore non-JSON error body.
        }
        setErrorMessage(message);
        setStatus("error");
        return;
      }

      setStatus("done");
    } catch {
      setErrorMessage(
        "Unable to reach the server right now. Please try again in a moment.",
      );
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-12 sm:px-6">
      <section className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {!token || !isValidToken ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-[#023059]">
              Invalid Unsubscribe Link
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              This unsubscribe link is missing or malformed. Please use the full
              unsubscribe link at the bottom of your AI Readiness Assessment
              email.
            </p>
            <div className="pt-2">
              <Link
                href="/"
                id={gtmLinkIdFromHref("/", "unsubscribe-invalid-home")}
                className="inline-flex items-center justify-center rounded-lg bg-[#023059] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#025e73]"
              >
                Return to Geek @ Your Spot
              </Link>
            </div>
          </div>
        ) : status === "done" ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-[#023059]">
              You&apos;re Unsubscribed
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              You have been removed from our AI Readiness Assessment follow-up
              emails. You won&apos;t receive any further messages from this
              sequence.
            </p>
            <div className="pt-2">
              <Link
                href="/"
                id={gtmLinkIdFromHref("/", "unsubscribe-done-home")}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#023059] transition-colors hover:bg-slate-50"
              >
                Back to Homepage
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#bdf2f2]/60 text-[#023059]">
              <MailX className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-[#023059]">
                Unsubscribe from Assessment Emails
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Click below to immediately stop receiving AI Readiness
                Assessment roadmap tips and follow-up emails from Geek @ Your
                Spot.
              </p>
            </div>

            {status === "error" && errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-red-800"
              >
                {errorMessage}
              </div>
            )}

            <div className="flex flex-col items-center gap-3 pt-1">
              <button
                id={gtmClickId(["assessment", "confirm-unsubscribe"])}
                type="button"
                disabled={status === "submitting"}
                onClick={() => void handleUnsubscribe()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#023059] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#025e73] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {status === "submitting"
                    ? "Unsubscribing…"
                    : "Confirm Unsubscribe"}
                </span>
              </button>

              <Link
                href="/"
                id={gtmLinkIdFromHref("/", "unsubscribe-cancel-home")}
                className="text-xs font-medium text-slate-500 underline-offset-4 hover:text-[#023059] hover:underline"
              >
                Cancel and return home
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
