"use client";

import { CheckSquare } from "lucide-react";
import type { Todo, FilterType } from "@/lib/todo-types";

interface TodoHeaderProps {
  todos: Todo[];
  filter: FilterType;
  setFilter: (f: FilterType) => void;
}

const filters: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export function TodoHeader({ todos, filter, setFilter }: TodoHeaderProps) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;

  return (
    <header className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
          <CheckSquare className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground font-sans">
          Taskly
        </h1>
      </div>
      <p className="text-muted-foreground text-sm font-sans mb-6">
        {active === 0
          ? "All tasks complete — great work!"
          : `${active} task${active !== 1 ? "s" : ""} remaining`}
      </p>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Total", value: total, color: "text-foreground" },
          { label: "Active", value: active, color: "text-primary" },
          { label: "Done", value: completed, color: "text-muted-foreground" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-card border border-border rounded-lg p-3 text-center"
          >
            <div className={`text-2xl font-bold font-sans ${stat.color}`}>
              {stat.value}
            </div>
            <div className="text-xs text-muted-foreground font-sans mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-muted rounded-lg p-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`flex-1 text-sm py-1.5 px-3 rounded-md font-sans font-medium transition-all duration-150 ${
              filter === f.value
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </header>
  );
}
