import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils/cn";

type Variant = "standard" | "dash" | "split" | "scale";

type State = "unchecked" | "checked" | "indeterminate";

interface IndeterminateCheckboxProps {
  variant: Variant;
  label: string;
  initial?: State;
}

const checkPath = "M5 12 l5 5 l9 -10";

export function IndeterminateCheckbox({
  variant,
  label,
  initial = "unchecked",
}: IndeterminateCheckboxProps) {
  const [state, setState] = useState<State>(initial);
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = state === "indeterminate";
    }
  }, [state]);

  const cycle = () => {
    setState((prev) =>
      prev === "unchecked" ? "checked" : prev === "checked" ? "indeterminate" : "unchecked"
    );
  };

  const isChecked = state === "checked";
  const isIndeterminate = state === "indeterminate";
  const active = isChecked || isIndeterminate;

  return (
    <label
      htmlFor={id}
      className="group inline-flex cursor-pointer items-center gap-3 select-none"
    >
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        className="sr-only peer"
        checked={isChecked}
        onChange={cycle}
      />
      <motion.div
        className={cn(
          "relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2",
          active
            ? "border-indigo-400 bg-indigo-500"
            : "border-slate-600 bg-slate-800",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950"
        )}
        whileTap={{ scale: 0.92 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isChecked && (
            <motion.svg
              key="check"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute h-5 w-5 text-white"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <motion.path
                d={checkPath}
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25 }}
              />
            </motion.svg>
          )}

          {isIndeterminate && variant === "standard" && (
            <motion.div
              key="dash-standard"
              className="absolute h-1 w-4 rounded-full bg-white"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            />
          )}

          {isIndeterminate && variant === "dash" && (
            <motion.div
              key="dash-pill"
              className="absolute h-1.5 w-5 rounded-full bg-white"
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 24, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            />
          )}

          {isIndeterminate && variant === "split" && (
            <div key="dash-split" className="absolute flex gap-1">
              <motion.div
                className="h-1.5 w-2 rounded-full bg-white"
                initial={{ x: -6, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -6, opacity: 0 }}
              />
              <motion.div
                className="h-1.5 w-2 rounded-full bg-white"
                initial={{ x: 6, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 6, opacity: 0 }}
              />
            </div>
          )}

          {isIndeterminate && variant === "scale" && (
            <motion.div
              key="dash-scale"
              className="h-1.5 rounded-full bg-white"
              initial={{ width: 4, opacity: 0 }}
              animate={{ width: 20, opacity: 1 }}
              exit={{ width: 4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
            />
          )}
        </AnimatePresence>
      </motion.div>
      <span className="text-sm font-medium text-slate-200">{label}</span>
    </label>
  );
}
