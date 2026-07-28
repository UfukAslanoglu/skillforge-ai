import { PageHeader } from "@/components/shared/page-header";
import { MilestoneCard } from "@/features/roadmap/components/milestone-card";
import { useRoadmapProgress } from "@/features/roadmap/hooks/use-roadmap-progress";
import { seedRoadmap } from "@/lib/seed-data";
import { useLanguage } from "@/hooks/use-language";

export function RoadmapPage() {
  const { getLessonState, toggleLesson, milestoneProgress } = useRoadmapProgress();
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader title={t.roadmap.title} description={t.roadmap.subtitle} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {seedRoadmap.map((milestone, index) => (
          <MilestoneCard
            key={milestone.id}
            milestone={milestone}
            progress={milestoneProgress(milestone.id)}
            getLessonState={getLessonState}
            onToggleLesson={toggleLesson}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
