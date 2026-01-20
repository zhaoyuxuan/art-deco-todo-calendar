import { getTodos } from "@/app/actions/todos";
import { TodoItem } from "@/components/todos/todo-item";

export default async function BacklogPage() {
  const todos = await getTodos();
  const backlogTodos = todos.filter((todo) => !todo.dueDate);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Backlog</h2>
        <p className="text-muted-foreground text-sm">
          Todos without a due date
        </p>
      </div>

      <div className="space-y-3">
        {backlogTodos.length === 0 ? (
          <div className="text-center py-12 border rounded-lg bg-muted/20">
            <p className="text-muted-foreground mb-2">No backlog items</p>
            <p className="text-sm text-muted-foreground">
              All your todos have due dates!
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {backlogTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                id={todo.id}
                title={todo.title}
                description={todo.description}
                dueDate={todo.dueDate}
                completed={todo.completed}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
