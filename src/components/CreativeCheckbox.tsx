import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Star } from "lucide-react";
import { cn } from "../utils/cn";

type Variant =
  | "gradient"
  | "neon"
  | "glass"
  | "outline"
  | "3d"
  | "soft"
  | "sparkle"
  | "heart"
  | "star"
  | "squircle";

interface CreativeCheckboxProps {
  variant: Variant;
  label: string;
}

const checkPath = "M5 12 l5 5 l9 -10";

export function CreativeCheckbox({ variant, label }: CreativeCheckboxProps) {
  const [checked, setChecked] = useState(false);
  const id = useId();

  const boxBase =
    "relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden border-2";

  const common = {
    initial: false,
    animate: checked
      ? { pathLength: 1, opacity: 1 }
      : { pathLength: 0, opacity: 0 },
    transition: { duration: 0.3, ease: "easeInOut" as const },
  };

  const boxClass = cn(
    boxBase,
    variant === "gradient" &&
      (checked
        ? "border-transparent bg-gradient-to-br from-pink-500 to-violet-600"
        : "border-slate-600 bg-slate-800"),
    variant === "neon" &&
      (checked
        ? "border-cyan-300 bg-cyan-500 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
        : "border-slate-600 bg-slate-800"),
    variant === "glass" &&
      (checked
        ? "border-white/30 bg-white/20 shadow-inner"
        : "border-white/20 bg-white/10"),
    variant === "outline" &&
      (checked
        ? "border-emerald-400 bg-transparent"
        : "border-slate-500 bg-transparent"),
    variant === "3d" &&
      (checked
        ? "border-indigo-400 bg-indigo-500 shadow-[4px_4px_0px_rgba(99,102,241,0.35)] active:translate-y-0.5 active:shadow-[2px_2px_0px_rgba(99,102,241,0.35)]"
        : "border-slate-600 bg-slate-800 shadow-[4px_4px_0px_rgba(71,85,105,0.35)] active:translate-y-0.5 active:shadow-[2px_2px_0px_rgba(71,85,105,0.35)]"),
    variant === "soft" &&
      (checked
        ? "border-pink-200 bg-pink-100"
        : "border-slate-300 bg-slate-100"),
    variant === "sparkle" &&
      (checked
        ? "border-amber-400 bg-amber-500"
        : "border-slate-600 bg-slate-800"),
    variant === "heart" &&
      (checked
        ? "border-rose-400 bg-rose-500"
        : "border-slate-600 bg-slate-800"),
    variant === "star" &&
      (checked
        ? "border-yellow-400 bg-yellow-500"
        : "border-slate-600 bg-slate-800"),
    variant === "squircle" &&
      (checked
        ? "border-fuchsia-400 bg-fuchsia-500"
        : "border-slate-600 bg-slate-800"),
    "rounded-xl transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950"
  );

  const textClass = cn(
    "text-sm font-medium",
    variant === "soft" ? "text-slate-800" : "text-slate-200"
  );

  const renderMark = () => {
    if (variant === "heart") {
      return (
        <motion.div
          initial={false}
          animate={checked ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 12 }}
        >
          <Heart className="h-5 w-5 fill-white text-white" />
        </motion.div>
      );
    }
    if (variant === "star") {
      return (
        <motion.div
          initial={false}
          animate={checked ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 12 }}
        >
          <Star className="h-5 w-5 fill-white text-white" />
        </motion.div>
      );
    }
    if (variant === "sparkle") {
      return (
        <>
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className={cn(
              "h-5 w-5",
              checked ? "text-white" : "text-slate-400"
            )}
            initial={false}
          >
            <motion.path
              d={checkPath}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              {...common}
            />
          </motion.svg>
          <AnimatePresence>
            {checked && (
              <>
                <Sparkle x={-10} y={-10} delay={0} />
                <Sparkle x={10} y={-8} delay={0.05} />
                <Sparkle x={-8} y={10} delay={0.1} />
                <Sparkle x={10} y={10} delay={0.15} />
              </>
            )}
          </AnimatePresence>
        </>
      );
    }
    return (
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        className={cn(
          "h-5 w-5",
          variant === "soft" && checked ? "text-pink-600" : "text-white",
          variant === "outline" && checked ? "text-emerald-400" : "",
          variant === "outline" && !checked ? "text-slate-500" : ""
        )}
        initial={false}
      >
        <motion.path
          d={checkPath}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          {...common}
        />
      </motion.svg>
    );
  };

  return (
    <label
      htmlFor={id}
      className={cn(
        "group inline-flex cursor-pointer items-center gap-3 select-none",
        variant === "3d" && "active:translate-y-px"
      )}
    >
      <input
        id={id}
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={() => setChecked((v) => !v)}
      />
      <motion.div
        className={boxClass}
        whileTap={{ scale: 0.92 }}
        animate={
          variant === "squircle"
            ? { borderRadius: checked ? "50%" : "0.75rem" }
            : {}
        }
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {renderMark()}
      </motion.div>
      <span className={textClass}>{label}</span>
    </label>
  );
}

function Sparkle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="pointer-events-none absolute h-2.5 w-2.5 text-amber-200"
      style={{ left: "50%", top: "50%" }}
      initial={{ x, y, scale: 0, opacity: 0 }}
      animate={{ x: x * 1.8, y: y * 1.8, scale: [0, 1, 0], opacity: [0, 1, 0] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5z" />
    </motion.svg>
  );
}
