import { getTodos } from "@/app/actions/todos";
import { CalendarView } from "@/components/calendar/calendar-view";
import { TodoList } from "@/components/todos/todo-list";
import { ViewToggle } from "@/components/calendar/view-toggle";

interface DashboardPageProps {
  searchParams: Promise<{ view?: string }>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const view = params.view || "calendar";
  const todos = await getTodos();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold mb-2">Your Todos</h2>
          <p className="text-muted-foreground text-sm">
            Manage your tasks and stay organized
          </p>
        </div>
        <ViewToggle currentView={view as "list" | "calendar"} />
      </div>

      {view === "calendar" ? (
        <CalendarView todos={todos} />
      ) : (
        <TodoList todos={todos} />
      )}
    </div>
  );
}
