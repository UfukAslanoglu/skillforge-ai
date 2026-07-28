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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { z } from "zod";
import { projectSchema, type ProjectFormValues } from "@/features/projects/schemas";
import { useLanguage } from "@/hooks/use-language";
import type { Project, Status, Priority } from "@/types";

interface ProjectFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: ProjectFormValues) => void;
  initialProject?: Project | null;
}

function toFormValues(project?: Project | null): Partial<ProjectFormValues> {
  if (!project) {
    return { status: "not-started", priority: "medium", progress: 0 };
  }
  return {
    name: project.name,
    description: project.description,
    status: project.status,
    priority: project.priority,
    progress: project.progress,
    tags: project.tags.join(", "),
    techStack: project.techStack.join(", "),
    deadline: project.deadline ? project.deadline.slice(0, 10) : "",
    githubUrl: project.githubUrl ?? "",
    liveUrl: project.liveUrl ?? "",
  };
}

export function ProjectFormDialog({ open, onOpenChange, onSubmit, initialProject }: ProjectFormDialogProps) {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof projectSchema>, unknown, ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: toFormValues(initialProject),
  });

  useEffect(() => {
    if (open) reset(toFormValues(initialProject));
  }, [open, initialProject, reset]);

  const submit = (values: ProjectFormValues) => {
    onSubmit(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialProject ? t.forms.editProject : t.forms.newProject}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">{t.forms.name}</Label>
            <Input id="name" placeholder="AI Resume Builder" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">{t.forms.description}</Label>
            <Textarea id="description" placeholder="What is this project about?" {...register("description")} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>{t.forms.status}</Label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(["not-started", "in-progress", "completed", "blocked", "archived"] as Status[]).map((status) => (
                        <SelectItem key={status} value={status}>{t.status[status]}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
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
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="progress">{t.forms.progressPercent}</Label>
              <Input id="progress" type="number" min={0} max={100} {...register("progress")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="deadline">{t.forms.deadline}</Label>
              <Input id="deadline" type="date" {...register("deadline")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="techStack">{t.forms.techStack}</Label>
            <Input id="techStack" placeholder="React, TypeScript, Supabase" {...register("techStack")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tags">{t.forms.tags}</Label>
            <Input id="tags" placeholder="AI, SaaS" {...register("tags")} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="githubUrl">{t.forms.githubUrl}</Label>
              <Input id="githubUrl" placeholder="https://github.com/..." {...register("githubUrl")} />
              {errors.githubUrl && <p className="text-xs text-destructive">{errors.githubUrl.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="liveUrl">{t.forms.liveUrl}</Label>
              <Input id="liveUrl" placeholder="https://..." {...register("liveUrl")} />
              {errors.liveUrl && <p className="text-xs text-destructive">{errors.liveUrl.message}</p>}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" variant="gradient" disabled={isSubmitting}>
              {initialProject ? t.common.save : t.forms.newProject}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
