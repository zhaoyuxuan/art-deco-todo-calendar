"use client";

import { useState } from "react";
import { toggleComplete, deleteTodo } from "@/app/actions/todos";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { format } from "date-fns";

interface TodoItemProps {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date | null;
  completed: boolean;
}

export function TodoItem({ id, title, description, dueDate, completed }: TodoItemProps) {
  const [isCompleted, setIsCompleted] = useState(completed);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleToggle(checked: boolean) {
    setIsCompleted(checked);
    await toggleComplete(id, checked);
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this todo?")) return;

    setIsDeleting(true);
    await deleteTodo(id);
  }

  if (isDeleting) {
    return null;
  }

  return (
    <div className="flex items-start gap-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
      <Checkbox
        checked={isCompleted}
        onCheckedChange={handleToggle}
        className="mt-1"
      />
      <div className="flex-1 space-y-1">
        <h3 className={`font-medium ${isCompleted ? "line-through text-muted-foreground" : ""}`}>
          {title}
        </h3>
        {description && (
          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        )}
        {dueDate && (
          <p className="text-xs text-muted-foreground">
            Due: {format(new Date(dueDate), "MMM d, yyyy")}
          </p>
        )}
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        className="text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
