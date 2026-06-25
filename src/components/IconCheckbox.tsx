import { useId, useState } from "react";
import { motion } from "framer-motion";
import {
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Bell,
  BellOff,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  ThumbsUp,
  ThumbsDown,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import { cn } from "../utils/cn";

type Variant = "lock" | "eye" | "bell" | "volume" | "theme" | "like" | "save";

interface IconCheckboxProps {
  variant: Variant;
}

const config: Record<
  Variant,
  { on: React.ElementType; off: React.ElementType; label: string; tone: string }
> = {
  lock: {
    on: Lock,
    off: Unlock,
    label: "Lock workspace",
    tone: "indigo",
  },
  eye: {
    on: Eye,
    off: EyeOff,
    label: "Reveal hidden",
    tone: "sky",
  },
  bell: {
    on: Bell,
    off: BellOff,
    label: "Enable alerts",
    tone: "amber",
  },
  volume: {
    on: Volume2,
    off: VolumeX,
    label: "Play audio",
    tone: "emerald",
  },
  theme: {
    on: Sun,
    off: Moon,
    label: "Day mode",
    tone: "orange",
  },
  like: {
    on: ThumbsUp,
    off: ThumbsDown,
    label: "Like post",
    tone: "pink",
  },
  save: {
    on: BookmarkCheck,
    off: Bookmark,
    label: "Save article",
    tone: "violet",
  },
};

const toneMap: Record<string, { checked: string; unchecked: string; icon: string }> = {
  indigo: {
    checked: "border-indigo-400 bg-indigo-500",
    unchecked: "border-slate-600 bg-slate-800",
    icon: "text-white",
  },
  sky: {
    checked: "border-sky-400 bg-sky-500",
    unchecked: "border-slate-600 bg-slate-800",
    icon: "text-white",
  },
  amber: {
    checked: "border-amber-400 bg-amber-500",
    unchecked: "border-slate-600 bg-slate-800",
    icon: "text-white",
  },
  emerald: {
    checked: "border-emerald-400 bg-emerald-500",
    unchecked: "border-slate-600 bg-slate-800",
    icon: "text-white",
  },
  orange: {
    checked: "border-orange-400 bg-orange-500",
    unchecked: "border-slate-700 bg-slate-900",
    icon: "text-white",
  },
  pink: {
    checked: "border-pink-400 bg-pink-500",
    unchecked: "border-slate-600 bg-slate-800",
    icon: "text-white",
  },
  violet: {
    checked: "border-violet-400 bg-violet-500",
    unchecked: "border-slate-600 bg-slate-800",
    icon: "text-white",
  },
};

export function IconCheckbox({ variant }: IconCheckboxProps) {
  const [checked, setChecked] = useState(false);
  const id = useId();
  const { on: OnIcon, off: OffIcon, label, tone } = config[variant];
  const styles = toneMap[tone];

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
          "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 transition-colors",
          checked ? styles.checked : styles.unchecked,
          "peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950"
        )}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          key={checked ? "on" : "off"}
          initial={{ scale: 0.6, opacity: 0, rotate: checked ? -15 : 15 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ type: "spring", stiffness: 350, damping: 18 }}
        >
          {checked ? (
            <OnIcon className={cn("h-5 w-5", styles.icon)} />
          ) : (
            <OffIcon className={cn("h-5 w-5", checked ? styles.icon : "text-slate-400")} />
          )}
        </motion.div>
      </motion.div>
      <span className="text-sm font-medium text-slate-200">{label}</span>
    </label>
  );
}
