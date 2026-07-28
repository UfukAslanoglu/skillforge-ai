import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  dueDate: z.string().optional(),
  reminder: z.boolean().optional(),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
