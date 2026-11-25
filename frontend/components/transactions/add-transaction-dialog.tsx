"use client";

import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  AlertDialog,
  Button,
  Dialog,
  SegmentedControl,
  Select,
  Text,
  TextField,
} from "@radix-ui/themes";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon } from "@hugeicons/core-free-icons";

// Paths follow your store/ folder layout
import type { AppDispatch, RootState } from "@/store";
import type { Transactions } from "@/store/transactions/transactionSlice";
import {
  getMoneyTransactions,
  addTransaction,
  editTransaction,
  deleteMoneyTransaction,
  fetchTransactionById,
} from "@/store/transactions/thunk";
import { getTransactionTypes } from "@/store/parameters/transaction-types/thunk";
import { getTransactionCategories } from "@/store/parameters/transaction-categories/thunk";
import { fetchAllCurrencies } from "@/store/parameters/currencies/thunk";

type TransactionRecord = Transactions & { currency?: number | string };

const today = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(
    new Date(),
  );

function FieldError({ message }: { message?: string }) {
  return message ? (
    <Text as="p" size="1" color="red" className="mt-1">
      {message}
    </Text>
  ) : null;
}

interface Props {
  transaction?: Transactions;
  trigger?: ReactNode;
}

export function AddTransactionDialog({ transaction, trigger }: Props) {
  const isEdit = Boolean(transaction);
  const dispatch = useDispatch<AppDispatch>();

  // Lookup data from redux
  const types = useSelector(
    (s: RootState) => s.transactionType.transactionTypes,
  );
  const categories = useSelector(
    (s: RootState) => s.transactionCategory.transactionCategories,
  );
  const currencies = useSelector((s: RootState) => s.currency.currencies);
  const selected = useSelector(
    (s: RootState) => s.transaction.selectedTransaction,
  ) as TransactionRecord | null;

  const [open, setOpen] = useState(false);
  const [typeId, setTypeId] = useState("");
  const [category, setCategory] = useState("");
  const [currencyId, setCurrencyId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(today());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (!types.length) dispatch(getTransactionTypes());
    if (!categories.length) dispatch(getTransactionCategories());
    if (!currencies.length) dispatch(fetchAllCurrencies());
    if (transaction) {
      dispatch(fetchTransactionById({ id: String(transaction.id) }));
    }
  }, [open]);

  const record: TransactionRecord | undefined =
    transaction && selected?.id === transaction.id ? selected : transaction;

  useEffect(() => {
    if (!open || !record) return;
    // Support both the backend field names and the older ones
    const r: any = record;
    setTypeId(String(r.transaction_type_id ?? r.type));
    const catId =
      r.transaction_category_id ??
      categories.find((c) => c.name === r.category)?.id;
    setCategory(catId != null ? String(catId) : "");
    setAmount(String(r.amount));
    setDescription(r.description ?? "");
    setDate((r.transaction_date ?? r.date)?.slice(0, 10) ?? today());
    const cur = r.currency_id ?? r.currency;
    if (cur != null) setCurrencyId(String(cur));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, record, categories]);

  // Derived values: fall back to the first option once data has loaded
  const typeValue = typeId || String(types[0]?.id ?? "");
  // Resolve a category's type id from whichever field the backend returns
  const categoryTypeId = (c: any): string | null => {
    const raw =
      c.type_id ??
      c.transaction_type_id ??
      c.transaction_type?.id ??
      c.type?.id ??
      c.type;
    return raw == null ? null : String(raw);
  };
  const matchingCategories = categories.filter((c) => {
    const id = categoryTypeId(c);
    return id === null || id === typeValue;
  });
  // If nothing matches the selected type, show all categories rather than an empty select
  const visibleCategories = matchingCategories.length
    ? matchingCategories
    : categories;
  const categoryValue = visibleCategories.some((c) => String(c.id) === category)
    ? category
    : String(visibleCategories[0]?.id ?? "");
  const currencyValue = currencyId || String(currencies[0]?.id ?? "");
  const currencyCode = currencies.find(
    (c) => String(c.id) === currencyValue,
  )?.code;

  function handleOpenChange(next: boolean) {
    setOpen(next);
    setErrors({});
    setMessage(null);
    if (next && !isEdit) {
      setTypeId("");
      setCategory("");
      setCurrencyId("");
      setAmount("");
      setDescription("");
      setDate(today());
    }
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!typeValue) errs.type = "Select a transaction type.";
    if (!categoryValue) errs.category = "Select a category.";
    if (!(Number(amount) > 0)) errs.amount = "Enter an amount above 0.";
    if (!date) errs.date = "Pick a date.";
    return errs;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const payload = {
      transaction_type_id: Number(typeValue),
      transaction_category_id: Number(categoryValue),
      amount: Number(amount),
      description: description.trim() || null,
      transaction_date: date,
      ...(currencyValue ? { currency_id: Number(currencyValue) } : {}),
    };

    setPending(true);
    setMessage(null);
    try {
      if (transaction) {
        await dispatch(
          editTransaction({ id: String(transaction.id), transaction: payload }),
        ).unwrap();
      } else {
        await dispatch(addTransaction(payload)).unwrap();
      }
      await dispatch(getMoneyTransactions()).unwrap();
      handleOpenChange(false);
    } catch (err: any) {
      setMessage(err?.message ?? "Could not save the transaction.");
    } finally {
      setPending(false);
    }
  }

  async function handleDelete() {
    if (!transaction) return;
    setPending(true);
    setMessage(null);
    try {
      await dispatch(
        deleteMoneyTransaction({ id: String(transaction.id) }),
      ).unwrap();
      await dispatch(getMoneyTransactions()).unwrap();
      handleOpenChange(false);
    } catch (err: any) {
      setMessage(err?.message ?? "Could not delete the transaction.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger>
        {trigger ?? (
          <Button
            size="3"
            radius="full"
            className="cursor-pointer font-semibold"
          >
            <HugeiconsIcon icon={Add01Icon} size={18} />
            Add transaction
          </Button>
        )}
      </Dialog.Trigger>

      <Dialog.Content maxWidth="600px" className="!rounded-3xl">
        <Dialog.Title>
          {isEdit ? "Edit transaction" : "Add transaction"}
        </Dialog.Title>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            {types.length ? (
              <SegmentedControl.Root
                value={typeValue}
                onValueChange={setTypeId}
                style={{ width: "100%" }}
                size="3"
                radius="full"
              >
                {types.map((t) => (
                  <SegmentedControl.Item key={t.id} value={String(t.id)}>
                    {t.name}
                  </SegmentedControl.Item>
                ))}
              </SegmentedControl.Root>
            ) : (
              <Text size="2" color="gray">
                Loading transaction types...
              </Text>
            )}
            <FieldError message={errors.type} />
          </div>

          <label className="block">
            <Text as="div" size="3" weight="bold" mb="1">
              Category
            </Text>
            <Select.Root
              key={typeValue}
              value={categoryValue}
              onValueChange={setCategory}
              disabled={!visibleCategories.length}
              size="3"
            >
              <Select.Trigger style={{ width: "100%" }} />
              <Select.Content position="popper">
                {visibleCategories.map((c) => (
                  <Select.Item key={c.id} value={String(c.id)}>
                    {c.name}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
            <FieldError message={errors.category} />
          </label>

          {currencies.length > 0 && (
            <label className="block">
              <Text as="div" size="3" weight="bold" mb="1">
                Currency
              </Text>
              <Select.Root
                value={currencyValue}
                onValueChange={setCurrencyId}
                size="3"
              >
                <Select.Trigger style={{ width: "100%" }} />
                <Select.Content position="popper">
                  {currencies.map((c) => (
                    <Select.Item key={c.id} value={String(c.id)}>
                      {c.code} - {c.name}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </label>
          )}

          <label>
            <Text as="div" size="3" weight="bold" mb="1">
              Amount{currencyCode ? ` (${currencyCode})` : ""}
            </Text>
            <TextField.Root
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              size="3"
              required
              autoFocus
            />
            <FieldError message={errors.amount} />
          </label>

          <label>
            <Text as="div" size="3" weight="bold" mb="1">
              Description
            </Text>
            <TextField.Root
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Lunch at the market"
              size="3"
            />
          </label>

          <label>
            <Text as="div" size="3" weight="bold" mb="1">
              Date
            </Text>
            <TextField.Root
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              size="3"
              required
            />
            <FieldError message={errors.date} />
          </label>

          {message && (
            <Text size="2" color="red">
              {message}
            </Text>
          )}

          <div className="mt-2 flex items-center justify-between gap-3">
            <div>
              {isEdit && (
                <AlertDialog.Root>
                  <AlertDialog.Trigger>
                    <Button
                      type="button"
                      variant="soft"
                      color="red"
                      size="3"
                      radius="full"
                      disabled={pending}
                    >
                      Delete
                    </Button>
                  </AlertDialog.Trigger>
                  <AlertDialog.Content maxWidth="400px">
                    <AlertDialog.Title>Delete transaction</AlertDialog.Title>
                    <AlertDialog.Description size="2">
                      This will permanently remove this transaction. This action
                      cannot be undone.
                    </AlertDialog.Description>
                    <div className="mt-4 flex justify-end gap-3">
                      <AlertDialog.Cancel>
                        <Button variant="soft" color="gray" radius="full">
                          Cancel
                        </Button>
                      </AlertDialog.Cancel>
                      <AlertDialog.Action>
                        <Button
                          color="red"
                          radius="full"
                          onClick={handleDelete}
                        >
                          Delete
                        </Button>
                      </AlertDialog.Action>
                    </div>
                  </AlertDialog.Content>
                </AlertDialog.Root>
              )}
            </div>

            <div className="flex gap-3">
              <Dialog.Close>
                <Button
                  type="button"
                  variant="soft"
                  color="gray"
                  size="3"
                  radius="full"
                >
                  Cancel
                </Button>
              </Dialog.Close>
              <Button type="submit" size="3" radius="full" loading={pending}>
                {isEdit ? "Update transaction" : "Save transaction"}
              </Button>
            </div>
          </div>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
}
