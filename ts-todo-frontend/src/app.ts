
import { todoApi, ApiError } from "./api.js";
import { Todo, Priority } from "./types.js";

function getElement<T extends HTMLElement>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Element '${selector}' nenalezen`);
  return el;
}

class TodoRenderer {
  private listEl: HTMLElement;
  private statsEl: HTMLElement;

  constructor() {
    this.listEl = getElement<HTMLDivElement>("#todo-list");
    this.statsEl = getElement<HTMLDivElement>("#stats");
  }

  renderTodos(todos: Todo[]): void {
    if (todos.length === 0) {
      this.listEl.innerHTML = `
        <div class="empty-state">
          <p>📭 Žádné úkoly. Přidej první!</p>
        </div>`;
      return;
    }

    this.listEl.innerHTML = todos
      .map((todo) => this.todoTemplate(todo))
      .join("");

    this.attachTodoListeners();
  }

  private todoTemplate(todo: Todo): string {
    const priorityColors: Record<Priority, string> = {
      [Priority.LOW]: "#4caf50",
      [Priority.MEDIUM]: "#ff9800",
      [Priority.HIGH]: "#f44336",
    };

    return `
      <div class="todo-item ${todo.completed ? "completed" : ""}" 
           data-id="${todo.id}">
        <input 
          type="checkbox" 
          class="toggle-btn"
          ${todo.completed ? "checked" : ""}
        />
        <span class="todo-title">${this.escapeHtml(todo.title)}</span>
        <span class="priority-badge" 
              style="background: ${priorityColors[todo.priority]}">
          ${todo.priority}
        </span>
        <button class="delete-btn" data-id="${todo.id}">🗑️</button>
      </div>`;
  }

  private attachTodoListeners(): void {
    this.listEl.querySelectorAll<HTMLInputElement>(".toggle-btn")
      .forEach((checkbox) => {
        checkbox.addEventListener("change", async () => {
          const id = Number((checkbox.closest(".todo-item") as HTMLElement)?.dataset.id);
          await todoApp.handleToggle(id);
        });
      });

    this.listEl.querySelectorAll<HTMLButtonElement>(".delete-btn")
      .forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = Number(btn.dataset.id);
          await todoApp.handleDelete(id);
        });
      });
  }

  async renderStats(): Promise<void> {
    try {
      const stats = await todoApi.getStats();
      this.statsEl.innerHTML = `
        📊 Celkem: <strong>${stats.total}</strong> | 
        ⏳ Čeká: <strong>${stats.pending}</strong> | 
        ✅ Hotovo: <strong>${stats.completed}</strong>
      `;
    } catch {
      this.statsEl.textContent = "Statistiky nedostupné";
    }
  }

  showError(message: string): void {
    const el = getElement<HTMLDivElement>("#error-msg");
    el.textContent = message;
    el.style.display = "block";
    setTimeout(() => (el.style.display = "none"), 3000);
  }

  showLoading(show: boolean): void {
    getElement<HTMLDivElement>("#loading").style.display = 
      show ? "block" : "none";
  }

  private escapeHtml(text: string): string {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
}

class TodoApp {
  private renderer: TodoRenderer;
  private todos: Todo[] = [];
  private filter: "all" | "active" | "done" = "all";

  constructor() {
    this.renderer = new TodoRenderer();
    this.setupEventListeners();
  }

  async init(): Promise<void> {
    this.renderer.showLoading(true);
    try {
      await this.loadTodos();
    } catch (error) {
      this.handleError(error);
    } finally {
      this.renderer.showLoading(false);
    }
  }

  async loadTodos(): Promise<void> {
    this.todos = await todoApi.getAll();
    this.renderFiltered();
    await this.renderer.renderStats();
  }

  private renderFiltered(): void {
    const filtered = this.todos.filter((todo) => {
      if (this.filter === "active") return !todo.completed;
      if (this.filter === "done") return todo.completed;
      return true;
    });
    this.renderer.renderTodos(filtered);
  }

  async handleCreate(title: string, priority: Priority): Promise<void> {
    if (!title.trim()) {
      this.renderer.showError("Název úkolu nesmí být prázdný!");
      return;
    }
    try {
      const newTodo = await todoApi.create(title.trim(), priority);
      this.todos.push(newTodo);
      this.renderFiltered();
      await this.renderer.renderStats();
    } catch (error) {
      this.handleError(error);
    }
  }

  async handleToggle(id: number): Promise<void> {
    try {
      const updated = await todoApi.toggle(id);
      this.todos = this.todos.map((t) => (t.id === id ? updated : t));
      this.renderFiltered();
      await this.renderer.renderStats();
    } catch (error) {
      this.handleError(error);
    }
  }

  async handleDelete(id: number): Promise<void> {
    try {
      await todoApi.delete(id);
      this.todos = this.todos.filter((t) => t.id !== id);
      this.renderFiltered();
      await this.renderer.renderStats();
    } catch (error) {
      this.handleError(error);
    }
  }

  private setupEventListeners(): void {
    const form = getElement<HTMLFormElement>("#add-form");
    form.addEventListener("submit", async (e: Event) => {
      e.preventDefault();
      const titleInput = getElement<HTMLInputElement>("#title-input");
      const prioritySelect = getElement<HTMLSelectElement>("#priority-select");
      
      await this.handleCreate(
        titleInput.value,
        prioritySelect.value as Priority
      );
      titleInput.value = ""; // Vyčisti formulář
    });

    const filterBtns = document.querySelectorAll<HTMLButtonElement>(".filter-btn");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.filter = btn.dataset.filter as "all" | "active" | "done";
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.renderFiltered();
      });
    });
  }

  private handleError(error: unknown): void {
    if (error instanceof ApiError) {
      if (error.statusCode === 404) {
        this.renderer.showError("Úkol nenalezen.");
      } else if (error.statusCode === 0) {
        this.renderer.showError("Server nedostupný. Spusť Spring Boot backend!");
      } else {
        this.renderer.showError(`Chyba serveru: ${error.message}`);
      }
    } else {
      this.renderer.showError("Neočekávaná chyba.");
      console.error(error);
    }
  }
}

export const todoApp = new TodoApp();

document.addEventListener("DOMContentLoaded", () => {
  todoApp.init();
});
