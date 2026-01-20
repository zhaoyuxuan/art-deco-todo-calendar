import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isToday,
  isSameMonth,
  addMonths,
  subMonths,
} from "date-fns";

export interface Todo {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date | null;
  completed: boolean;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Groups todos by their due date
 * @param todos - Array of todos to group
 * @returns Map with date keys (yyyy-MM-dd) and arrays of todos
 */
export function groupTodosByDate(todos: Todo[]): Map<string, Todo[]> {
  const grouped = new Map<string, Todo[]>();

  todos.forEach((todo) => {
    if (!todo.dueDate) return; // Skip backlog items

    // Key format: "yyyy-MM-dd" for consistent lookup
    const dateKey = format(new Date(todo.dueDate), "yyyy-MM-dd");

    if (!grouped.has(dateKey)) {
      grouped.set(dateKey, []);
    }

    grouped.get(dateKey)!.push(todo);
  });

  return grouped;
}

/**
 * Generates an array of all days to display in a calendar month view
 * Includes days from previous/next months to fill the grid
 * @param month - The month to generate days for
 * @returns Array of Date objects for the calendar grid
 */
export function generateCalendarDays(month: Date): Date[] {
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);

  // Get Sunday of the week containing the first day of the month
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });

  // Get Saturday of the week containing the last day of the month
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  // Generate all days in the range
  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
}

/**
 * Checks if a date is today
 * @param date - The date to check
 * @returns True if the date is today
 */
export function isDateToday(date: Date): boolean {
  return isToday(date);
}

/**
 * Checks if a date belongs to the specified month
 * @param date - The date to check
 * @param month - The month to compare against
 * @returns True if the date is in the same month
 */
export function isDateInMonth(date: Date, month: Date): boolean {
  return isSameMonth(date, month);
}

/**
 * Formats a date as "Month Year" (e.g., "January 2026")
 * @param date - The date to format
 * @returns Formatted month and year string
 */
export function formatMonthYear(date: Date): string {
  return format(date, "MMMM yyyy");
}

/**
 * Formats a date as a key for looking up todos (yyyy-MM-dd)
 * @param date - The date to format
 * @returns Date string in yyyy-MM-dd format
 */
export function getDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

/**
 * Gets the previous month
 * @param date - The current month date
 * @returns Date object for the previous month
 */
export function getPreviousMonth(date: Date): Date {
  return subMonths(date, 1);
}

/**
 * Gets the next month
 * @param date - The current month date
 * @returns Date object for the next month
 */
export function getNextMonth(date: Date): Date {
  return addMonths(date, 1);
}
