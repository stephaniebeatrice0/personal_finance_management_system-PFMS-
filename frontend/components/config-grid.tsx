"use client";

import { useEffect, useState } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import {
  AlertDialog,
  Button,
  Callout,
  Dialog,
  Flex,
  IconButton,
  Select,
  Table,
  Text,
  TextArea,
  TextField,
} from "@radix-ui/themes";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Delete02Icon,
  Edit02Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";
import { getConfig, type ConfigField } from "@/lib/configurations";
import { CONFIG_STORE } from "@/lib/config-store";
import { toRows } from "@/lib/create-config-slice";

type Row = { id: number | string; [key: string]: any };
type Values = Record<string, string>;
const EMPTY: Row[] = [];
const rowsOf = (p: unknown): Row[] =>
  Array.isArray(p) ? p : (toRows(p) ?? EMPTY);
const rowLabel = (r: Row) => String(r.name ?? r.code ?? r.id);

export function ConfigGrid({ slug }: { slug: string }) {
  const config = getConfig(slug)!;
  const store = CONFIG_STORE[slug];
  const dispatch = useDispatch<any>();
  const gridFields = config.fields.filter((f) => f.showInGrid !== false);
  const relSlugs = config.fields.flatMap((f) =>
    f.relation ? [f.relation] : [],
  );

  const rows = rowsOf(useSelector(store.selectItems));
  const loading = useSelector(store.selectLoading);
  const storeError = useSelector(store.selectError);
  const related = useSelector(
    (s: any) =>
      Object.fromEntries(
        relSlugs.map((r) => [r, rowsOf(CONFIG_STORE[r].selectItems(s))]),
      ),
    shallowEqual,
  ) as Record<string, Row[]>;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState<Row | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(store.fetchAll());
    relSlugs.forEach((r) => dispatch(CONFIG_STORE[r].fetchAll()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const refresh = () => dispatch(store.fetchAll());

  const save = async (values: Values) => {
    const action = editing
      ? store.update(String(editing.id), values)
      : store.create(values);
    await dispatch(action).unwrap();
    setFormOpen(false);
    refresh();
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    setActionError(null);
    try {
      await dispatch(store.remove(String(deleting.id))).unwrap();
      refresh();
    } catch (e: any) {
      setActionError(e?.message ?? "Failed to delete record");
    }
    setDeleting(null);
  };

  const display = (f: ConfigField, row: Row) => {
    const v = row[f.name];
    if (f.type === "select")
      return (
        f.options?.find((o) => o.value === String(v))?.label ?? String(v ?? "")
      );
    if (f.type === "relation") {
      const match = related[f.relation!]?.find(
        (r) => String(r.id) === String(v),
      );
      return match ? rowLabel(match) : String(v ?? "");
    }
    return String(v ?? "");
  };

  const error = actionError ?? storeError;

  return (
    <div className="rounded-2xl bg-[var(--color-panel-solid)] p-4 shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:p-6">
      <Flex justify="between" align="center" mb="4" gap="3" wrap="wrap">
        <Text as="h1" size="6" weight="bold">
          {config.label}
        </Text>
        <Button
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <HugeiconsIcon icon={PlusSignIcon} size={18} />
          Add record
        </Button>
      </Flex>

      {error && (
        <Callout.Root color="red" mb="4">
          <Callout.Text>{error}</Callout.Text>
        </Callout.Root>
      )}

      <div className="overflow-x-auto">
        <Table.Root variant="surface">
          <Table.Header>
            <Table.Row>
              {gridFields.map((f) => (
                <Table.ColumnHeaderCell key={f.name}>
                  {f.label}
                </Table.ColumnHeaderCell>
              ))}
              <Table.ColumnHeaderCell justify="end">
                Actions
              </Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {loading && rows.length === 0 ? (
              <Table.Row>
                <Table.Cell colSpan={gridFields.length + 1}>
                  Loading…
                </Table.Cell>
              </Table.Row>
            ) : rows.length === 0 ? (
              <Table.Row>
                <Table.Cell colSpan={gridFields.length + 1}>
                  No records yet.
                </Table.Cell>
              </Table.Row>
            ) : (
              rows.map((row) => (
                <Table.Row key={row.id} align="center">
                  {gridFields.map((f) => (
                    <Table.Cell key={f.name}>{display(f, row)}</Table.Cell>
                  ))}
                  <Table.Cell justify="end">
                    <Flex gap="2" justify="end">
                      <IconButton
                        variant="ghost"
                        color="gray"
                        aria-label="Edit record"
                        onClick={() => {
                          setEditing(row);
                          setFormOpen(true);
                        }}
                      >
                        <HugeiconsIcon icon={Edit02Icon} size={18} />
                      </IconButton>
                      <IconButton
                        variant="ghost"
                        color="red"
                        aria-label="Delete record"
                        onClick={() => setDeleting(row)}
                      >
                        <HugeiconsIcon icon={Delete02Icon} size={18} />
                      </IconButton>
                    </Flex>
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table.Root>
      </div>

      <Dialog.Root open={formOpen} onOpenChange={setFormOpen}>
        <Dialog.Content maxWidth="460px">
          <Dialog.Title>{editing ? "Edit record" : "Add record"}</Dialog.Title>
          {formOpen && (
            <RecordForm
              key={editing ? String(editing.id) : "new"}
              fields={config.fields}
              initial={editing}
              related={related}
              onSubmit={save}
              onCancel={() => setFormOpen(false)}
            />
          )}
        </Dialog.Content>
      </Dialog.Root>

      <AlertDialog.Root
        open={!!deleting}
        onOpenChange={(o) => !o && setDeleting(null)}
      >
        <AlertDialog.Content maxWidth="420px">
          <AlertDialog.Title>Delete record</AlertDialog.Title>
          <AlertDialog.Description size="2">
            This will permanently delete the selected record.
          </AlertDialog.Description>
          <Flex gap="3" mt="4" justify="end">
            <AlertDialog.Cancel>
              <Button variant="soft" color="gray">
                Cancel
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Button color="red" onClick={confirmDelete}>
                Delete
              </Button>
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </div>
  );
}

function RecordForm({
  fields,
  initial,
  related,
  onSubmit,
  onCancel,
}: {
  fields: ConfigField[];
  initial: Row | null;
  related: Record<string, Row[]>;
  onSubmit: (v: Values) => Promise<void>;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(
      fields.map((f) => [f.name, String(initial?.[f.name] ?? "")]),
    ),
  );
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const set = (name: string, v: string) =>
    setValues((p) => ({ ...p, [name]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr(null);
    try {
      await onSubmit(values);
    } catch (ex: any) {
      setErr(ex?.message ?? "Failed to save");
      setSaving(false);
    }
  };

  const optionsFor = (f: ConfigField) =>
    f.type === "relation"
      ? (related[f.relation!] ?? []).map((r) => ({
          value: String(r.id),
          label: rowLabel(r),
        }))
      : (f.options ?? []);

  return (
    <form onSubmit={submit}>
      <Flex direction="column" gap="3" mt="3">
        {fields.map((f) => (
          <label key={f.name}>
            <Text as="div" size="2" weight="medium" mb="1">
              {f.label}
              {f.required && " *"}
            </Text>
            {f.type === "select" || f.type === "relation" ? (
              <Select.Root
                value={values[f.name]}
                onValueChange={(v) => set(f.name, v)}
                required={f.required}
              >
                <Select.Trigger
                  className="w-full"
                  placeholder={`Select ${f.label.toLowerCase()}`}
                />
                <Select.Content>
                  {optionsFor(f).map((o) => (
                    <Select.Item key={o.value} value={o.value}>
                      {o.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            ) : f.type === "textarea" ? (
              <TextArea
                value={values[f.name]}
                onChange={(e) => set(f.name, e.target.value)}
                required={f.required}
              />
            ) : (
              <TextField.Root
                type={f.type}
                value={values[f.name]}
                onChange={(e) => set(f.name, e.target.value)}
                required={f.required}
              />
            )}
          </label>
        ))}
        {err && (
          <Text color="red" size="2">
            {err}
          </Text>
        )}
      </Flex>
      <Flex gap="3" mt="4" justify="end">
        <Button type="button" variant="soft" color="gray" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          Save
        </Button>
      </Flex>
    </form>
  );
}
