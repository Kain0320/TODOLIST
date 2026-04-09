
import { todoApi, ApiError } from "./api.js";
import { Priority } from "./types.js";
function getElement(selector) {
    const el = document.querySelector(selector);
    if (!el)
        throw new Error(`Element '${selector}' nenalezen`);
    return el;
}
// ── TŘÍDA: UI Renderer ───────────────────────────────────
class TodoRenderer {
    constructor() {
        this.listEl = getElement("#todo-list");
        this.statsEl = getElement("#stats");
    }
    renderTodos(todos) {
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
        // Event listenery po vykreslení
        this.attachTodoListeners();
    }
    /** HTML šablona pro jeden úkol */
    todoTemplate(todo) {
        const priorityColors = {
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
    attachTodoListeners() {
        // Toggle checkboxy
        this.listEl.querySelectorAll(".toggle-btn")
            .forEach((checkbox) => {
            checkbox.addEventListener("change", async () => {
                const id = Number(checkbox.closest(".todo-item")?.dataset.id);
                await todoApp.handleToggle(id);
            });
        });
        this.listEl.querySelectorAll(".delete-btn")
            .forEach((btn) => {
            btn.addEventListener("click", async () => {
                const id = Number(btn.dataset.id);
                await todoApp.handleDelete(id);
            });
        });
    }
    async renderStats() {
        try {
            const stats = await todoApi.getStats();
            this.statsEl.innerHTML = `
        📊 Celkem: <strong>${stats.total}</strong> | 
        ⏳ Čeká: <strong>${stats.pending}</strong> | 
        ✅ Hotovo: <strong>${stats.completed}</strong>
      `;
        }
        catch {
            this.statsEl.textContent = "Statistiky nedostupné";
        }
    }
    showError(message) {
        const el = getElement("#error-msg");
        el.textContent = message;
        el.style.display = "block";
        setTimeout(() => (el.style.display = "none"), 3000);
    }
    showLoading(show) {
        getElement("#loading").style.display =
            show ? "block" : "none";
    }
    escapeHtml(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }
}
class TodoApp {
    constructor() {
        this.todos = [];
        this.filter = "all";
        this.renderer = new TodoRenderer();
        this.setupEventListeners();
    }
    async init() {
        this.renderer.showLoading(true);
        try {
            await this.loadTodos();
        }
        catch (error) {
            this.handleError(error);
        }
        finally {
            this.renderer.showLoading(false);
        }
    }
    /** Načte a zobrazí úkoly */
    async loadTodos() {
        this.todos = await todoApi.getAll();
        this.renderFiltered();
        await this.renderer.renderStats();
    }
    /** Vykreslí úkoly podle aktivního filtru */
    renderFiltered() {
        const filtered = this.todos.filter((todo) => {
            if (this.filter === "active")
                return !todo.completed;
            if (this.filter === "done")
                return todo.completed;
            return true;
        });
        this.renderer.renderTodos(filtered);
    }
    /** Přidá nový úkol */
    async handleCreate(title, priority) {
        if (!title.trim()) {
            this.renderer.showError("Název úkolu nesmí být prázdný!");
            return;
        }
        try {
            const newTodo = await todoApi.create(title.trim(), priority);
            this.todos.push(newTodo);
            this.renderFiltered();
            await this.renderer.renderStats();
        }
        catch (error) {
            this.handleError(error);
        }
    }
    /** Přepne stav dokončení */
    async handleToggle(id) {
        try {
            const updated = await todoApi.toggle(id);
            // Aktualizuj lokální stav
            this.todos = this.todos.map((t) => (t.id === id ? updated : t));
            this.renderFiltered();
            await this.renderer.renderStats();
        }
        catch (error) {
            this.handleError(error);
        }
    }
    /** Smaže úkol */
    async handleDelete(id) {
        try {
            await todoApi.delete(id);
            this.todos = this.todos.filter((t) => t.id !== id);
            this.renderFiltered();
            await this.renderer.renderStats();
        }
        catch (error) {
            this.handleError(error);
        }
    }
    setupEventListeners() {
        // Formulář pro přidání úkolu
        const form = getElement("#add-form");
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const titleInput = getElement("#title-input");
            const prioritySelect = getElement("#priority-select");
            await this.handleCreate(titleInput.value, prioritySelect.value);
            titleInput.value = ""; // Vyčisti formulář
        });
        // Filtrovací tlačítka
        const filterBtns = document.querySelectorAll(".filter-btn");
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                this.filter = btn.dataset.filter;
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                this.renderFiltered();
            });
        });
    }
    handleError(error) {
        if (error instanceof ApiError) {
            if (error.statusCode === 404) {
                this.renderer.showError("Úkol nenalezen.");
            }
            else if (error.statusCode === 0) {
                this.renderer.showError("Server nedostupný. Spusť Spring Boot backend!");
            }
            else {
                this.renderer.showError(`Chyba serveru: ${error.message}`);
            }
        }
        else {
            this.renderer.showError("Neočekávaná chyba.");
            console.error(error);
        }
    }
}
export const todoApp = new TodoApp();
document.addEventListener("DOMContentLoaded", () => {
    todoApp.init();
});
