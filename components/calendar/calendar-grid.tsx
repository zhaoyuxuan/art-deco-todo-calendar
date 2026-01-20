"use client";

import { CalendarDay } from "./calendar-day";
import { generateCalendarDays, getDateKey, isDateToday, isDateInMonth } from "@/lib/calendar-utils";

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

interface CalendarGridProps {
  month: Date;
  todosByDate: Map<string, Todo[]>;
}

const DAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarGrid({ month, todosByDate }: CalendarGridProps) {
  const days = generateCalendarDays(month);

  return (
    <div className="space-y-4">
      {/* Art Deco Day Headers with Golden Accents */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {DAY_HEADERS.map((day) => (
          <div
            key={day}
            className="text-center relative"
          >
            <div className="font-display text-base font-bold tracking-widest text-foreground py-3 border-b-2 border-primary/30 uppercase">
              {day}
            </div>
            {/* Decorative Diamond Under Each Day */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
              <div className="w-1.5 h-1.5 bg-primary rotate-45"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar Grid with Art Deco Spacing */}
      <div className="grid grid-cols-7 gap-3 p-4 rounded-lg bg-gradient-to-br from-muted/20 to-transparent">
        {days.map((date) => {
          const dateKey = getDateKey(date);
          const todosForDay = todosByDate.get(dateKey) || [];
          const isToday = isDateToday(date);
          const isCurrentMonth = isDateInMonth(date, month);

          return (
            <CalendarDay
              key={date.toString()}
              date={date}
              todos={todosForDay}
              isCurrentMonth={isCurrentMonth}
              isToday={isToday}
            />
          );
        })}
      </div>
    </div>
  );
}
