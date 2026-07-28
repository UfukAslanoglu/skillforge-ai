import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LessonRow } from "@/features/roadmap/components/lesson-row";
import type { RoadmapMilestone } from "@/types";

interface MilestoneCardProps {
  milestone: RoadmapMilestone;
  progress: number;
  getLessonState: (lessonId: string) => "completed" | "unlocked" | "locked";
  onToggleLesson: (lessonId: string) => void;
  index: number;
}

export function MilestoneCard({ milestone, progress, getLessonState, onToggleLesson, index }: MilestoneCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{milestone.title}</CardTitle>
            <span className="text-xs font-medium text-muted-foreground">{progress}%</span>
          </div>
          <CardDescription>{milestone.description}</CardDescription>
          <Progress value={progress} className="mt-2 h-1.5" />
        </CardHeader>
        <CardContent className="space-y-2">
          {milestone.lessons.map((lesson) => (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              state={getLessonState(lesson.id)}
              onToggle={() => onToggleLesson(lesson.id)}
            />
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
