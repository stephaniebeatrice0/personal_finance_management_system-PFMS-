"use client";

import BounceLoader from "react-spinners/BounceLoader";

export function PageLoader({
  compact = false,
  label = "Loading...",
}: {
  compact?: boolean;
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-col items-center justify-center gap-4 ${
        compact ? "py-10" : ""
      }`}
    >
      <BounceLoader
        color="var(--accent-9)"
        size={compact ? 70 : 120}
        speedMultiplier={1}
        aria-label="Loading"
      />
      <span className="text-[15px] font-medium text-black/70">{label}</span>
    </div>
  );
}
