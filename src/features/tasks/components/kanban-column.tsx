import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TaskCard } from "@/features/tasks/components/task-card";
import { useLanguage } from "@/hooks/use-language";
import type { Task, TaskColumn } from "@/types";

interface KanbanColumnProps {
  id: TaskColumn;
  title: string;
  accentClassName: string;
  tasks: Task[];
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
}

export function KanbanColumn({ id, title, accentClassName, tasks, onAddTask, onEditTask, onDeleteTask }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const { t } = useLanguage();

  return (
    <div className="flex w-72 shrink-0 flex-col rounded-2xl bg-secondary/40 sm:w-80">
      <div className="flex items-center justify-between px-3.5 pt-3.5">
        <div className="flex items-center gap-2">
          <span className={cn("h-2 w-2 rounded-full", accentClassName)} />
          <h3 className="text-sm font-semibold">{title}</h3>
          <span className="text-xs text-muted-foreground">{tasks.length}</span>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onAddTask}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          "flex min-h-24 flex-1 flex-col gap-2.5 rounded-xl p-3.5 transition-colors",
          isOver && "bg-primary/5"
        )}
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={() => onEditTask(task)} onDelete={() => onDeleteTask(task)} />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/60 py-6 text-xs text-muted-foreground">
            {t.tasks.dropHere}
          </div>
        )}
      </div>
    </div>
  );
}
