import { motion } from "framer-motion";
import { Check, Flame, MoreVertical, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { currentStreak, isCompletedOn, lastNDays } from "@/features/habits/utils";
import { useLanguage } from "@/hooks/use-language";
import type { Habit } from "@/types";

const colorClassMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent-500/10 text-accent-600 dark:text-accent-400",
  warning: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-500",
  success: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500",
};

interface HabitCardProps {
  habit: Habit;
  onToggleToday: () => void;
  onDelete: () => void;
  delay?: number;
}

export function HabitCard({ habit, onToggleToday, onDelete, delay = 0 }: HabitCardProps) {
  const { t, locale } = useLanguage();
  const intlLocale = locale === "tr" ? "tr-TR" : "en-US";
  const days = lastNDays(7);
  const streak = currentStreak(habit);
  const today = new Date();
  const doneToday = isCompletedOn(habit, today);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", colorClassMap[habit.color] ?? colorClassMap.primary)}>
              <Icon name={habit.icon} className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium">{habit.name}</p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Flame className="h-3 w-3 text-warning-500" /> {streak} {t.habits.streakLabel}
              </p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm"><MoreVertical className="h-4 w-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
                <Trash2 className="h-4 w-4" /> {t.common.delete}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mt-4 flex items-center justify-between gap-1.5">
          {days.map((day) => {
            const done = isCompletedOn(habit, day);
            const isToday = day.toDateString() === today.toDateString();
            return (
              <div
                key={day.toISOString()}
                className={cn(
                  "flex h-8 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium",
                  done ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                  isToday && !done && "ring-1 ring-primary/40"
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : day.toLocaleDateString(intlLocale, { weekday: "narrow" })}
              </div>
            );
          })}
        </div>

        <Button
          onClick={onToggleToday}
          variant={doneToday ? "secondary" : "gradient"}
          size="sm"
          className="mt-4 w-full"
        >
          {doneToday ? t.habits.markedDone : t.habits.markDone}
        </Button>
      </Card>
    </motion.div>
  );
}
