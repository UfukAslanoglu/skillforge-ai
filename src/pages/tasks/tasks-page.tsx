import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { KanbanColumn } from "@/features/tasks/components/kanban-column";
import { TaskCard } from "@/features/tasks/components/task-card";
import { TaskFormDialog } from "@/features/tasks/components/task-form-dialog";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { useLanguage } from "@/hooks/use-language";
import type { Translations } from "@/lib/i18n";
import type { TaskFormValues } from "@/features/tasks/schemas";
import type { Task, TaskColumn } from "@/types";

const COLUMNS: { id: TaskColumn; labelKey: keyof Translations["tasks"]; accentClassName: string }[] = [
  { id: "backlog", labelKey: "backlog", accentClassName: "bg-muted-foreground" },
  { id: "in-progress", labelKey: "inProgress", accentClassName: "bg-primary" },
  { id: "review", labelKey: "review", accentClassName: "bg-warning-500" },
  { id: "done", labelKey: "done", accentClassName: "bg-success-500" },
];

function toTask(values: TaskFormValues, column: TaskColumn, existing?: Task | null): Task {
  return {
    id: existing?.id ?? crypto.randomUUID(),
    title: values.title,
    description: values.description,
    column: existing?.column ?? column,
    priority: values.priority,
    dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : null,
    reminder: Boolean(values.reminder),
    projectId: existing?.projectId,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  };
}

export function TasksPage() {
  const { items, add, update, remove } = useTasks();
  const { t } = useLanguage();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [targetColumn, setTargetColumn] = useState<TaskColumn>("backlog");
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const openCreate = (column: TaskColumn) => {
    setEditing(null);
    setTargetColumn(column);
    setDialogOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditing(task);
    setTargetColumn(task.column);
    setDialogOpen(true);
  };

  const handleSubmit = (values: TaskFormValues) => {
    if (editing) {
      update(editing.id, toTask(values, targetColumn, editing));
      toast.success(t.common.save);
    } else {
      add(toTask(values, targetColumn));
      toast.success(t.tasks.newTask);
    }
  };

  const handleDelete = (task: Task) => {
    remove(task.id);
    toast(t.common.delete, { description: task.title });
  };

  const handleDragStart = (event: DragStartEvent) => {
    const task = items.find((t) => t.id === event.active.id);
    setActiveTask(task ?? null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;

    const activeTaskItem = items.find((t) => t.id === active.id);
    if (!activeTaskItem) return;

    const overColumn = COLUMNS.some((c) => c.id === over.id)
      ? (over.id as TaskColumn)
      : items.find((t) => t.id === over.id)?.column;

    if (overColumn && overColumn !== activeTaskItem.column) {
      update(activeTaskItem.id, { column: overColumn });
    }
  };

  return (
    <div>
      <PageHeader
        title={t.tasks.title}
        description={t.tasks.subtitle}
        actions={
          <Button variant="gradient" size="sm" onClick={() => openCreate("backlog")}>
            <Plus className="h-4 w-4" /> {t.tasks.newTask}
          </Button>
        }
      />

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              id={column.id}
              title={t.tasks[column.labelKey]}
              accentClassName={column.accentClassName}
              tasks={items.filter((task) => task.column === column.id)}
              onAddTask={() => openCreate(column.id)}
              onEditTask={openEdit}
              onDeleteTask={handleDelete}
            />
          ))}
        </div>
        <DragOverlay>
          {activeTask && <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} />}
        </DragOverlay>
      </DndContext>

      <TaskFormDialog open={dialogOpen} onOpenChange={setDialogOpen} onSubmit={handleSubmit} initialTask={editing} />
    </div>
  );
}
