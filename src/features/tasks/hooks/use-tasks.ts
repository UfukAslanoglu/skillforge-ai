import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { rowToTask, taskToInsertRow, taskPatchToUpdateRow } from "@/features/tasks/map";
import type { Task } from "@/types";

const QUERY_KEY = ["tasks"];

export function useTasks() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id;
  const requireAuth = useRequireAuth();

  const query = useQuery({
    queryKey: [...QUERY_KEY, userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", userId!)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data.map(rowToTask);
    },
    enabled: Boolean(userId),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, userId] });

  const addMutation = useMutation({
    mutationFn: async (task: Task) => {
      const { error } = await supabase.from("tasks").insert(taskToInsertRow(task, userId!));
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Task> }) => {
      const { error } = await supabase.from("tasks").update(taskPatchToUpdateRow(patch)).eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const removeMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("tasks").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  return {
    items: query.data ?? [],
    isLoading: query.isLoading,
    add: (task: Task) => requireAuth(() => addMutation.mutate(task)),
    update: (id: string, patch: Partial<Task>) => requireAuth(() => updateMutation.mutate({ id, patch })),
    remove: (id: string) => requireAuth(() => removeMutation.mutate(id)),
  };
}
