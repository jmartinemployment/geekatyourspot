"use client";

import { RotateCcw } from "lucide-react";

interface RetryButtonProps {
  id?: string;
}

export function RetryButton({
  id,
}: Readonly<RetryButtonProps>): React.JSX.Element {
  return (
    <button
      type="button"
      id={id}
      onClick={() => window.location.reload()}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#023059] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#025e73]"
    >
      <RotateCcw className="h-4 w-4" aria-hidden="true" />
      <span>Try Again</span>
    </button>
  );
}
