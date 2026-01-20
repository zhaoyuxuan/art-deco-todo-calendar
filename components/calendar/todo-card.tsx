"use client";

import { useState } from "react";
import { toggleComplete } from "@/app/actions/todos";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface TodoCardProps {
  todo: {
    id: string;
    title: string;
    completed: boolean;
  };
  compact?: boolean;
}

export function TodoCard({ todo, compact = true }: TodoCardProps) {
  const [isCompleted, setIsCompleted] = useState(todo.completed);

  async function handleToggle(checked: boolean) {
    setIsCompleted(checked);
    await toggleComplete(todo.id, checked);
  }

  return (
    <div
      className={cn(
        "flex items-center gap-2 border-l-[3px] transition-all duration-300 relative group",
        compact ? "py-1.5 px-2.5 text-xs" : "py-2 px-3 text-sm",
        "bg-gradient-to-r from-card to-primary/5 hover:from-primary/10 hover:to-primary/15",
        "shadow-sm hover:shadow-md",
        isCompleted ? "border-muted-foreground/30" : "border-primary"
      )}
    >
      <Checkbox
        checked={isCompleted}
        onCheckedChange={handleToggle}
        className={cn(
          "h-3.5 w-3.5 shrink-0 border-2",
          isCompleted ? "border-muted-foreground" : "border-primary data-[state=checked]:bg-primary"
        )}
      />
      <span
        className={cn(
          "truncate flex-1 font-medium tracking-wide",
          isCompleted && "line-through opacity-50 text-muted-foreground"
        )}
      >
        {todo.title}
      </span>

      {/* Golden Accent on Hover */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-primary transition-all duration-300 group-hover:h-full opacity-0 group-hover:opacity-100"></div>
    </div>
  );
}
