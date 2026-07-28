import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(2, "Name is required"),
  description: z.string().max(400, "Keep it under 400 characters").optional(),
  status: z.enum(["not-started", "in-progress", "completed", "blocked", "archived"]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  progress: z.coerce.number().min(0).max(100),
  tags: z.string().optional(),
  techStack: z.string().optional(),
  deadline: z.string().optional(),
  githubUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  liveUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;
