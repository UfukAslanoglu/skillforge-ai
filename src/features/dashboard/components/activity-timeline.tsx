import { motion } from "framer-motion";
import { CheckCircle2, FolderGit2, Flame, NotebookPen, Trophy, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { seedActivity } from "@/lib/seed-data";
import { formatRelativeTime } from "@/lib/format";
import type { ActivityEvent } from "@/types";
import { useLanguage } from "@/hooks/use-language";

const ICONS: Record<ActivityEvent["type"], typeof CheckCircle2> = {
  task: CheckCircle2,
  project: FolderGit2,
  habit: Flame,
  note: NotebookPen,
  achievement: Trophy,
  xp: Zap,
};

export function ActivityTimeline() {
  const { t } = useLanguage();
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.4 }}>
      <Card>
        <CardHeader>
          <CardTitle>{t.dashboard.activityTimeline}</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-4">
            {seedActivity.map((event, index) => {
              const IconComponent = ICONS[event.type];
              return (
                <li key={event.id} className="relative flex gap-3 pl-1">
                  {index !== seedActivity.length - 1 && (
                    <span className="absolute left-[15px] top-7 h-[calc(100%-4px)] w-px bg-border" />
                  )}
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <IconComponent className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 pb-1">
                    <p className="text-sm">{event.message}</p>
                    <p className="text-xs text-muted-foreground">{formatRelativeTime(event.timestamp)}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>
    </motion.div>
  );
}
