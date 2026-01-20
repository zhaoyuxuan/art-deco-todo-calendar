"use client";

import { format } from "date-fns";
import { TodoCard } from "./todo-card";
import { cn } from "@/lib/utils";

interface Todo {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date | null;
  completed: boolean;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

interface CalendarDayProps {
  date: Date;
  todos: Todo[];
  isCurrentMonth: boolean;
  isToday: boolean;
}

const MAX_VISIBLE_TODOS = 3;

export function CalendarDay({ date, todos, isCurrentMonth, isToday }: CalendarDayProps) {
  const dayNumber = format(date, "d");
  const visibleTodos = todos.slice(0, MAX_VISIBLE_TODOS);
  const remainingCount = todos.length - MAX_VISIBLE_TODOS;

  return (
    <div
      className={cn(
        "border-2 p-3 min-h-28 flex flex-col transition-all duration-300 relative group",
        "hover:shadow-lg hover:border-primary/40 hover:-translate-y-0.5",
        "bg-gradient-to-br from-card via-card to-muted/20",
        isToday && "ring-4 ring-primary/50 bg-primary/10 shadow-xl shadow-primary/20 art-deco-corner",
        !isCurrentMonth && "opacity-40 grayscale"
      )}
      style={{
        borderColor: isToday ? "oklch(0.65 0.15 85)" : "oklch(0.80 0.03 85)"
      }}
    >
      {/* Art Deco Day Number */}
      <time
        dateTime={format(date, "yyyy-MM-dd")}
        className={cn(
          "text-lg font-bold mb-2 font-display tracking-wider",
          isCurrentMonth ? "text-foreground" : "text-muted-foreground",
          isToday && "text-primary text-2xl"
        )}
      >
        {dayNumber}
      </time>

      {/* Decorative Line Under Day Number */}
      {todos.length > 0 && (
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-2"></div>
      )}

      {/* Todos Container */}
      <div className="space-y-1.5 flex-1">
        {visibleTodos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={{
              id: todo.id,
              title: todo.title,
              completed: todo.completed,
            }}
            compact
          />
        ))}

        {remainingCount > 0 && (
          <button
            className="text-xs text-muted-foreground hover:text-primary transition-colors w-full text-left px-2 py-1 rounded hover:bg-primary/5 font-medium"
            onClick={() => {
              // Future: Open dialog with all todos for this day
            }}
          >
            ◇ {remainingCount} more
          </button>
        )}
      </div>

      {/* Corner Decoration for Today */}
      {isToday && (
        <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary rotate-45"></div>
      )}
    </div>
  );
}
