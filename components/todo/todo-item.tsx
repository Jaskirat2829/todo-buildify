"use client";

import { useState } from "react";
import { Trash2, Calendar, Pencil, Check, X } from "lucide-react";
import type { Todo } from "@/lib/todo-types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const priorityDot: Record<string, string> = {
  low: "bg-muted-foreground",
  medium: "bg-[oklch(0.75_0.18_60)]",
  high: "bg-destructive",
};

const categoryLabel: Record<string, string> = {
  personal: "Personal",
  work: "Work",
  health: "Health",
  learning: "Learning",
  other: "Other",
};

function formatDueDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((date.getTime() - today.getTime()) / 86400000);
  if (diff < 0) return { label: "Overdue", urgent: true };
  if (diff === 0) return { label: "Today", urgent: true };
  if (diff === 1) return { label: "Tomorrow", urgent: false };
  return {
    label: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    urgent: false,
  };
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [hovered, setHovered] = useState(false);

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSaveEdit();
    if (e.key === "Escape") {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const due = todo.dueDate ? formatDueDate(todo.dueDate) : null;

  return (
    <div
      className={`group flex items-start gap-3 px-4 py-3.5 border-b border-border last:border-b-0 transition-colors duration-100 ${
        hovered ? "bg-accent/40" : ""
      } ${todo.completed ? "opacity-50" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-150 ${
          todo.completed
            ? "bg-primary border-primary"
            : "border-border hover:border-primary"
        }`}
        aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
      >
        {todo.completed && <Check className="w-3 h-3 text-primary-foreground" strokeWidth={3} />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <input
              autoFocus
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-input border border-primary rounded-md text-sm text-foreground px-2 py-1 font-sans outline-none"
            />
            <button onClick={handleSaveEdit} className="text-primary hover:opacity-70 transition-opacity" aria-label="Save">
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={() => { setEditText(todo.text); setIsEditing(false); }}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <p
            className={`text-sm font-sans leading-relaxed text-pretty ${
              todo.completed ? "line-through text-muted-foreground" : "text-foreground"
            }`}
          >
            {todo.text}
          </p>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          {/* Priority dot */}
          <span className={`inline-block w-1.5 h-1.5 rounded-full ${priorityDot[todo.priority]}`} />

          {/* Category badge */}
          <span className="text-xs text-muted-foreground font-sans">
            {categoryLabel[todo.category]}
          </span>

          {/* Due date */}
          {due && (
            <span
              className={`flex items-center gap-1 text-xs font-sans ${
                due.urgent ? "text-destructive" : "text-muted-foreground"
              }`}
            >
              <Calendar className="w-3 h-3" />
              {due.label}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className={`flex items-center gap-1 flex-shrink-0 transition-opacity duration-150 ${hovered ? "opacity-100" : "opacity-0"}`}>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Edit task"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          aria-label="Delete task"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
