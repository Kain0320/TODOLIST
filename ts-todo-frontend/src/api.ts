
import { Todo, TodoUpdate, Stats } from "./types.js";

const API_BASE_URL = "http://localhost:8080/api";


export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export class TodoApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    // Výchozí hlavičky
    const defaultHeaders: HeadersInit = {
      "Content-Type": "application/json",
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers: { ...defaultHeaders, ...options.headers },
      });

      if (!response.ok) {
        throw new ApiError(
          `HTTP chyba: ${response.status} ${response.statusText}`,
          response.status
        );
      }

      if (response.status === 204) {
        return undefined as T;
      }

      return response.json() as Promise<T>;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(`Síťová chyba: ${(error as Error).message}`, 0);
    }
  }


  async getAll(): Promise<Todo[]> {
    return this.request<Todo[]>("/todos");
  }

  async getByStatus(completed: boolean): Promise<Todo[]> {
    return this.request<Todo[]>(`/todos?completed=${completed}`);
  }

  async getById(id: number): Promise<Todo> {
    return this.request<Todo>(`/todos/${id}`);
  }

  async create(title: string, priority: string): Promise<Todo> {
    return this.request<Todo>("/todos", {
      method: "POST",
      body: JSON.stringify({ title, priority }),
    });
  }

  async update(id: number, data: TodoUpdate): Promise<Todo> {
    return this.request<Todo>(`/todos/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async toggle(id: number): Promise<Todo> {
    return this.request<Todo>(`/todos/${id}/toggle`, {
      method: "PATCH",
    });
  }

  async delete(id: number): Promise<void> {
    return this.request<void>(`/todos/${id}`, {
      method: "DELETE",
    });
  }

  async getStats(): Promise<Stats> {
    return this.request<Stats>("/todos/stats");
  }
}

export const todoApi = new TodoApiService();
