import type { Database } from "@/types/database";
import type { Habit } from "@/types";

type HabitRow = Database["public"]["Tables"]["habits"]["Row"];
type CompletionRow = Database["public"]["Tables"]["habit_completions"]["Row"];

export function rowsToHabit(row: HabitRow, completions: CompletionRow[]): Habit {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    color: row.color,
    targetDays: row.target_days,
    completions: completions.filter((c) => c.habit_id === row.id).map((c) => c.completed_on),
    createdAt: row.created_at,
  };
}

export function habitToInsertRow(habit: Habit, userId: string): Database["public"]["Tables"]["habits"]["Insert"] {
  return {
    id: habit.id,
    user_id: userId,
    name: habit.name,
    icon: habit.icon,
    color: habit.color,
    target_days: habit.targetDays,
  };
}

export function todayDateOnly(): string {
  return new Date().toISOString().slice(0, 10);
}
