export type PeriodType = "one_time" | "weekly" | "monthly" | "custom";
export type AllocationStatus = "within" | "equal" | "exceeding";
export type SpendStatus = "safe" | "warning" | "exceeded";

export interface AllocationSummary {
  budget_amount: number;
  allocated_total: number;
  difference: number;
  percent_allocated: number;
  status: AllocationStatus;
}

export interface Recurrence {
  id: number;
  key: PeriodType;
  name: string;
}

export interface Budget {
  id: number;
  scope: "overall" | "category";
  parent_id: number | null;
  trans_category_id: number | null;
  category: { id: number; name: string } | null;
  name: string;
  amount: number;
  period_type_id: number;
  period_type: PeriodType;
  period_type_name?: string;
  start_date: string;
  end_date: string | null;
  duration_months: number | null;
  status: "upcoming" | "active" | "expired";
  current_window: { start: string; end: string };
  allocations?: Budget[];
  allocation_summary?: AllocationSummary;
}

export interface BudgetPayload {
  scope: "overall" | "category";
  name: string;
  amount: number;
  period_type_id: number;
  start_date: string;
  end_date: string | null;
  duration_months: number | null;
  trans_category_id?: number;
  parent_id?: number | null;
  allocations?: { trans_category_id: number; amount: number }[];
}

export interface BudgetMetrics {
  amount: number;
  spent: number;
  remaining: number;
  percent_used: number;
  planned_daily_rate: number;
  actual_daily_rate: number;
  expected_to_date: number;
  pace: "under" | "on_track" | "over";
  safe_daily_spend: number;
  projected_spend: number;
  projected_percent: number;
  projected_overrun: number;
  status: SpendStatus;
}

export interface CategoryMetrics extends BudgetMetrics {
  budget_id: number;
  category_id: number;
  category_name: string;
}

export interface LiveAlert {
  budget_id: number;
  label: string;
  level: "warning" | "exceeded" | "projected";
  message: string;
}

export interface MonitoringOverview {
  budget: { id: number; name: string; period_type: PeriodType; amount: number };
  window: {
    start: string;
    end: string;
    total_days: number;
    elapsed_days: number;
    remaining_days: number;
  };
  overall: BudgetMetrics;
  categories: CategoryMetrics[];
  unbudgeted_spend: number;
  allocation: AllocationSummary;
  series: { date: string; planned: number; actual: number | null }[];
  alerts: LiveAlert[];
}

export interface StoredAlert {
  id: number;
  budget_id: number;
  level: "warning" | "exceeded" | "projected";
  message: string;
  read_at: string | null;
  created_at: string;
  budget?: { id: number; name: string };
}
