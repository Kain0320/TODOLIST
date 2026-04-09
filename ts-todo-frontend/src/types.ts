

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: Priority;  // používáme vlastní typ níže
}

export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH"
}

export type TodoId = number;

export type TodoUpdate = Partial<Omit<Todo, "id">>;

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;  
}

export interface Stats {
  total: number;
  pending: number;
  completed: number;
}

export type EventCallback<T> = (data: T) => void;
