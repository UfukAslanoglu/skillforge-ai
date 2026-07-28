import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { rowToNote, noteToInsertRow, notePatchToUpdateRow } from "@/features/notes/map";
import type { Note } from "@/types";

const QUERY_KEY = ["notes"];

export function useNotes() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id;
  const requireAuth = useRequireAuth();

  const query = useQuery({
    queryKey: [...QUERY_KEY, userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .eq("user_id", userId!)
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data.map(rowToNote);
    },
    enabled: Boolean(userId),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, userId] });

  const addMutation = useMutation({
    mutationFn: async (note: Note) => {
      const { error } = await supabase.from("notes").insert(noteToInsertRow(note, userId!));
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Note> }) => {
      const { error } = await supabase.from("notes").update(notePatchToUpdateRow(patch)).eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const removeMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("notes").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  return {
    items: query.data ?? [],
    isLoading: query.isLoading,
    add: (note: Note) => requireAuth(() => addMutation.mutate(note)),
    update: (id: string, patch: Partial<Note>) => requireAuth(() => updateMutation.mutate({ id, patch })),
    remove: (id: string) => requireAuth(() => removeMutation.mutate(id)),
  };
}
