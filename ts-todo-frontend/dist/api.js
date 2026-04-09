
const API_BASE_URL = "http://localhost:8080/api";

export class ApiError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = "ApiError";
    }
}
export class TodoApiService {
    constructor(baseUrl = API_BASE_URL) {
        this.baseUrl = baseUrl;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        // Výchozí hlavičky
        const defaultHeaders = {
            "Content-Type": "application/json",
        };
        try {
            const response = await fetch(url, {
                ...options,
                headers: { ...defaultHeaders, ...options.headers },
            });
            // Zkontroluj HTTP status
            if (!response.ok) {
                throw new ApiError(`HTTP chyba: ${response.status} ${response.statusText}`, response.status);
            }
            // 204 No Content – prázdná odpověď
            if (response.status === 204) {
                return undefined;
            }
            return response.json();
        }
        catch (error) {
            if (error instanceof ApiError)
                throw error;
            throw new ApiError(`Síťová chyba: ${error.message}`, 0);
        }
    }

    async getAll() {
        return this.request("/todos");
    }

    async getByStatus(completed) {
        return this.request(`/todos?completed=${completed}`);
    }
    /** Načte jeden úkol podle ID */
    async getById(id) {
        return this.request(`/todos/${id}`);
    }
    /** Vytvoří nový úkol */
    async create(title, priority) {
        return this.request("/todos", {
            method: "POST",
            body: JSON.stringify({ title, priority }),
        });
    }
    /** Aktualizuje úkol */
    async update(id, data) {
        return this.request(`/todos/${id}`, {
            method: "PUT",
            body: JSON.stringify(data),
        });
    }
    /** Přepne stav dokončení */
    async toggle(id) {
        return this.request(`/todos/${id}/toggle`, {
            method: "PATCH",
        });
    }
    /** Smaže úkol */
    async delete(id) {
        return this.request(`/todos/${id}`, {
            method: "DELETE",
        });
    }
    /** Statistiky */
    async getStats() {
        return this.request("/todos/stats");
    }
}
export const todoApi = new TodoApiService();
