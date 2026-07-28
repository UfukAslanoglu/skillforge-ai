import { motion } from "framer-motion";
import { Check, Lock, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RoadmapLesson } from "@/types";

interface LessonRowProps {
  lesson: RoadmapLesson;
  state: "completed" | "unlocked" | "locked";
  onToggle: () => void;
}

export function LessonRow({ lesson, state, onToggle }: LessonRowProps) {
  const locked = state === "locked";

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      disabled={locked}
      whileTap={!locked ? { scale: 0.98 } : undefined}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors",
        state === "completed" && "border-success-500/30 bg-success-50 dark:bg-success-500/10",
        state === "unlocked" && "border-border bg-card hover:border-primary/40 hover:bg-primary/5",
        state === "locked" && "cursor-not-allowed border-border/60 bg-secondary/40 opacity-60"
      )}
    >
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
          state === "completed" && "bg-success-500 text-white",
          state === "unlocked" && "bg-primary/10 text-primary",
          state === "locked" && "bg-muted text-muted-foreground"
        )}
      >
        {state === "completed" ? <Check className="h-4 w-4" /> : locked ? <Lock className="h-3.5 w-3.5" /> : <PlayCircle className="h-4 w-4" />}
      </span>
      <span className={cn("text-sm", state === "completed" && "text-muted-foreground line-through")}>{lesson.title}</span>
    </motion.button>
  );
}
