"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { todoSchema, updateTodoSchema } from "@/lib/validations";

export async function createTodo(formData: FormData) {
  try {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const dueDateStr = formData.get("dueDate") as string;

    const dueDate = dueDateStr ? new Date(dueDateStr) : null;

    const validated = todoSchema.parse({
      title,
      description,
      dueDate,
    });

    const todo = await prisma.todo.create({
      data: {
        title: validated.title,
        description: validated.description,
        dueDate: validated.dueDate,
      },
    });

    revalidatePath("/");
    return { success: true, todo };
  } catch (error) {
    console.error("Failed to create todo:", error);
    return { success: false, error: "Failed to create todo" };
  }
}

export async function updateTodo(id: string, data: Partial<{
  title: string;
  description: string | null;
  dueDate: Date | null;
}>) {
  try {
    const validated = updateTodoSchema.parse({ id, ...data });

    const todo = await prisma.todo.update({
      where: { id: validated.id },
      data: {
        title: validated.title,
        description: validated.description,
        dueDate: validated.dueDate,
      },
    });

    revalidatePath("/");
    return { success: true, todo };
  } catch (error) {
    console.error("Failed to update todo:", error);
    return { success: false, error: "Failed to update todo" };
  }
}

export async function deleteTodo(id: string) {
  try {
    await prisma.todo.delete({
      where: { id },
    });

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete todo:", error);
    return { success: false, error: "Failed to delete todo" };
  }
}

export async function toggleComplete(id: string, completed: boolean) {
  try {
    const todo = await prisma.todo.update({
      where: { id },
      data: {
        completed,
        completedAt: completed ? new Date() : null,
      },
    });

    revalidatePath("/");
    return { success: true, todo };
  } catch (error) {
    console.error("Failed to toggle todo:", error);
    return { success: false, error: "Failed to toggle todo" };
  }
}

export async function getTodos() {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: [
        { completed: "asc" },
        { dueDate: "asc" },
        { createdAt: "desc" },
      ],
    });
    return todos;
  } catch (error) {
    console.error("Failed to fetch todos:", error);
    return [];
  }
}
