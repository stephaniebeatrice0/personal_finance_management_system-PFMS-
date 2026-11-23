import { requireUser } from "@/lib/session";
import { TransactionsView } from "@/components/transactions/transactions-view";

export default async function TransactionsPage() {
  await requireUser();
  return <TransactionsView />;
}