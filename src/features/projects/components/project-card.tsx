import { motion } from "framer-motion";
import { Code2, ExternalLink, MoreVertical, Pencil, Trash2, Calendar } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";
import type { Project } from "@/types";

const statusVariant = {
  "not-started": "secondary",
  "in-progress": "accent",
  completed: "success",
  blocked: "danger",
  archived: "outline",
} as const;

const priorityVariant = { low: "secondary", medium: "accent", high: "warning", urgent: "danger" } as const;

interface ProjectCardProps {
  project: Project;
  onEdit: () => void;
  onDelete: () => void;
  delay?: number;
}

export function ProjectCard({ project, onEdit, onDelete, delay = 0 }: ProjectCardProps) {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
    >
      <Card className="flex h-full flex-col hover:shadow-[var(--shadow-premium-md)] transition-shadow">
        <CardHeader className="flex-row items-start justify-between space-y-0 pb-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{project.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm" className="shrink-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit}>
                <Pencil className="h-4 w-4" /> {t.common.edit}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
                <Trash2 className="h-4 w-4" /> {t.common.delete}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>

        <CardContent className="flex-1 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant={statusVariant[project.status]}>{t.status[project.status]}</Badge>
            <Badge variant={priorityVariant[project.priority]}>{t.priority[project.priority]}</Badge>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t.common.progress}</span>
              <span>{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-1.5" />
          </div>

          {project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="outline" className="text-[10px]">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex items-center justify-between border-t border-border pt-4">
          {project.deadline ? (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" /> {formatDate(project.deadline)}
            </span>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-1">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent-surface hover:text-foreground">
                <Code2 className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent-surface hover:text-foreground">
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
