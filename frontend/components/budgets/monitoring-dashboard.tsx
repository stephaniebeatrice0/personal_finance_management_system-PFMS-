"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  Callout,
  Card,
  Flex,
  Grid,
  Heading,
  Progress,
  Select,
  Text,
} from "@radix-ui/themes";
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBudgetAlerts,
  fetchBudgetsThunk,
  fetchOverview,
  markAlertRead,
} from "@/store/budgets/thunk";
import { PiggyBank } from "@/components/budgets/piggy-bank";
import { fmtDate, money, STATUS_COLOR } from "@/lib/budget-utils";
import type { Budget, BudgetMetrics } from "@/types/budget";
import { AppDispatch, RootState } from "@/store";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
);

const REFRESH_MS = 60_000;

const LEVEL_COLOR = {
  warning: "amber",
  exceeded: "red",
  projected: "orange",
} as const;

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card>
      <Flex direction="column" gap="1">
        <Text size="1" color="gray" weight="medium">
          {label}
        </Text>
        <Text size="5" weight="bold">
          {value}
        </Text>
        {hint && (
          <Text size="1" color="gray">
            {hint}
          </Text>
        )}
      </Flex>
    </Card>
  );
}

const PACE_TEXT = {
  under: "Below planned pace",
  on_track: "On planned pace",
  over: "Above planned pace",
};

function projectionText(m: BudgetMetrics) {
  if (m.spent === 0)
    return "No spending recorded yet, so there is nothing to project.";
  const diff = Math.abs(m.amount - m.projected_spend);
  return m.projected_spend > m.amount
    ? `At this pace you'll spend ${money(m.projected_spend)}, which is ${money(diff)} over budget.`
    : `At this pace you'll spend ${money(m.projected_spend)}, leaving ${money(diff)} unspent.`;
}

