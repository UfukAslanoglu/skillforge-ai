import { Flame, ListChecks, Trophy, Zap } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/features/dashboard/components/stat-card";
import { WeeklyActivityChart } from "@/features/dashboard/components/weekly-activity-chart";
import { SkillRadarChart } from "@/features/dashboard/components/skill-radar-chart";
import { TodayTasksCard } from "@/features/dashboard/components/today-tasks-card";
import { UpcomingDeadlinesCard } from "@/features/dashboard/components/upcoming-deadlines-card";
import { RecentProjectsCard } from "@/features/dashboard/components/recent-projects-card";
import { NotesPreviewCard } from "@/features/dashboard/components/notes-preview-card";
import { MiniCalendarWidget } from "@/features/dashboard/components/mini-calendar-widget";
import { QuickActions } from "@/features/dashboard/components/quick-actions";
import { ActivityTimeline } from "@/features/dashboard/components/activity-timeline";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/hooks/use-language";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { xpProgressPercent } from "@/lib/gamification";
import { formatCompactNumber } from "@/lib/format";
import { formatTemplate } from "@/lib/i18n";

export function DashboardPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { items: tasks } = useTasks();
  const openTasks = tasks.filter((task) => task.column !== "done").length;

  return (
    <div>
      <PageHeader
        title={`${t.dashboard.welcome}${user ? `, ${user.name.split(" ")[0]}` : ""} 👋`}
        description={t.dashboard.subtitle}
      />

      <QuickActions />

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label={t.dashboard.streak}
          value={`${user?.streak ?? 0} ${t.dashboard.daysUnit}`}
          icon={Flame}
          trend={t.dashboard.trendStreak}
          trendDirection="up"
          delay={0.05}
        />
        <StatCard
          label={t.dashboard.totalXp}
          value={formatCompactNumber(user?.xp ?? 0)}
          icon={Zap}
          trend={formatTemplate(t.dashboard.trendXp, { percent: xpProgressPercent(user ?? { xp: 0, xpToNextLevel: 1 }) })}
          trendDirection="neutral"
          delay={0.1}
        />
        <StatCard label={t.dashboard.level} value={String(user?.level ?? 1)} icon={Trophy} trend={t.dashboard.trendLevel} trendDirection="up" delay={0.15} />
        <StatCard label={t.dashboard.openTasks} value={String(openTasks)} icon={ListChecks} trend={t.dashboard.trendTasks} trendDirection="neutral" delay={0.2} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WeeklyActivityChart />
        </div>
        <SkillRadarChart />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <TodayTasksCard />
        <UpcomingDeadlinesCard />
        <MiniCalendarWidget />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <RecentProjectsCard />
        <NotesPreviewCard />
        <ActivityTimeline />
      </div>
    </div>
  );
}
