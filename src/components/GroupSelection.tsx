import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils/cn";

interface Item {
  id: string;
  label: string;
  description?: string;
}

interface CheckboxGroupProps {
  title: string;
  items: Item[];
}

function CheckboxGroup({ title, items }: CheckboxGroupProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const parentId = useId();
  const parentRef = useRef<HTMLInputElement>(null);

  const allSelected = selected.length === items.length;
  const someSelected = selected.length > 0 && !allSelected;

  useEffect(() => {
    if (parentRef.current) {
      parentRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const toggleParent = () => {
    setSelected(allSelected ? [] : items.map((i) => i.id));
  };

  const toggleChild = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
      <label
        htmlFor={parentId}
        className="flex cursor-pointer items-center justify-between select-none"
      >
        <span className="font-medium text-slate-100">{title}</span>
        <div className="inline-flex items-center gap-3">
          <span className="text-xs text-slate-500">
            {selected.length}/{items.length} selected
          </span>
          <input
            ref={parentRef}
            id={parentId}
            type="checkbox"
            className="sr-only peer"
            checked={allSelected}
            onChange={toggleParent}
          />
          <motion.div
            className={cn(
              "relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md border-2",
              allSelected || someSelected
                ? "border-indigo-400 bg-indigo-500"
                : "border-slate-600 bg-slate-800",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950"
            )}
            whileTap={{ scale: 0.92 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {allSelected && (
                <motion.svg
                  key="parent-check"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="absolute h-4 w-4 text-white"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                >
                  <path
                    d="M5 12 l5 5 l9 -10"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              )}
              {someSelected && (
                <motion.div
                  key="parent-dash"
                  className="absolute h-0.5 w-3 rounded-full bg-white"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  exit={{ scaleX: 0 }}
                />
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </label>

      <ul className="mt-3 space-y-2 pl-2">
        {items.map((item) => {
          const checked = selected.includes(item.id);
          return (
            <li key={item.id}>
              <CheckboxRow
                item={item}
                checked={checked}
                onChange={() => toggleChild(item.id)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CheckboxRow({
  item,
  checked,
  onChange,
}: {
  item: Item;
  checked: boolean;
  onChange: () => void;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="group flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 transition-colors hover:bg-slate-900/60 select-none"
    >
      <div className="flex flex-col">
        <span className="text-sm font-medium text-slate-200">{item.label}</span>
        {item.description && (
          <span className="text-xs text-slate-500">{item.description}</span>
        )}
      </div>
      <input
        id={id}
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={onChange}
      />
      <motion.div
        className={cn(
          "relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md border-2",
          checked
            ? "border-indigo-400 bg-indigo-500"
            : "border-slate-700 bg-slate-900",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950"
        )}
        whileTap={{ scale: 0.92 }}
      >
        <AnimatePresence initial={false}>
          {checked && (
            <motion.svg
              key="child-check"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute h-4 w-4 text-white"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <path
                d="M5 12 l5 5 l9 -10"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
    </label>
  );
}

const featureItems: Item[] = [
  { id: "analytics", label: "Analytics", description: "Track usage metrics" },
  { id: "automation", label: "Automation", description: "Run scheduled workflows" },
  { id: "integrations", label: "Integrations", description: "Connect third-party apps" },
  { id: "exports", label: "Data exports", description: "Download reports as CSV" },
];

const notificationItems: Item[] = [
  { id: "email", label: "Email alerts" },
  { id: "push", label: "Push notifications" },
  { id: "sms", label: "SMS updates" },
  { id: "digest", label: "Weekly digest" },
];

export function GroupSelection() {
  return (
    <div className="space-y-4">
      <CheckboxGroup title="Feature access" items={featureItems} />
      <CheckboxGroup title="Notification channels" items={notificationItems} />
    </div>
  );
}
