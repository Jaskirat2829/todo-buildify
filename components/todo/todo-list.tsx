"use client";

import { ClipboardList } from "lucide-react";
import type { Todo, FilterType } from "@/lib/todo-types";
import { TodoItem } from "./todo-item";

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onClearCompleted: () => void;
}

export function TodoList({
  todos,
  filter,
  onToggle,
  onDelete,
  onEdit,
  onClearCompleted,
}: TodoListProps) {
  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  if (filtered.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl flex flex-col items-center justify-center py-16 text-center px-6">
        <ClipboardList className="w-10 h-10 text-muted-foreground mb-3 opacity-50" />
        <p className="text-sm text-muted-foreground font-sans">
          {filter === "completed"
            ? "No completed tasks yet"
            : filter === "active"
            ? "All tasks are completed!"
            : "No tasks yet — add one above"}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {filtered.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>

      {completedCount > 0 && filter !== "completed" && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={onClearCompleted}
            className="text-xs text-muted-foreground hover:text-destructive font-sans transition-colors"
          >
            Clear {completedCount} completed
          </button>
        </div>
      )}
    </div>
  );
}
