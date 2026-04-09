# ✅ TodoList App

A full-stack todo application with a **Spring Boot REST API** backend and a **TypeScript** frontend.

---

## Tech Stack

**Backend**
- Java 17
- Spring Boot 3.2
- Maven

**Frontend**
- TypeScript 5
- Vanilla TypeScript 
- HTML5 / CSS3

---

## Features

- ✏️ Create, update and delete tasks
- ✅ Toggle task completion
- 🔴 Priority levels (Low / Medium / High)
- 🔍 Filter by status (All / Active / Done)
- 📊 Live task statistics
- 🌐 REST API with full CRUD support

---

## Project Structure

```
todolist/
├── java-todo-api/                        # Spring Boot backend
│   ├── pom.xml
│   └── src/main/java/com/bosch/demo/
│       ├── TodoApplication.java          # Entry point
│       ├── controller/
│       │   └── TodoController.java       # REST endpoints
│       ├── service/
│       │   └── TodoService.java          # Business logic
│       └── model/
│           └── Todo.java                 # Data model
│
└── ts-todo-frontend/                     # TypeScript frontend
    ├── index.html
    ├── tsconfig.json
    ├── package.json
    └── src/
        ├── types.ts                      # Interfaces & enums
        ├── api.ts                        # API service layer
        └── app.ts                        # App logic & DOM
```

---

## Getting Started

### Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+

### 1. Run the backend

```bash
cd java-todo-api
mvn spring-boot:run
```

API will be available at `http://localhost:8080`

### 2. Run the frontend

```bash
cd ts-todo-frontend
npm install
npm run build
```

Open `index.html` in your browser, or serve it locally:

```bash
npm run dev
# → http://localhost:3000
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/todos` | Get all todos |
| `GET` | `/api/todos?completed=false` | Filter by status |
| `GET` | `/api/todos/:id` | Get todo by ID |
| `GET` | `/api/todos/stats` | Get statistics |
| `POST` | `/api/todos` | Create a todo |
| `PUT` | `/api/todos/:id` | Update a todo |
| `PATCH` | `/api/todos/:id/toggle` | Toggle completion |
| `DELETE` | `/api/todos/:id` | Delete a todo |

### Example requests

```bash
# Create a todo
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "priority": "MEDIUM"}'

# Get all todos
curl http://localhost:8080/api/todos

# Toggle completion
curl -X PATCH http://localhost:8080/api/todos/1/toggle

# Get statistics
curl http://localhost:8080/api/todos/stats
```

---

## Possible Extensions

- [ ] Persist data with MongoDB or PostgreSQL
- [ ] Add authentication (Spring Security + JWT)
- [ ] Migrate frontend to Angular
- [ ] Add unit and integration tests
- [ ] Containerize with Docker Compose
- [ ] Add Swagger / OpenAPI documentation

---

## License

MIT
