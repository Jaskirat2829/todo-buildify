export type Priority = "low" | "medium" | "high";

export type Category = "personal" | "work" | "health" | "learning" | "other";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  createdAt: Date;
  dueDate?: string;
}

export type FilterType = "all" | "active" | "completed";
