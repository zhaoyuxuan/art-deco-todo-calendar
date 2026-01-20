"use client";

import { useState } from "react";
import { MonthNavigation } from "./month-navigation";
import { CalendarGrid } from "./calendar-grid";
import { groupTodosByDate, getPreviousMonth, getNextMonth } from "@/lib/calendar-utils";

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

interface CalendarViewProps {
  todos: Todo[];
}

export function CalendarView({ todos }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Filter todos with due dates
  const scheduledTodos = todos.filter((todo) => todo.dueDate !== null);

  // Group todos by date
  const todosByDate = groupTodosByDate(scheduledTodos);

  // Count backlog items
  const backlogCount = todos.filter((todo) => todo.dueDate === null).length;

  const handlePreviousMonth = () => {
    setCurrentMonth((prev) => getPreviousMonth(prev));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => getNextMonth(prev));
  };

  const handleToday = () => {
    setCurrentMonth(new Date());
  };

  return (
    <div className="space-y-4">
      <MonthNavigation
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
        onPreviousMonth={handlePreviousMonth}
        onNextMonth={handleNextMonth}
        onToday={handleToday}
      />

      {scheduledTodos.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-muted/20">
          <p className="text-muted-foreground mb-2">No scheduled todos</p>
          <p className="text-sm text-muted-foreground">
            Click &quot;New Todo&quot; to create your first task
          </p>
        </div>
      ) : (
        <CalendarGrid month={currentMonth} todosByDate={todosByDate} />
      )}

      {backlogCount > 0 && (
        <p className="text-sm text-muted-foreground text-center">
          <a href="/backlog" className="hover:text-foreground underline">
            View {backlogCount} backlog item{backlogCount !== 1 ? "s" : ""}
          </a>
        </p>
      )}
    </div>
  );
}
