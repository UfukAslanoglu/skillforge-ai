import { motion } from "framer-motion";
import { CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { formatDate, formatRelativeTime } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";
import { toIntlLocale, toIntlRelativeLocale } from "@/lib/i18n";

export function UpcomingDeadlinesCard() {
  const { items, isLoading } = useProjects();
  const { t, locale } = useLanguage();
  const upcoming = items
    .filter((project) => project.deadline && project.status !== "completed")
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
    .slice(0, 4);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.25 }}>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>{t.dashboard.upcomingDeadlines}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && items.length === 0 ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
            </div>
          ) : upcoming.length === 0 ? (
            <EmptyState icon={CalendarClock} title={t.dashboard.noDeadlines} description={t.dashboard.noDeadlinesDesc} />
          ) : (
            upcoming.map((project) => (
              <div key={project.id} className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{project.name}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(project.deadline!, undefined, toIntlLocale(locale))}</p>
                </div>
                <span className="shrink-0 text-xs font-medium text-primary">{formatRelativeTime(project.deadline!, toIntlRelativeLocale(locale))}</span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
