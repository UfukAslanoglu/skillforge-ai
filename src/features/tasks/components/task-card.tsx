import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Bell, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";
import type { Task } from "@/types";

const priorityVariant = { low: "secondary", medium: "accent", high: "warning", urgent: "danger" } as const;

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const { t } = useLanguage();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "group cursor-grab rounded-xl border border-border bg-card p-3.5 shadow-[var(--shadow-premium-sm)] transition-shadow active:cursor-grabbing hover:shadow-[var(--shadow-premium-md)]",
        isDragging && "opacity-50"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug">{task.title}</p>
        <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onEdit}
            className="rounded-md p-1 text-muted-foreground hover:bg-accent-surface hover:text-foreground"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onDelete}
            className="rounded-md p-1 text-muted-foreground hover:bg-accent-surface hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <Badge variant={priorityVariant[task.priority]}>{t.priority[task.priority]}</Badge>
        {task.dueDate && <Badge variant="outline">{formatDate(task.dueDate, { month: "short", day: "numeric" })}</Badge>}
        {task.reminder && (
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Bell className="h-3 w-3" /> {t.common.reminder}
          </span>
        )}
      </div>
    </div>
  );
}
