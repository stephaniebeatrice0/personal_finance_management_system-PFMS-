export type ConfigField = {
  name: string;
  label: string;
  type: "text" | "number" | "select" | "textarea" | "relation";
  required?: boolean;
  options?: { value: string; label: string }[];
  relation?: string;
  showInGrid?: boolean;
};

export type ConfigItem = {
  slug: string;
  label: string;
  fields: ConfigField[];
};

export const CONFIG_ITEMS: ConfigItem[] = [
  {
    slug: "currencies",
    label: "Currencies",
    fields: [
      { name: "code", label: "Code", type: "text", required: true },
      { name: "name", label: "Name", type: "text", required: true },
      { name: "symbol", label: "Symbol", type: "text" },
    ],
  },
  {
    slug: "transaction-types",
    label: "Transaction Types",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      {
        name: "description",
        label: "Description",
        type: "textarea",
        showInGrid: false,
      },
    ],
  },
  {
    slug: "transaction-categories",
    label: "Transaction Categories",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      {
        name: "transaction_type_id",
        label: "Transaction Type",
        type: "relation",
        relation: "transaction-types",
        required: true,
      },
      {
        name: "description",
        label: "Description",
        type: "textarea",
        showInGrid: false,
      },
    ],
  },
];

export const getConfig = (slug: string) =>
  CONFIG_ITEMS.find((c) => c.slug === slug);
