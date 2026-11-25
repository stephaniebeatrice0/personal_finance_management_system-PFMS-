"use client";

import { useSelector } from "react-redux";
import type { Transaction } from "@/lib/types";
import { money } from "@/lib/finance";
import type { RootState } from "@/store";

function CategoryIcon({ icon, name }: { icon?: string | null; name: string }) {
  const isImage = !!icon && /^(https?:\/\/|\/|data:image)/.test(icon);

  return (
    <span
      aria-hidden
      className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--accent-a3)] text-lg"
    >
      {isImage ? (
        <img src={icon!} alt="" className="h-6 w-6 object-contain" />
      ) : (
        icon || (
          <span className="text-sm font-semibold">
            {name.charAt(0).toUpperCase()}
          </span>
        )
      )}
    </span>
  );
}

export function TransactionRow({ t }: { t: Transaction }) {
  const categories = useSelector(
    (s: RootState) => s.transactionCategory.transactionCategories,
  );

  const expense = t.type === "expense";

  // Resolve the category from the store for its icon and canonical name
  const category =
    categories.find(
      (c) => String((t as any).transaction_category_id) === String(c.id),
    ) ?? categories.find((c) => c.name === t.category);
  const name = category?.name ?? t.category;

  return (
    <li className="flex items-center justify-between gap-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <CategoryIcon icon={category?.icon} name={name} />
        <div className="min-w-0">
          <p className="truncate font-semibold">{name}</p>
          {t.description && (
            <p className="truncate text-sm italic text-[var(--gray-11)]">
              {t.description}
            </p>
          )}
        </div>
      </div>
      <span
        className={`shrink-0 font-bold tabular-nums ${
          expense ? "text-[var(--red-11)]" : "text-[var(--green-11)]"
        }`}
      >
        {expense ? "−" : "+"}
        {money(Number(t.amount))}
      </span>
    </li>
  );
}
