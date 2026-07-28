import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FolderKanban } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { useLanguage } from "@/hooks/use-language";

export function RecentProjectsCard() {
  const { items, isLoading } = useProjects();
  const { t } = useLanguage();
  const recent = [...items]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.3 }}>
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>{t.dashboard.recentProjects}</CardTitle>
          <Link to="/projects" className="text-xs font-medium text-primary hover:underline">
            {t.common.viewAll}
          </Link>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading && items.length === 0 ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-9 w-full" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <EmptyState icon={FolderKanban} title={t.dashboard.noProjects} description={t.dashboard.noProjectsDesc} />
          ) : (
            recent.map((project) => (
              <div key={project.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium">{project.name}</p>
                  <span className="text-xs text-muted-foreground">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-1.5" />
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
