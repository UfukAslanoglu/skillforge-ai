import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { rowToProject, projectToInsertRow, projectPatchToUpdateRow } from "@/features/projects/map";
import type { Project } from "@/types";

const QUERY_KEY = ["projects"];

export function useProjects() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id;
  const requireAuth = useRequireAuth();

  const query = useQuery({
    queryKey: [...QUERY_KEY, userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", userId!)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data.map(rowToProject);
    },
    enabled: Boolean(userId),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, userId] });

  const addMutation = useMutation({
    mutationFn: async (project: Project) => {
      const { error } = await supabase.from("projects").insert(projectToInsertRow(project, userId!));
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Project> }) => {
      const { error } = await supabase.from("projects").update(projectPatchToUpdateRow(patch)).eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const removeMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  return {
    items: query.data ?? [],
    isLoading: query.isLoading,
    add: (project: Project) => requireAuth(() => addMutation.mutate(project)),
    update: (id: string, patch: Partial<Project>) => requireAuth(() => updateMutation.mutate({ id, patch })),
    remove: (id: string) => requireAuth(() => removeMutation.mutate(id)),
  };
}
