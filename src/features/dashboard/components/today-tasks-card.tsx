import { motion } from "framer-motion";
import { Circle, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { useLanguage } from "@/hooks/use-language";

const priorityVariant = { low: "secondary", medium: "accent", high: "warning", urgent: "danger" } as const;

export function TodayTasksCard() {
  const { items, isLoading, update } = useTasks();
  const { t } = useLanguage();
  const activeTasks = items.filter((task) => task.column !== "done").slice(0, 5);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.1 }}>
      <Card className="h-full">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>{t.dashboard.todayTasks}</CardTitle>
          <Link to="/tasks" className="text-xs font-medium text-primary hover:underline">
            {t.common.viewAll}
          </Link>
        </CardHeader>
        <CardContent className="space-y-1">
          {isLoading && items.length === 0 ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-9 w-full" />
              ))}
            </div>
          ) : activeTasks.length === 0 ? (
            <EmptyState icon={ListChecks} title={t.dashboard.noTasks} description={t.dashboard.noTasksDesc} />
          ) : (
            activeTasks.map((task) => (
              <button
                key={task.id}
                onClick={() => update(task.id, { column: task.column === "done" ? "backlog" : "done" })}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-accent-surface"
              >
                <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="flex-1 truncate text-sm">{task.title}</span>
                <Badge variant={priorityVariant[task.priority]} className="shrink-0 capitalize">
                  {task.priority}
                </Badge>
              </button>
            ))
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

