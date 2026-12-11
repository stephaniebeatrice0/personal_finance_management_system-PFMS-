import { Badge, Flex, Progress, Text } from "@radix-ui/themes";
import { money } from "@/lib/budget-utils";
import type { AllocationStatus } from "@/types/budget";

export function allocationStatus(total: number, allocated: number): AllocationStatus {
  const t = Math.round(total * 100);
  const a = Math.round(allocated * 100);
  return a < t ? "within" : a === t ? "equal" : "exceeding";
}

const META = {
  within: { color: "green", label: "Within budget" },
  equal: { color: "blue", label: "Fully allocated" },
  exceeding: { color: "red", label: "Exceeds budget" },
} as const;

export function AllocationSummary({ total, allocated }: { total: number; allocated: number }) {
  const status = allocationStatus(total, allocated);
  const diff = Math.round((total - allocated) * 100) / 100;
  const pct = total > 0 ? Math.min(100, (allocated / total) * 100) : 0;

  return (
    <Flex direction="column" gap="2">
      <Flex justify="between" align="center">
        <Text size="2">
          Allocated <strong>{money(allocated)}</strong> of {money(total)}
        </Text>
        <Badge color={META[status].color}>{META[status].label}</Badge>
      </Flex>
      <Progress value={pct} color={META[status].color} />
      <Text size="1" color="gray">
        {status === "exceeding"
          ? `Over-allocated by ${money(Math.abs(diff))}`
          : status === "equal"
            ? "Every shilling is assigned to a category"
            : `${money(diff)} not yet assigned to a category`}
      </Text>
    </Flex>
  );
}