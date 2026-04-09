# 📋 Todo API – Spring Boot Demo

## Co projekt ukazuje
- REST API s kompletním CRUD (Create, Read, Update, Delete)
- Vrstvená architektura: Controller → Service → Model
- Spring Boot anotace: `@RestController`, `@Service`, `@Autowired`
- Java typy, kolekce, Stream API, Optional
- HTTP status kódy (200, 201, 204, 400, 404)

## Spuštění

### Požadavky
- Java 17+
- Maven 3.8+

### Příkazy
```bash
# Stáhnout závislosti a spustit
./mvnw spring-boot:run

# nebo
mvn spring-boot:run
```

Aplikace poběží na `http://localhost:8080`

## API Endpointy

| Metoda | URL | Popis |
|--------|-----|-------|
| GET | `/api/todos` | Všechny úkoly |
| GET | `/api/todos?completed=false` | Filtrování |
| GET | `/api/todos/{id}` | Jeden úkol |
| GET | `/api/todos/stats` | Statistiky |
| POST | `/api/todos` | Vytvoř úkol |
| PUT | `/api/todos/{id}` | Aktualizuj |
| PATCH | `/api/todos/{id}/toggle` | Přepni dokončení |
| DELETE | `/api/todos/{id}` | Smaž |

## Testování (curl nebo Postman)

```bash
# Vytvoření úkolu
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Naučit se Spring Boot","priority":"HIGH"}'

# Zobrazení všech úkolů
curl http://localhost:8080/api/todos

# Toggle dokončení (id=1)
curl -X PATCH http://localhost:8080/api/todos/1/toggle

# Statistiky
curl http://localhost:8080/api/todos/stats
```

## Struktura projektu
```
src/main/java/com/bosch/demo/
├── TodoApplication.java       ← vstupní bod
├── controller/
│   └── TodoController.java    ← HTTP endpointy
├── service/
│   └── TodoService.java       ← business logika
└── model/
    └── Todo.java              ← datový model
```

## Co by šlo přidat 
-  MongoDB místo in-memory úložiště
-  Validace pomocí `@Valid` a `@NotBlank`
-  Unit testy s JUnit 5
-  Docker kontejner
-  Swagger/OpenAPI dokumentace
