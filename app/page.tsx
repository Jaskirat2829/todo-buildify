"use client";

import { useState, useCallback } from "react";
import type { Todo, FilterType, Priority, Category } from "@/lib/todo-types";
import { TodoHeader } from "@/components/todo/todo-header";
import { TodoInput } from "@/components/todo/todo-input";
import { TodoList } from "@/components/todo/todo-list";

const SAMPLE_TODOS: Todo[] = [
  {
    id: "1",
    text: "Review project proposal and add feedback",
    completed: false,
    priority: "high",
    category: "work",
    createdAt: new Date(),
    dueDate: new Date().toISOString().split("T")[0],
  },
  {
    id: "2",
    text: "Go for a 30-minute run",
    completed: true,
    priority: "medium",
    category: "health",
    createdAt: new Date(),
  },
  {
    id: "3",
    text: "Read chapter 5 of Atomic Habits",
    completed: false,
    priority: "low",
    category: "learning",
    createdAt: new Date(),
    dueDate: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 2);
      return d.toISOString().split("T")[0];
    })(),
  },
  {
    id: "4",
    text: "Buy groceries — milk, eggs, bread",
    completed: false,
    priority: "medium",
    category: "personal",
    createdAt: new Date(),
  },
];

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(SAMPLE_TODOS);
  const [filter, setFilter] = useState<FilterType>("all");

  const addTodo = useCallback(
    (text: string, priority: Priority, category: Category, dueDate?: string) => {
      setTodos((prev) => [
        {
          id: crypto.randomUUID(),
          text,
          completed: false,
          priority,
          category,
          createdAt: new Date(),
          dueDate,
        },
        ...prev,
      ]);
    },
    []
  );

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const editTodo = useCallback((id: string, text: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, []);

  return (
    <main className="min-h-screen bg-background font-sans">
      <div className="max-w-lg mx-auto px-4 py-10 sm:py-16">
        <TodoHeader todos={todos} filter={filter} setFilter={setFilter} />
        <TodoInput onAdd={addTodo} />
        <TodoList
          todos={todos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          onClearCompleted={clearCompleted}
        />
      </div>
    </main>
  );
}
