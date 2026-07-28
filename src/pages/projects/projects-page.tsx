import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { FolderKanban, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProjectCard } from "@/features/projects/components/project-card";
import { ProjectFormDialog } from "@/features/projects/components/project-form-dialog";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { useLanguage } from "@/hooks/use-language";
import type { ProjectFormValues } from "@/features/projects/schemas";
import type { Project, Status } from "@/types";

function toProject(values: ProjectFormValues, existing?: Project | null): Project {
  const now = new Date().toISOString();
  return {
    id: existing?.id ?? crypto.randomUUID(),
    name: values.name,
    description: values.description ?? "",
    status: values.status,
    priority: values.priority,
    progress: values.progress,
    tags: values.tags ? values.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    techStack: values.techStack ? values.techStack.split(",").map((t) => t.trim()).filter(Boolean) : [],
    deadline: values.deadline ? new Date(values.deadline).toISOString() : null,
    githubUrl: values.githubUrl || undefined,
    liveUrl: values.liveUrl || undefined,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

const STATUS_OPTIONS: Status[] = ["not-started", "in-progress", "completed", "blocked", "archived"];

export function ProjectsPage() {
  const { items, isLoading, add, update, remove } = useProjects();
  const { t } = useLanguage();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return items.filter((project) => {
      const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [items, search, statusFilter]);

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    setDialogOpen(true);
  };

  const handleSubmit = (values: ProjectFormValues) => {
    if (editing) {
      update(editing.id, toProject(values, editing));
      toast.success(t.common.save);
    } else {
      add(toProject(values));
      toast.success(t.projects.newProject);
    }
  };

  const handleDelete = (project: Project) => {
    remove(project.id);
    toast(t.common.delete, { description: project.name });
  };

  return (
    <div>
      <PageHeader
        title={t.projects.title}
        description={t.projects.subtitle}
        actions={
          <Button variant="gradient" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" /> {t.projects.newProject}
          </Button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder={t.projects.searchPlaceholder} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="sm:w-48"><SelectValue placeholder={t.projects.filterStatus} /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.projects.allStatuses}</SelectItem>
            {STATUS_OPTIONS.map((status) => (
              <SelectItem key={status} value={status}>{t.status[status]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading && items.length === 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-48 w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title={items.length === 0 ? t.projects.emptyTitle : t.projects.emptyFilteredTitle}
          description={items.length === 0 ? t.projects.emptyDesc : t.projects.emptyFilteredDesc}
          actionLabel={items.length === 0 ? t.projects.newProject : undefined}
          onAction={items.length === 0 ? openCreate : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                delay={index * 0.05}
                onEdit={() => openEdit(project)}
                onDelete={() => handleDelete(project)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <ProjectFormDialog open={dialogOpen} onOpenChange={setDialogOpen} onSubmit={handleSubmit} initialProject={editing} />
    </div>
  );
}
