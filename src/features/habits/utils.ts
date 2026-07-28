import type { Habit } from "@/types";

function toDayKey(date: Date): string {
  return date.toDateString();
}

export function isSameDay(iso: string, date: Date): boolean {
  return toDayKey(new Date(iso)) === toDayKey(date);
}

export function isCompletedOn(habit: Habit, date: Date): boolean {
  return habit.completions.some((c) => isSameDay(c, date));
}

export function lastNDays(n: number): Date[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return d;
  });
}

export function currentStreak(habit: Habit): number {
  let streak = 0;
  const cursor = new Date();
  // If today isn't done yet, start counting from yesterday so the streak
  // doesn't reset to 0 the moment the clock passes midnight.
  if (!isCompletedOn(habit, cursor)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (isCompletedOn(habit, cursor)) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
