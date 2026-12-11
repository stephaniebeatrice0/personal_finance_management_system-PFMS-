"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  Flex,
  Grid,
  Heading,
  Text,
} from "@radix-ui/themes";
import { useDispatch, useSelector } from "react-redux";
import { deleteBudgetThunk, fetchBudgetsThunk } from "@/store/budgets/thunk";
import { BudgetForm } from "@/components/budgets/budget-form";
import { AllocationSummary } from "@/components/budgets/allocation-summary";
import { money, periodSummary } from "@/lib/budget-utils";
import type { Budget } from "@/types/budget";
import type { AppDispatch, RootState } from "@/store";
import { getTransactionCategories } from "@/store/parameters/transaction-categories/thunk";

const STATUS_COLOR = {
  active: "green",
  upcoming: "blue",
  expired: "gray",
} as const;

function BudgetCard({
  b,
  onEdit,
  onDelete,
}: {
  b: Budget;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Card size="3">
      <Flex direction="column" gap="3">
        <Flex justify="between" align="start" gap="3">
          <Flex direction="column" gap="1">
            <Flex gap="2" align="center">
              <Heading size="4">{b.category?.name ?? b.name}</Heading>
              <Badge color={STATUS_COLOR[b.status]}>{b.status}</Badge>
            </Flex>
            <Text size="1" color="gray">
              {periodSummary(b)}
            </Text>
          </Flex>
          <Text size="5" weight="bold">
            {money(b.amount)}
          </Text>
        </Flex>

        {b.scope === "overall" &&
          b.allocation_summary &&
          (b.allocations?.length ?? 0) > 0 && (
            <>
              <AllocationSummary
                total={b.amount}
                allocated={b.allocation_summary.allocated_total}
              />
              <Flex direction="column" gap="1">
                {b.allocations!.map((a) => (
                  <Flex key={a.id} justify="between">
                    <Text size="2">{a.category?.name ?? a.name}</Text>
                    <Text size="2" color="gray">
                      {money(a.amount)}
                    </Text>
                  </Flex>
                ))}
              </Flex>
            </>
          )}

        <Flex gap="2" justify="end">
          <Button size="1" variant="soft" onClick={onEdit}>
            Edit
          </Button>
          <Button size="1" variant="soft" color="red" onClick={onDelete}>
            Delete
          </Button>
        </Flex>
      </Flex>
    </Card>
  );
}

export function BudgetManager() {
  const dispatch = useDispatch<AppDispatch>();
  const { budgets, loading, error } = useSelector((s: RootState) => s.budget);

  const overall = useMemo(
    () => budgets.filter((b: Budget) => b.scope === "overall"),
    [budgets],
  );
  const standalone = useMemo(
    () => budgets.filter((b: Budget) => b.scope !== "overall"),
    [budgets],
  );

  const categories = useSelector(
    (s: RootState) => s.transactionCategory.transactionCategories,
  );

  const [form, setForm] = useState<{ open: boolean; budget: Budget | null }>({
    open: false,
    budget: null,
  });
  const [toDelete, setToDelete] = useState<Budget | null>(null);

  useEffect(() => {
    dispatch(fetchBudgetsThunk());
    dispatch(getTransactionCategories());
  }, [dispatch]);

  return (
    <Flex direction="column" gap="5">
      <Flex justify="between" align="center" wrap="wrap" gap="3">
        <Flex direction="column">
          <Heading size="7">Budget Management</Heading>
          <Text color="gray">
            Set overall budgets and divide them across your spending categories.
          </Text>
        </Flex>
        <Button size="3" onClick={() => setForm({ open: true, budget: null })}>
          + New budget
        </Button>
      </Flex>

      {error && <Text color="red">{error}</Text>}
      {loading && overall.length === 0 && (
        <Text color="gray">Loading budgets…</Text>
      )}

      <Flex direction="column" gap="3">
        <Heading size="4">Overall budgets</Heading>
        {!loading && overall.length === 0 && (
          <Card>
            <Text color="gray">
              No budgets yet. Create your first overall budget to get started.
            </Text>
          </Card>
        )}
        <Grid columns={{ initial: "1", lg: "2" }} gap="4">
          {overall.map((b: any) => (
            <BudgetCard
              key={b.id}
              b={b}
              onEdit={() => setForm({ open: true, budget: b })}
              onDelete={() => setToDelete(b)}
            />
          ))}
        </Grid>
      </Flex>

      {standalone.length > 0 && (
        <Flex direction="column" gap="3">
          <Heading size="4">Standalone category budgets</Heading>
          <Grid columns={{ initial: "1", lg: "2" }} gap="4">
            {standalone.map((b: any) => (
              <BudgetCard
                key={b.id}
                b={b}
                onEdit={() => setForm({ open: true, budget: b })}
                onDelete={() => setToDelete(b)}
              />
            ))}
          </Grid>
        </Flex>
      )}

      {form.open && (
        <BudgetForm
          budget={form.budget}
          categories={categories}
          overallBudgets={overall}
          onClose={() => setForm({ open: false, budget: null })}
        />
      )}

      <AlertDialog.Root
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
      >
        <AlertDialog.Content maxWidth="420px">
          <AlertDialog.Title>Delete budget?</AlertDialog.Title>
          <AlertDialog.Description>
            “{toDelete?.name}”{" "}
            {toDelete?.scope === "overall" && "and its category budgets "}will
            be removed. Your transactions are not affected.
          </AlertDialog.Description>
          <Flex gap="3" mt="4" justify="end">
            <AlertDialog.Cancel>
              <Button variant="soft" color="gray">
                Cancel
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Button
                color="red"
                onClick={() =>
                  toDelete && dispatch(deleteBudgetThunk(toDelete.id))
                }
              >
                Delete
              </Button>
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </Flex>
  );
}
