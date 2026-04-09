# 🔷 Todo Frontend – TypeScript Demo

## Co projekt ukazuje
- **Interfaces a typy**: `Todo`, `Stats`, `ApiResponse<T>`
- **Enum**: `Priority` (LOW / MEDIUM / HIGH)
- **Generické typy**: `request<T>()`, `ApiResponse<T>`
- **Async/await**: volání REST API bez callback pekla
- **Error handling**: vlastní třída `ApiError`, type narrowing
- **Třídy**: `TodoApp`, `TodoApiService`, `TodoRenderer`
- **DOM typování**: `HTMLInputElement`, `HTMLButtonElement`

## Spuštění

### Požadavky
- Node.js 18+
- Spuštěný Java backend (viz `../java-todo-api`)

### Příkazy
```bash
npm install         
npm run build        
npm run dev        
```

Otevři `http://localhost:3000`

## Struktura
```
ts-todo-frontend/
├── index.html          ← HTML stránka
├── src/
│   ├── types.ts        ← interfaces, enums, typy
│   ├── api.ts          ← komunikace s backendem
│   └── app.ts          ← logika aplikace + DOM
├── tsconfig.json
└── package.json
```

## Klíčové TypeScript koncepty v kódu

```typescript

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

enum Priority { LOW, MEDIUM, HIGH }

async request<T>(endpoint: string): Promise<T> { ... }

if (error instanceof ApiError) { ... }

const colors: Record<Priority, string> = { ... }
```

## Co by šlo přidat 
- [ ] Angular komponenty (přepsat na Angular)
- [ ] Unit testy s Jest
- [ ] LocalStorage pro offline režim
- [ ] Drag & drop řazení úkolů
- [ ] Dark mode přepínač
