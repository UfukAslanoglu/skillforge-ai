import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThinkingIndicator } from "@/features/planner/components/thinking-indicator";
import { PlanItemCard } from "@/features/planner/components/plan-item-card";
import { generateStudyPlan, generateAiStudyPlan, type StudyPlan } from "@/features/planner/generate-plan";
import { isGeminiConfigured } from "@/lib/gemini";
import { useAuth } from "@/hooks/use-auth";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { useHabits } from "@/features/habits/hooks/use-habits";
import { useRoadmapProgress } from "@/features/roadmap/hooks/use-roadmap-progress";
import { useLanguage } from "@/hooks/use-language";
import { formatTemplate } from "@/lib/i18n";

export function PlannerPage() {
  const { t, locale } = useLanguage();
  const { user } = useAuth();
  const { items: tasks } = useTasks();
  const { items: projects } = useProjects();
  const { items: habits } = useHabits();
  const { completedIds } = useRoadmapProgress();

  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [thinking, setThinking] = useState(false);

  const runPlanner = async () => {
    setThinking(true);
    setPlan(null);

    const input = { user, tasks, projects, habits, completedLessonIds: completedIds };

    if (isGeminiConfigured) {
      const aiPlan = await generateAiStudyPlan(input, locale);
      if (aiPlan) {
        setPlan(aiPlan);
        setThinking(false);
        return;
      }
      toast.error(t.planner.aiFallback);
    }

    // Local rule-based fallback (also the default when no Gemini key is
    // configured). The short delay just gives the interaction a consistent
    // "thinking" feel whether or not a real AI call happened.
    window.setTimeout(() => {
      setPlan(generateStudyPlan(input));
      setThinking(false);
    }, 700);
  };

  return (
    <div>
      <PageHeader
        title={t.planner.title}
        description={t.planner.subtitle}
        actions={
          <div className="flex items-center gap-2">
            <Badge variant={isGeminiConfigured ? "accent" : "secondary"} className="hidden sm:inline-flex">
              {isGeminiConfigured ? t.planner.aiPowered : t.planner.localPowered}
            </Badge>
            <Button variant="gradient" size="sm" onClick={runPlanner} disabled={thinking}>
              <Sparkles className="h-4 w-4" /> {plan ? t.planner.regenerate : t.planner.generate}
            </Button>
          </div>
        }
      />

      <AnimatePresence mode="wait">
        {thinking && <ThinkingIndicator key="thinking" />}

        {!thinking && plan && (
          <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <Card className="relative overflow-hidden p-6">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.04]" />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">{t.planner.weekFocus}</p>
                  <h2 className="mt-1 text-xl font-semibold">{plan.headline}</h2>
                </div>
                <Badge variant="accent">{plan.focusArea}</Badge>
              </div>
              <p className="relative z-10 mt-3 text-sm text-muted-foreground">
                {formatTemplate(t.planner.estimate, { minutes: plan.totalMinutes, count: plan.items.length })}
              </p>
            </Card>

            <div className="space-y-3">
              {plan.items.map((item, index) => (
                <PlanItemCard key={item.title} item={item} delay={index * 0.06} />
              ))}
            </div>

            {plan.habitNudge && (
              <Card className="border-warning-500/30 bg-warning-50 p-4 text-sm dark:bg-warning-500/10">
                {plan.habitNudge}
              </Card>
            )}
          </motion.div>
        )}

        {!thinking && !plan && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-secondary/30 px-6 py-16 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/15 to-accent-500/15 text-primary">
              <RefreshCw className="h-6 w-6" />
            </div>
            <div className="max-w-sm space-y-1.5">
              <h3 className="text-base font-semibold">{t.planner.emptyTitle}</h3>
              <p className="text-sm text-muted-foreground">
                {t.planner.emptyDesc}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
