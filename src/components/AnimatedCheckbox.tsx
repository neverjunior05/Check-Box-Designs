import { useId, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";

type Variant =
  | "pop"
  | "bounce"
  | "draw"
  | "rotate"
  | "elastic"
  | "flip"
  | "slide"
  | "morph";

interface AnimatedCheckboxProps {
  variant: Variant;
  label: string;
}

const checkPath = "M5 12 l5 5 l9 -10";

export function AnimatedCheckbox({ variant, label }: AnimatedCheckboxProps) {
  const [checked, setChecked] = useState(false);
  const id = useId();

  const boxBase =
    "relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden border-2 transition-colors";

  const sharedIconClass = "h-5 w-5 text-white";

  const renderIcon = () => {
    switch (variant) {
      case "draw":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
          >
            <motion.path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                checked
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35, ease: "easeInOut" }}
            />
          </motion.svg>
        );
      case "pop":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
            animate={checked ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
          >
            <path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        );
      case "bounce":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
            animate={checked ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 8 }}
          >
            <path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        );
      case "rotate":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
            animate={
              checked
                ? { rotate: 0, scale: 1, opacity: 1 }
                : { rotate: -180, scale: 0, opacity: 0 }
            }
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        );
      case "elastic":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
            animate={checked ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 10,
              mass: 0.8,
            }}
          >
            <path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        );
      case "flip":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
          >
            <motion.path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                checked
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.3 }}
            />
          </motion.svg>
        );
      case "slide":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
            animate={
              checked
                ? { x: 0, opacity: 1 }
                : { x: -16, opacity: 0 }
            }
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        );
      case "morph":
        return (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={sharedIconClass}
            initial={false}
          >
            <motion.path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                checked
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35 }}
            />
          </motion.svg>
        );
      default:
        return null;
    }
  };

  const boxMotion =
    variant === "flip"
      ? { rotateY: checked ? 0 : 180 }
      : variant === "morph"
      ? {
          borderRadius: checked ? "50%" : "0.5rem",
          backgroundColor: checked ? "#6366f1" : "#1e293b",
          borderColor: checked ? "#818cf8" : "#475569",
        }
      : {};

  return (
    <label
      htmlFor={id}
      className="group inline-flex cursor-pointer items-center gap-3 select-none"
    >
      <input
        id={id}
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={() => setChecked((v) => !v)}
      />
      <motion.div
        className={cn(
          boxBase,
          variant === "morph"
            ? "border-slate-600 bg-slate-800"
            : checked
            ? "border-indigo-400 bg-indigo-500"
            : "border-slate-600 bg-slate-800",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950"
        )}
        initial={false}
        animate={boxMotion}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ borderRadius: variant === "morph" ? undefined : "0.5rem" }}
      >
        {renderIcon()}
      </motion.div>
      <span className="text-sm font-medium text-slate-200">{label}</span>
    </label>
  );
}
