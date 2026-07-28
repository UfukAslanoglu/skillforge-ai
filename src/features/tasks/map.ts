import type { Database } from "@/types/database";
import type { Priority, Task, TaskColumn } from "@/types";

type TaskRow = Database["public"]["Tables"]["tasks"]["Row"];

export function rowToTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    column: row.column_key as TaskColumn,
    priority: row.priority as Priority,
    dueDate: row.due_date,
    reminder: row.reminder,
    projectId: row.project_id ?? undefined,
    createdAt: row.created_at,
  };
}

export function taskToInsertRow(task: Task, userId: string): Database["public"]["Tables"]["tasks"]["Insert"] {
  return {
    id: task.id,
    user_id: userId,
    project_id: task.projectId ?? null,
    title: task.title,
    description: task.description ?? null,
    column_key: task.column,
    priority: task.priority,
    due_date: task.dueDate,
    reminder: task.reminder,
  };
}

export function taskPatchToUpdateRow(patch: Partial<Task>): Database["public"]["Tables"]["tasks"]["Update"] {
  const update: Database["public"]["Tables"]["tasks"]["Update"] = {};
  if (patch.title !== undefined) update.title = patch.title;
  if (patch.description !== undefined) update.description = patch.description ?? null;
  if (patch.column !== undefined) update.column_key = patch.column;
  if (patch.priority !== undefined) update.priority = patch.priority;
  if (patch.dueDate !== undefined) update.due_date = patch.dueDate;
  if (patch.reminder !== undefined) update.reminder = patch.reminder;
  if (patch.projectId !== undefined) update.project_id = patch.projectId ?? null;
  return update;
}
