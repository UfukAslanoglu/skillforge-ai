import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { taskSchema, type TaskFormValues } from "@/features/tasks/schemas";
import { useLanguage } from "@/hooks/use-language";
import type { Task, Priority } from "@/types";

interface TaskFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: TaskFormValues) => void;
  initialTask?: Task | null;
  /** Pre-fills the due date field (YYYY-MM-DD) when creating a brand new task, e.g. from the calendar. Ignored when initialTask is set. */
  initialDueDate?: string;
}

function toFormValues(task?: Task | null, initialDueDate?: string): Partial<TaskFormValues> {
  if (!task) return { priority: "medium", reminder: false, dueDate: initialDueDate ?? "" };
  return {
    title: task.title,
    description: task.description,
    priority: task.priority,
    dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    reminder: task.reminder,
  };
}

export function TaskFormDialog({ open, onOpenChange, onSubmit, initialTask, initialDueDate }: TaskFormDialogProps) {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({ resolver: zodResolver(taskSchema), defaultValues: toFormValues(initialTask, initialDueDate) });

  useEffect(() => {
    if (open) reset(toFormValues(initialTask, initialDueDate));
  }, [open, initialTask, initialDueDate, reset]);

  const submit = (values: TaskFormValues) => {
    onSubmit(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{initialTask ? t.forms.editTask : t.forms.newTaskTitle}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title">{t.forms.title}</Label>
            <Input id="title" placeholder="Wire OpenAI streaming responses" {...register("title")} />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">{t.forms.description}</Label>
            <Textarea id="description" placeholder="Optional details" {...register("description")} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>{t.forms.priority}</Label>
              <Controller
                control={control}
                name="priority"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(["low", "medium", "high", "urgent"] as Priority[]).map((priority) => (
                        <SelectItem key={priority} value={priority}>{t.priority[priority]}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dueDate">{t.forms.dueDate}</Label>
              <Input id="dueDate" type="date" {...register("dueDate")} />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border px-3.5 py-2.5">
            <Label htmlFor="reminder" className="cursor-pointer">{t.forms.reminder}</Label>
            <Controller
              control={control}
              name="reminder"
              render={({ field }) => <Switch id="reminder" checked={field.value} onCheckedChange={field.onChange} />}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" variant="gradient" disabled={isSubmitting}>
              {initialTask ? t.common.save : t.forms.newTaskTitle}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
