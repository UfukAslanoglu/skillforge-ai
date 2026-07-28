import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { rowsToHabit, habitToInsertRow, todayDateOnly } from "@/features/habits/map";
import { isSameDay } from "@/features/habits/utils";
import type { Habit } from "@/types";

const QUERY_KEY = ["habits"];

export function useHabits() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id;
  const requireAuth = useRequireAuth();

  const query = useQuery({
    queryKey: [...QUERY_KEY, userId],
    queryFn: async () => {
      const [habitsRes, completionsRes] = await Promise.all([
        supabase.from("habits").select("*").eq("user_id", userId!).order("created_at", { ascending: false }),
        supabase.from("habit_completions").select("*").eq("user_id", userId!),
      ]);
      if (habitsRes.error) throw habitsRes.error;
      if (completionsRes.error) throw completionsRes.error;
      return habitsRes.data.map((row) => rowsToHabit(row, completionsRes.data));
    },
    enabled: Boolean(userId),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, userId] });

  const addMutation = useMutation({
    mutationFn: async (habit: Habit) => {
      const { error } = await supabase.from("habits").insert(habitToInsertRow(habit, userId!));
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const removeMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("habits").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const toggleTodayMutation = useMutation({
    mutationFn: async (id: string) => {
      const habit = (query.data ?? []).find((h) => h.id === id);
      const today = new Date();
      const alreadyDone = habit?.completions.some((c) => isSameDay(c, today));

      if (alreadyDone) {
        const { error } = await supabase
          .from("habit_completions")
          .delete()
          .eq("habit_id", id)
          .eq("completed_on", todayDateOnly());
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("habit_completions")
          .insert({ habit_id: id, user_id: userId!, completed_on: todayDateOnly() });
        if (error) throw error;
      }
    },
    onSuccess: invalidate,
  });

  return {
    items: query.data ?? [],
    isLoading: query.isLoading,
    add: (habit: Habit) => requireAuth(() => addMutation.mutate(habit)),
    remove: (id: string) => requireAuth(() => removeMutation.mutate(id)),
    toggleToday: (id: string) => requireAuth(() => toggleTodayMutation.mutate(id)),
    isSameDay,
  };
}
