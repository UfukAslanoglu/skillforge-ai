import { useCallback, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { seedRoadmap } from "@/lib/seed-data";

const QUERY_KEY = ["roadmap-progress"];

export function useRoadmapProgress() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id;
  const requireAuth = useRequireAuth();

  const query = useQuery({
    queryKey: [...QUERY_KEY, userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("roadmap_progress").select("lesson_id").eq("user_id", userId!);
      if (error) throw error;
      return data.map((row) => row.lesson_id);
    },
    enabled: Boolean(userId),
  });

  const completedIds = useMemo(() => query.data ?? [], [query.data]);
  const flatLessons = useMemo(() => seedRoadmap.flatMap((milestone) => milestone.lessons), []);

  const toggleMutation = useMutation({
    mutationFn: async (lessonId: string) => {
      if (completedIds.includes(lessonId)) {
        const { error } = await supabase
          .from("roadmap_progress")
          .delete()
          .eq("user_id", userId!)
          .eq("lesson_id", lessonId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("roadmap_progress").insert({ user_id: userId!, lesson_id: lessonId });
        if (error) throw error;
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, userId] }),
  });

  const getLessonState = useCallback(
    (lessonId: string): "completed" | "unlocked" | "locked" => {
      if (completedIds.includes(lessonId)) return "completed";
      const index = flatLessons.findIndex((lesson) => lesson.id === lessonId);
      if (index === 0) return "unlocked";
      const previous = flatLessons[index - 1];
      return previous && completedIds.includes(previous.id) ? "unlocked" : "locked";
    },
    [completedIds, flatLessons]
  );

  const toggleLesson = useCallback((lessonId: string) => requireAuth(() => toggleMutation.mutate(lessonId)), [toggleMutation, requireAuth]);

  const milestoneProgress = useCallback(
    (milestoneId: string) => {
      const milestone = seedRoadmap.find((m) => m.id === milestoneId);
      if (!milestone) return 0;
      const done = milestone.lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
      return Math.round((done / milestone.lessons.length) * 100);
    },
    [completedIds]
  );

  return { completedIds, getLessonState, toggleLesson, milestoneProgress };
}
