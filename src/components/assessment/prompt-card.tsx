"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import type { PromptTemplateRecord } from "@/lib/assessment/types";
import { gtmClickId } from "@/lib/gtm/link-id";
import { cn } from "@/lib/utils";

export interface PromptCardProps {
  prompt: PromptTemplateRecord;
  index: number;
  compact?: boolean;
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback.
    }
  }

  if (typeof document === "undefined") return false;

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function PromptCard({
  prompt,
  index,
  compact = false,
}: Readonly<PromptCardProps>): React.JSX.Element {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async () => {
    const ok = await copyTextWithFallback(prompt.promptText);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    if (ok) {
      setCopied(true);
      setCopyError(false);
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 2200);
    } else {
      setCopied(false);
      setCopyError(true);
      resetTimerRef.current = window.setTimeout(() => {
        setCopyError(false);
        resetTimerRef.current = null;
      }, 3000);
    }
  }, [prompt.promptText]);

  return (
    <article
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md",
        compact ? "p-4 sm:p-5" : "p-5 sm:p-6",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <span className="inline-flex items-center rounded-full bg-[#bdf2f2]/60 px-2.5 py-0.5 text-xs font-semibold text-[#023059]">
            Quick Win #{index + 1}
          </span>
          <h3 className="text-base font-bold text-[#023059] sm:text-lg">
            {prompt.title}
          </h3>
        </div>

        <button
          id={gtmClickId(["assessment", "copy-prompt", prompt.slug])}
          type="button"
          onClick={() => void handleCopy()}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#025e73] sm:text-sm",
            copied
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-[#025e73] bg-[#025e73] text-white hover:bg-[#023059]",
          )}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Prompt</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4">
        <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-800">
          {prompt.promptText}
        </pre>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <p className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles
            className="h-3.5 w-3.5 shrink-0 text-[#025e73]"
            aria-hidden="true"
          />
          <span>{prompt.recommendedToolHint}</span>
        </p>
        <span className="sr-only" aria-live="polite">
          {copied
            ? `Copied prompt ${prompt.title} to clipboard.`
            : copyError
              ? "Could not copy automatically. Please select and copy the text above."
              : ""}
        </span>
        {copyError && (
          <span className="font-medium text-amber-700">
            Select and copy the prompt text above.
          </span>
        )}
      </div>
    </article>
  );
}
