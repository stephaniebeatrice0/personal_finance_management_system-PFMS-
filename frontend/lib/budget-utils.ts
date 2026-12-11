import type { Budget, PeriodType } from "@/types/budget";

export const money = (n: number) =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(n);

export const PERIOD_LABELS: Record<PeriodType, string> = {
  one_time: "One-time",
  weekly: "Weekly",
  monthly: "Monthly (recurring)",
  custom: "Custom duration",
};

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const periodSummary = (b: Budget) =>
  `${PERIOD_LABELS[b.period_type]} · ${fmtDate(b.current_window.start)} – ${fmtDate(b.current_window.end)}`;

export const STATUS_COLOR = {
  safe: "green",
  warning: "amber",
  exceeded: "red",
} as const;
