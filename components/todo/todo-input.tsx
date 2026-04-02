"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Priority, Category } from "@/lib/todo-types";

interface TodoInputProps {
  onAdd: (text: string, priority: Priority, category: Category, dueDate?: string) => void;
}

const priorities: { label: string; value: Priority; color: string }[] = [
  { label: "Low", value: "low", color: "text-muted-foreground" },
  { label: "Med", value: "medium", color: "text-[oklch(0.75_0.18_60)]" },
  { label: "High", value: "high", color: "text-destructive-foreground" },
];

const categories: { label: string; value: Category; emoji: string }[] = [
  { label: "Personal", value: "personal", emoji: "👤" },
  { label: "Work", value: "work", emoji: "💼" },
  { label: "Health", value: "health", emoji: "🏃" },
  { label: "Learning", value: "learning", emoji: "📚" },
  { label: "Other", value: "other", emoji: "📌" },
];

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState<Category>("personal");
  const [dueDate, setDueDate] = useState("");
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim(), priority, category, dueDate || undefined);
    setText("");
    setDueDate("");
    setPriority("medium");
    setCategory("personal");
    setExpanded(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="bg-card border border-border rounded-xl overflow-hidden focus-within:border-primary transition-colors duration-150">
        {/* Main input */}
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="submit"
            className="w-7 h-7 rounded-full border-2 border-border flex items-center justify-center flex-shrink-0 hover:border-primary hover:bg-primary/10 transition-all duration-150 group"
            aria-label="Add task"
          >
            <Plus className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setExpanded(true)}
            placeholder="Add a new task..."
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm font-sans outline-none"
          />
        </div>

        {/* Expanded options */}
        {expanded && (
          <div className="border-t border-border px-4 py-3 space-y-3">
            {/* Priority */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-sans w-16">Priority</span>
              <div className="flex gap-1">
                {priorities.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    className={`text-xs px-3 py-1 rounded-md font-sans font-medium border transition-all duration-100 ${
                      priority === p.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-sans w-16">Category</span>
              <div className="flex gap-1 flex-wrap">
                {categories.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setCategory(c.value)}
                    className={`text-xs px-2.5 py-1 rounded-md font-sans border transition-all duration-100 ${
                      category === c.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-transparent border-border text-muted-foreground hover:border-muted-foreground"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Due date */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-sans w-16">Due date</span>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="bg-input border border-border rounded-md text-xs text-foreground px-2 py-1 font-sans outline-none focus:border-primary transition-colors [color-scheme:dark]"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="text-xs text-muted-foreground hover:text-foreground font-sans mr-3 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-xs bg-primary text-primary-foreground px-4 py-1.5 rounded-md font-sans font-medium hover:opacity-90 transition-opacity"
              >
                Add Task
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
