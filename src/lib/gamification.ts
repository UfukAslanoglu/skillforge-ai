import type { User } from "@/types";

export function xpProgressPercent(user: Pick<User, "xp" | "xpToNextLevel">): number {
  if (user.xpToNextLevel <= 0) return 100;
  return Math.min(100, Math.round((user.xp / user.xpToNextLevel) * 100));
}
