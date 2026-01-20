import { TodoItem } from "./todo-item";

interface Todo {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date | null;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
}

export function TodoList({ todos }: TodoListProps) {
  return (
    <div className="space-y-3">
      {todos.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-muted/20">
          <p className="text-muted-foreground mb-2">No todos yet</p>
          <p className="text-sm text-muted-foreground">
            Click the &quot;New Todo&quot; button to create your first task
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {todos.map((todo) => (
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
  );
}
