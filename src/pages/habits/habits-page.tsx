import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Flame, Plus } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { HabitCard } from "@/features/habits/components/habit-card";
import { HabitFormDialog } from "@/features/habits/components/habit-form-dialog";
import { useHabits } from "@/features/habits/hooks/use-habits";
import { useLanguage } from "@/hooks/use-language";
import type { Habit } from "@/types";

export function HabitsPage() {
  const { items, isLoading, add, remove, toggleToday } = useHabits();
  const { t } = useLanguage();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreate = (values: { name: string; icon: string; color: Habit["color"] }) => {
    add({
      id: crypto.randomUUID(),
      name: values.name,
      icon: values.icon,
      color: values.color,
      targetDays: [0, 1, 2, 3, 4, 5, 6],
      completions: [],
      createdAt: new Date().toISOString(),
    });
    toast.success(t.habits.newHabit);
  };

  const handleDelete = (habit: Habit) => {
    remove(habit.id);
    toast(t.common.delete, { description: habit.name });
  };

  return (
    <div>
      <PageHeader
        title={t.habits.title}
        description={t.habits.subtitle}
        actions={
          <Button variant="gradient" size="sm" onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" /> {t.habits.newHabit}
          </Button>
        }
      />

      {isLoading && items.length === 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Flame}
          title={t.habits.emptyTitle}
          description={t.habits.emptyDesc}
          actionLabel={t.habits.newHabit}
          onAction={() => setDialogOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {items.map((habit, index) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                delay={index * 0.05}
                onToggleToday={() => toggleToday(habit.id)}
                onDelete={() => handleDelete(habit)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <HabitFormDialog open={dialogOpen} onOpenChange={setDialogOpen} onSubmit={handleCreate} />
    </div>
  );
}
