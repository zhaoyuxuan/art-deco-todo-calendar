import { z } from "zod";

export const todoSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().max(1000, "Description too long").optional(),
  dueDate: z.date().optional().nullable(),
});

export const updateTodoSchema = todoSchema.partial().extend({
  id: z.string(),
});

export const toggleCompleteSchema = z.object({
  id: z.string(),
  completed: z.boolean(),
});

export type TodoFormData = z.infer<typeof todoSchema>;
export type UpdateTodoData = z.infer<typeof updateTodoSchema>;
