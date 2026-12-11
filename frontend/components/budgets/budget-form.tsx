"use client";

import { useMemo, useState } from "react";
import {
  Button,
  Callout,
  Dialog,
  Flex,
  IconButton,
  SegmentedControl,
  Select,
  Text,
  TextField,
} from "@radix-ui/themes";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import type { AppDispatch, RootState } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { fetchBudgetsThunk, addBudgetThunk } from "@/store/budgets/thunk";
import { AllocationSummary } from "@/components/budgets/allocation-summary";
import type { Budget, BudgetPayload, PeriodType } from "@/types/budget";

type Category = { id: number; name: string };
type Row = { key: string; category_id: string; amount: string };

const NONE = "none";
const uid = () => Math.random().toString(36).slice(2);

export function BudgetForm({
  budget,
  categories,
  overallBudgets,
  onClose,
}: {
  budget: Budget | null;
  categories: Category[];
  overallBudgets: Budget[];
  onClose: () => void;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const editing = !!budget;

  const [scope, setScope] = useState<"overall" | "category">(
    budget?.scope ?? "overall",
  );
  const [name, setName] = useState(budget?.name ?? "");
  const [amount, setAmount] = useState(budget ? String(budget.amount) : "");
  const [period, setPeriod] = useState<PeriodType>(
    budget?.period_type ?? "monthly",
  );
  const [start, setStart] = useState(
    budget?.start_date ?? new Date().toISOString().slice(0, 10),
  );
  const [end, setEnd] = useState(budget?.end_date ?? "");
  const [months, setMonths] = useState(
    budget?.duration_months ? String(budget.duration_months) : "",
  );
  const [endMode, setEndMode] = useState<"date" | "months">(
    budget?.duration_months ? "months" : "date",
  );
  const [categoryId, setCategoryId] = useState(
    budget?.category_id ? String(budget.category_id) : "",
  );
  const [parentId, setParentId] = useState(
    budget?.parent_id ? String(budget.parent_id) : NONE,
  );
  const [rows, setRows] = useState<Row[]>(
    (budget?.allocations ?? []).map((a) => ({
      key: uid(),
      category_id: String(a.category_id),
      amount: String(a.amount),
    })),
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const total = Number(amount) || 0;
  const allocated = useMemo(
    () => rows.reduce((sum, r) => sum + (Number(r.amount) || 0), 0),
    [rows],
  );
  const usedCategories = new Set(rows.map((r) => r.category_id));
  const inheritsPeriod = scope === "category" && parentId !== NONE;

  const setRow = (key: string, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));

  const submit = async () => {
    setError(null);
    const payload: BudgetPayload = {
      scope,
      name: name.trim(),
      amount: total,
      period_type: period,
      start_date: start,
      end_date:
        period === "custom" && endMode === "months" ? null : end || null,
      duration_months:
        period === "custom" && endMode === "months"
          ? Number(months) || null
          : null,
      ...(scope === "category"
        ? {
            category_id: Number(categoryId),
            parent_id: parentId === NONE ? null : Number(parentId),
          }
        : {
            allocations: rows
              .filter((r) => r.category_id && Number(r.amount) > 0)
              .map((r) => ({
                category_id: Number(r.category_id),
                amount: Number(r.amount),
              })),
          }),
    };

    setSaving(true);
    const res = await dispatch(addBudgetThunk({ id: budget?.id, payload }));
    setSaving(false);

    if (addBudgetThunk.fulfilled.match(res)) {
      dispatch(fetchBudgetsThunk());
      onClose();
    } else {
      setError((res.payload as string) ?? "Could not save budget");
    }
  };

  return (
    <Dialog.Root open onOpenChange={(o) => !o && onClose()}>
      <Dialog.Content maxWidth="640px">
        <Dialog.Title>{editing ? "Edit budget" : "New budget"}</Dialog.Title>

        <Flex direction="column" gap="4" mt="3">
          {!editing && (
            <SegmentedControl.Root
              value={scope}
              onValueChange={(v) => setScope(v as any)}
            >
              <SegmentedControl.Item value="overall">
                Overall budget
              </SegmentedControl.Item>
              <SegmentedControl.Item value="category">
                Category budget
              </SegmentedControl.Item>
            </SegmentedControl.Root>
          )}

          <Flex gap="3" wrap="wrap">
            <label style={{ flex: 2, minWidth: 200 }}>
              <Text size="2" weight="medium">
                Name
              </Text>
              <TextField.Root
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  scope === "overall"
                    ? "e.g. December spending"
                    : "e.g. Groceries"
                }
              />
            </label>
            <label style={{ flex: 1, minWidth: 140 }}>
              <Text size="2" weight="medium">
                Amount (KES)
              </Text>
              <TextField.Root
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </label>
          </Flex>

          {scope === "category" && (
            <Flex gap="3" wrap="wrap">
              <label style={{ flex: 1, minWidth: 180 }}>
                <Text size="2" weight="medium">
                  Category
                </Text>
                <Select.Root value={categoryId} onValueChange={setCategoryId}>
                  <Select.Trigger
                    style={{ width: "100%" }}
                    placeholder="Choose category"
                  />
                  <Select.Content>
                    {categories.map((c) => (
                      <Select.Item key={c.id} value={String(c.id)}>
                        {c.name}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Root>
              </label>
              <label style={{ flex: 1, minWidth: 180 }}>
                <Text size="2" weight="medium">
                  Part of overall budget
                </Text>
                <Select.Root value={parentId} onValueChange={setParentId}>
                  <Select.Trigger style={{ width: "100%" }} />
                  <Select.Content>
                    <Select.Item value={NONE}>None (standalone)</Select.Item>
                    {overallBudgets.map((o) => (
                      <Select.Item key={o.id} value={String(o.id)}>
                        {o.name}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Root>
              </label>
            </Flex>
          )}

          {inheritsPeriod ? (
            <Callout.Root color="blue" size="1">
              <Callout.Text>
                This category budget uses the same period as its overall budget.
              </Callout.Text>
            </Callout.Root>
          ) : (
            <>
              <Flex direction="column" gap="1">
                <Text size="2" weight="medium">
                  Budget period
                </Text>
                <SegmentedControl.Root
                  value={period}
                  onValueChange={(v) => setPeriod(v as PeriodType)}
                >
                  <SegmentedControl.Item value="monthly">
                    Monthly
                  </SegmentedControl.Item>
                  <SegmentedControl.Item value="weekly">
                    Weekly
                  </SegmentedControl.Item>
                  <SegmentedControl.Item value="one_time">
                    One-time
                  </SegmentedControl.Item>
                  <SegmentedControl.Item value="custom">
                    Custom
                  </SegmentedControl.Item>
                </SegmentedControl.Root>
                <Text size="1" color="gray">
                  {period === "monthly" &&
                    "Repeats every month from the start date."}
                  {period === "weekly" &&
                    "Repeats every 7 days from the start date."}
                  {period === "one_time" &&
                    "Applies once. Leave the end date empty to use the end of that month."}
                  {period === "custom" &&
                    "Set an end date or a number of months."}
                </Text>
              </Flex>

              <Flex gap="3" wrap="wrap" align="end">
                <label>
                  <Text size="2" weight="medium">
                    Start date
                  </Text>
                  <TextField.Root
                    type="date"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                  />
                </label>

                {period === "custom" && (
                  <SegmentedControl.Root
                    size="1"
                    value={endMode}
                    onValueChange={(v) => setEndMode(v as any)}
                  >
                    <SegmentedControl.Item value="date">
                      End date
                    </SegmentedControl.Item>
                    <SegmentedControl.Item value="months">
                      Months
                    </SegmentedControl.Item>
                  </SegmentedControl.Root>
                )}

                {period === "custom" && endMode === "months" ? (
                  <label>
                    <Text size="2" weight="medium">
                      Number of months
                    </Text>
                    <TextField.Root
                      type="number"
                      min={1}
                      max={60}
                      value={months}
                      onChange={(e) => setMonths(e.target.value)}
                    />
                  </label>
                ) : (
                  <label>
                    <Text size="2" weight="medium">
                      {period === "monthly" || period === "weekly"
                        ? "Stop repeating on (optional)"
                        : "End date"}
                    </Text>
                    <TextField.Root
                      type="date"
                      value={end}
                      onChange={(e) => setEnd(e.target.value)}
                    />
                  </label>
                )}
              </Flex>
            </>
          )}

          {scope === "overall" && (
            <Flex direction="column" gap="2">
              <Flex justify="between" align="center">
                <Text size="2" weight="medium">
                  Category allocations
                </Text>
                <Button
                  size="1"
                  variant="soft"
                  onClick={() =>
                    setRows((r) => [
                      ...r,
                      { key: uid(), category_id: "", amount: "" },
                    ])
                  }
                >
                  + Add category
                </Button>
              </Flex>

              {rows.map((r) => (
                <Flex key={r.key} gap="2" align="center">
                  <Select.Root
                    value={r.category_id}
                    onValueChange={(v) => setRow(r.key, { category_id: v })}
                  >
                    <Select.Trigger
                      style={{ flex: 2 }}
                      placeholder="Category"
                    />
                    <Select.Content>
                      {categories
                        .filter(
                          (c) =>
                            !usedCategories.has(String(c.id)) ||
                            String(c.id) === r.category_id,
                        )
                        .map((c) => (
                          <Select.Item key={c.id} value={String(c.id)}>
                            {c.name}
                          </Select.Item>
                        ))}
                    </Select.Content>
                  </Select.Root>
                  <TextField.Root
                    style={{ flex: 1 }}
                    type="number"
                    min={0}
                    placeholder="Amount"
                    value={r.amount}
                    onChange={(e) => setRow(r.key, { amount: e.target.value })}
                  />
                  <IconButton
                    variant="ghost"
                    color="gray"
                    aria-label="Remove category"
                    onClick={() =>
                      setRows((rs) => rs.filter((x) => x.key !== r.key))
                    }
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={16} />
                  </IconButton>
                </Flex>
              ))}

              {rows.length > 0 && (
                <AllocationSummary total={total} allocated={allocated} />
              )}
            </Flex>
          )}

          {error && (
            <Callout.Root color="red" size="1">
              <Callout.Text>{error}</Callout.Text>
            </Callout.Root>
          )}
        </Flex>

        <Flex gap="3" mt="5" justify="end">
          <Button variant="soft" color="gray" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} loading={saving}>
            {editing ? "Save changes" : "Create budget"}
          </Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}
