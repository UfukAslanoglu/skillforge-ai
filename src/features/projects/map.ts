import type { Database } from "@/types/database";
import type { Priority, Project, Status } from "@/types";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

export function rowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    status: row.status as Status,
    priority: row.priority as Priority,
    progress: row.progress,
    tags: row.tags,
    techStack: row.tech_stack,
    deadline: row.deadline,
    githubUrl: row.github_url ?? undefined,
    liveUrl: row.live_url ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function projectToInsertRow(project: Project, userId: string): Database["public"]["Tables"]["projects"]["Insert"] {
  return {
    id: project.id,
    user_id: userId,
    name: project.name,
    description: project.description,
    status: project.status,
    priority: project.priority,
    progress: project.progress,
    tags: project.tags,
    tech_stack: project.techStack,
    deadline: project.deadline,
    github_url: project.githubUrl ?? null,
    live_url: project.liveUrl ?? null,
  };
}

export function projectPatchToUpdateRow(patch: Partial<Project>): Database["public"]["Tables"]["projects"]["Update"] {
  const update: Database["public"]["Tables"]["projects"]["Update"] = {};
  if (patch.name !== undefined) update.name = patch.name;
  if (patch.description !== undefined) update.description = patch.description;
  if (patch.status !== undefined) update.status = patch.status;
  if (patch.priority !== undefined) update.priority = patch.priority;
  if (patch.progress !== undefined) update.progress = patch.progress;
  if (patch.tags !== undefined) update.tags = patch.tags;
  if (patch.techStack !== undefined) update.tech_stack = patch.techStack;
  if (patch.deadline !== undefined) update.deadline = patch.deadline;
  if (patch.githubUrl !== undefined) update.github_url = patch.githubUrl ?? null;
  if (patch.liveUrl !== undefined) update.live_url = patch.liveUrl ?? null;
  return update;
}