export function MonitoringDashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    budgets: allBudgets,
    budgetOverviewItem: overview,
    alerts,
    overviewLoading,
  } = useSelector((s: RootState) => s.budget);
  const budgets = useMemo(
    () => allBudgets.filter((b: Budget) => b.scope === "overall"),
    [allBudgets],
  );
  const [budgetId, setBudgetId] = useState("");

  useEffect(() => {
    dispatch(fetchBudgetsThunk());
  }, [dispatch]);

  // near real-time: poll, and refresh when the tab regains focus
 useEffect(() => {
    const load = () => {
      dispatch(fetchOverview(budgetId ? Number(budgetId) : undefined));
      dispatch(fetchBudgetAlerts());
    };
    load();
    const timer = setInterval(load, REFRESH_MS);
    window.addEventListener("focus", load);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", load);
    };
  }, [dispatch, budgetId]);

  if (!overview) {
    return (
      <Flex direction="column" gap="3">
        <Heading size="7">Budget Monitoring</Heading>
        <Card>
          <Text color="gray">
            {overviewLoading
              ? "Loading…"
              : "No budget to monitor yet. Create one under Budget Management."}
          </Text>
        </Card>
      </Flex>
    );
  }

  const { overall: o, window: w, categories, series } = overview;
  const unread = alerts.filter((a) => !a.read_at);

  const chartData = {
    labels: series.map((p) => fmtDate(p.date)),
    datasets: [
      {
        label: "Planned",
        data: series.map((p) => p.planned),
        borderColor: "#8a8f98",
        borderDash: [6, 6],
        pointRadius: 0,
        tension: 0.2,
      },
      {
        label: "Actual",
        data: series.map((p) => p.actual),
        borderColor:
          o.status === "exceeded"
            ? "#e5484d"
            : o.status === "warning"
              ? "#f5a524"
              : "#30a46c",
        backgroundColor: "rgba(48,164,108,0.10)",
        fill: true,
        pointRadius: 0,
        tension: 0.2,
        spanGaps: false,
      },
    ],
  };

  return (
    <Flex direction="column" gap="5">
      <Flex justify="between" align="end" wrap="wrap" gap="3">
        <Flex direction="column">
          <Heading size="7">Budget Monitoring</Heading>
          <Text color="gray">
            {fmtDate(w.start)} – {fmtDate(w.end)} · day {w.elapsed_days} of{" "}
            {w.total_days} · {w.remaining_days} days left
          </Text>
        </Flex>
        <Select.Root
          value={budgetId || String(overview.budget.id)}
          onValueChange={setBudgetId}
        >
          <Select.Trigger />
          <Select.Content>
            {budgets.map((b) => (
              <Select.Item key={b.id} value={String(b.id)}>
                {b.name}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>
      </Flex>

      {/* live alerts */}
      {overview.alerts.length > 0 && (
        <Flex direction="column" gap="2">
          {overview.alerts.map((a) => (
            <Callout.Root
              key={`${a.budget_id}-${a.level}`}
              color={LEVEL_COLOR[a.level]}
              role="alert"
            >
              <Callout.Text>{a.message}</Callout.Text>
            </Callout.Root>
          ))}
        </Flex>
      )}

      <Grid columns={{ initial: "1", md: "5" }} gap="4">
        <Card size="3" style={{ gridColumn: "span 2" }}>
          <Flex direction="column" gap="3" align="center">
            <Flex gap="2" align="center">
              <Heading size="4">{overview.budget.name}</Heading>
              <Badge color={STATUS_COLOR[o.status]}>
                {o.percent_used}% used
              </Badge>
            </Flex>
            <PiggyBank
              percentUsed={o.percent_used}
              remaining={o.remaining}
              total={o.amount}
              status={o.status}
            />
          </Flex>
        </Card>

        <Flex direction="column" gap="4" style={{ gridColumn: "span 3" }}>
          <Grid columns={{ initial: "2", sm: "4" }} gap="3">
            <Stat label="Budget" value={money(o.amount)} />
            <Stat
              label="Spent"
              value={money(o.spent)}
              hint={`${o.percent_used}% utilised`}
            />
            <Stat label="Remaining" value={money(o.remaining)} />
            <Stat
              label="Safe to spend / day"
              value={money(o.safe_daily_spend)}
              hint="to stay within budget"
            />
          </Grid>

          <Card>
            <Flex direction="column" gap="3">
              <Heading size="3">Spending rate</Heading>
              <Grid columns="2" gap="3">
                <Flex direction="column">
                  <Text size="1" color="gray">
                    Proposed per day
                  </Text>
                  <Text size="4" weight="bold">
                    {money(o.planned_daily_rate)}
                  </Text>
                </Flex>
                <Flex direction="column">
                  <Text size="1" color="gray">
                    Actual per day
                  </Text>
                  <Text size="4" weight="bold">
                    {money(o.actual_daily_rate)}
                  </Text>
                </Flex>
              </Grid>
              <Badge
                color={
                  o.pace === "over"
                    ? "red"
                    : o.pace === "under"
                      ? "green"
                      : "blue"
                }
                style={{ width: "fit-content" }}
              >
                {PACE_TEXT[o.pace]}
              </Badge>
              <Text
                size="2"
                color={o.projected_overrun > 0 ? "red" : undefined}
              >
                {projectionText(o)}
              </Text>
              <Progress
                value={Math.min(100, o.projected_percent)}
                color={o.projected_overrun > 0 ? "red" : "green"}
              />
              <Text size="1" color="gray">
                Projected: {o.projected_percent}% of budget by {fmtDate(w.end)}
              </Text>
            </Flex>
          </Card>
        </Flex>
      </Grid>

      <Card size="3">
        <Heading size="3" mb="3">
          Planned vs actual spending
        </Heading>
        <div style={{ height: 280 }}>
          <Line
            data={chartData}
            options={{
              maintainAspectRatio: false,
              interaction: { mode: "index", intersect: false },
              plugins: { legend: { position: "bottom" } },
              scales: {
                x: { ticks: { maxTicksLimit: 8 } },
                y: { ticks: { callback: (v) => money(Number(v)) } },
              },
            }}
          />
        </div>
      </Card>

      <Card size="3">
        <Flex direction="column" gap="4">
          <Flex justify="between" align="center">
            <Heading size="3">Category budgets</Heading>
            {categories.length > 0 && (
              <Text size="1" color="gray">
                Allocated {money(overview.allocation.allocated_total)} of{" "}
                {money(overview.allocation.budget_amount)}
              </Text>
            )}
          </Flex>

          {categories.length === 0 && (
            <Text color="gray">
              No category allocations. Add them in Budget Management to track
              each category.
            </Text>
          )}

          {categories.map((c) => (
            <Flex key={c.budget_id} direction="column" gap="1">
              <Flex justify="between" align="center">
                <Flex gap="2" align="center">
                  <Text weight="medium">{c.category_name}</Text>
                  {c.status !== "safe" && (
                    <Badge color={STATUS_COLOR[c.status]} size="1">
                      {c.status === "exceeded" ? "Over limit" : "Near limit"}
                    </Badge>
                  )}
                  {c.status === "safe" && c.projected_overrun > 0 && (
                    <Badge color="orange" size="1">
                      Projected to exceed
                    </Badge>
                  )}
                </Flex>
                <Text size="2" color="gray">
                  {money(c.spent)} / {money(c.amount)}
                </Text>
              </Flex>
              <Progress
                value={Math.min(100, c.percent_used)}
                color={STATUS_COLOR[c.status]}
              />
              <Text size="1" color="gray">
                {c.remaining >= 0
                  ? `${money(c.remaining)} left`
                  : `${money(-c.remaining)} over`}{" "}
                · {c.percent_used}% used · projected {money(c.projected_spend)}
              </Text>
            </Flex>
          ))}

          {overview.unbudgeted_spend > 0 && (
            <Text size="2" color="gray">
              {money(overview.unbudgeted_spend)} was spent in categories without
              a budget.
            </Text>
          )}
        </Flex>
      </Card>

      {alerts.length > 0 && (
        <Card size="3">
          <Heading size="3" mb="3">
            Notifications{" "}
            {unread.length > 0 && <Badge color="red">{unread.length}</Badge>}
          </Heading>
          <Flex direction="column" gap="2">
            {alerts.slice(0, 8).map((a) => (
              <Flex
                key={a.id}
                justify="between"
                align="center"
                gap="3"
                style={{ opacity: a.read_at ? 0.55 : 1 }}
              >
                <Flex gap="2" align="center">
                  <Badge color={LEVEL_COLOR[a.level]} size="1">
                    {a.level}
                  </Badge>
                  <Text size="2">{a.message}</Text>
                </Flex>
                {!a.read_at && (
                  <Button
                    size="1"
                    variant="ghost"
                    onClick={() => dispatch(markAlertRead(a.id))}
                  >
                    Dismiss
                  </Button>
                )}
              </Flex>
            ))}
          </Flex>
        </Card>
      )}
    </Flex>
  );
}
