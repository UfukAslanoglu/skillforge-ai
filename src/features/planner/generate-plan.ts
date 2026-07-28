import { seedRoadmap } from "@/lib/seed-data";
import { currentStreak, isCompletedOn } from "@/features/habits/utils";
import { callGeminiForStudyPlan } from "@/lib/gemini";
import type { Locale } from "@/lib/i18n";
import type { Habit, Project, RoadmapLesson, Task, User } from "@/types";

export interface PlanItem {
  title: string;
  reason: string;
  minutes: number;
}

export interface StudyPlan {
  headline: string;
  focusArea: string;
  items: PlanItem[];
  habitNudge: string | null;
  totalMinutes: number;
}

interface PlanInput {
  user: User | null;
  tasks: Task[];
  projects: Project[];
  habits: Habit[];
  completedLessonIds: string[];
}

function nextLesson(completedLessonIds: string[]): { lesson: RoadmapLesson; milestoneTitle: string } | null {
  for (const milestone of seedRoadmap) {
    for (const lesson of milestone.lessons) {
      if (!completedLessonIds.includes(lesson.id)) {
        return { lesson, milestoneTitle: milestone.title };
      }
    }
  }
  return null;
}

function weakestHabit(habits: Habit[]): Habit | null {
  if (habits.length === 0) return null;
  const today = new Date();
  const notDoneToday = habits.filter((h) => !isCompletedOn(h, today));
  const pool = notDoneToday.length > 0 ? notDoneToday : habits;
  return [...pool].sort((a, b) => currentStreak(a) - currentStreak(b))[0];
}

/**
 * Deterministic, rule-based "study plan" generator.
 * No external AI calls, no network requests, no cost — it reads the user's
 * own local data (roadmap progress, tasks, habits, project deadlines) and
 * turns it into a prioritized weekly plan using simple heuristics.
 */
export function generateStudyPlan({ user, tasks, projects, habits, completedLessonIds }: PlanInput): StudyPlan {
  const items: PlanItem[] = [];

  const upcoming = nextLesson(completedLessonIds);
  if (upcoming) {
    items.push({
      title: `Finish "${upcoming.lesson.title}"`,
      reason: `Next unlocked lesson in ${upcoming.milestoneTitle}`,
      minutes: 45,
    });
  }

  const overdue = tasks
    .filter((t) => t.column !== "done" && t.dueDate && new Date(t.dueDate) < new Date())
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime());
  overdue.slice(0, 2).forEach((task) => {
    items.push({ title: task.title, reason: "Overdue task — clear this first", minutes: 30 });
  });

  const urgentTasks = tasks.filter((t) => t.column !== "done" && t.priority === "urgent" && !overdue.includes(t));
  urgentTasks.slice(0, 2).forEach((task) => {
    items.push({ title: task.title, reason: "Marked urgent", minutes: 30 });
  });

  const nearestProject = [...projects]
    .filter((p) => p.deadline && p.status !== "completed")
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())[0];
  if (nearestProject && items.length < 5) {
    items.push({
      title: `Push "${nearestProject.name}" forward`,
      reason: `${nearestProject.progress}% complete, deadline approaching`,
      minutes: 60,
    });
  }

  const habit = weakestHabit(habits);
  const habitNudge = habit ? `You haven't logged "${habit.name}" today — a quick win to protect your streak.` : null;

  const totalMinutes = items.reduce((sum, item) => sum + item.minutes, 0);
  const focusArea = upcoming?.milestoneTitle ?? "General productivity";
  const streak = user?.streak ?? 0;
  const headline =
    streak >= 7
      ? `${streak}-day streak — let's keep the momentum going.`
      : "Here's a focused plan to build momentum this week.";

  return { headline, focusArea, items: items.slice(0, 5), habitNudge, totalMinutes };
}


/**
 * Builds a plain-text summary of the same signals the rule-based generator
 * uses (next roadmap lesson, overdue/urgent tasks, nearest project deadline,
 * weakest habit streak) and asks Gemini to turn it into a weekly plan in the
 * user's chosen interface language. Returns null on any failure so the
 * caller can fall back to generateStudyPlan.
 */
export async function generateAiStudyPlan(
  { user, tasks, projects, habits, completedLessonIds }: PlanInput,
  locale: Locale
): Promise<StudyPlan | null> {
  const upcoming = nextLesson(completedLessonIds);
  const overdue = tasks.filter((t) => t.column !== "done" && t.dueDate && new Date(t.dueDate) < new Date());
  const urgentTasks = tasks.filter((t) => t.column !== "done" && t.priority === "urgent");
  const nearestProject = [...projects]
    .filter((p) => p.deadline && p.status !== "completed")
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())[0];
  const habit = weakestHabit(habits);

  const languageName = locale === "tr" ? "Turkish" : "English";

  const lines: string[] = [
    `You are a supportive study/career coach helping a learner named ${user?.name ?? "the user"} (level ${user?.level ?? 1}, ${user?.streak ?? 0}-day activity streak) plan their week.`,
    `Respond entirely in ${languageName}.`,
    "Here is their current data:",
  ];

  if (upcoming) {
    lines.push(`- Next roadmap lesson to unlock: "${upcoming.lesson.title}" (part of milestone "${upcoming.milestoneTitle}").`);
  } else {
    lines.push("- They've completed every lesson currently in their roadmap.");
  }

  if (overdue.length > 0) {
    lines.push(`- Overdue tasks: ${overdue.slice(0, 4).map((t) => `"${t.title}"`).join(", ")}.`);
  }
  if (urgentTasks.length > 0) {
    lines.push(`- Tasks marked urgent: ${urgentTasks.slice(0, 4).map((t) => `"${t.title}"`).join(", ")}.`);
  }
  if (nearestProject) {
    lines.push(`- Nearest project deadline: "${nearestProject.name}" (${nearestProject.progress}% complete).`);
  }
  if (habit) {
    lines.push(`- Habit needing attention: "${habit.name}" (current streak: ${currentStreak(habit)} days).`);
  }
  if (overdue.length === 0 && urgentTasks.length === 0 && !nearestProject && !habit && !upcoming) {
    lines.push("- No urgent signals — suggest a light, exploratory week.");
  }

  lines.push(
    "Produce a JSON object with: a short encouraging headline, a focusArea (1-3 words), an items array of 3-5 concrete " +
      "actionable tasks for this week (each with title, a one-sentence reason grounded in the data above, and a realistic " +
      "minutes estimate between 15 and 90), and an optional habitNudge (one encouraging sentence about the habit, or null " +
      "if there is no habit data). Keep every string concise — this renders in a compact card UI."
  );

  const response = await callGeminiForStudyPlan(lines.join("\n"));
  if (!response) return null;

  const items = response.items.slice(0, 5).map((item) => ({
    title: item.title,
    reason: item.reason,
    minutes: Math.min(90, Math.max(15, Math.round(item.minutes))),
  }));

  return {
    headline: response.headline,
    focusArea: response.focusArea,
    items,
    habitNudge: response.habitNudge ?? null,
    totalMinutes: items.reduce((sum, item) => sum + item.minutes, 0),
  };
}
