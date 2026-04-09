package com.bosch.demo.service;

import com.bosch.demo.model.Todo;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

/**
 * SERVICE – obsahuje business logiku aplikace.
 * 
 * Vrstva rozdělení zodpovědností (jako v Pythonu oddělujeme logiku od routů):
 *   Controller → přijímá HTTP požadavky
 *   Service    → business logika (tato třída)
 *   Repository → databázový přístup (zde simulujeme in-memory)
 * 
 * @Service → Spring ho automaticky vytvoří jako singleton bean
 *            (jedna instance sdílená v celé aplikaci)
 */
@Service
public class TodoService {

    // In-memory úložiště – místo databáze (pro demo účely)
    // HashMap je jako dict v Pythonu: { id: Todo }
    private final Map<Long, Todo> todoStorage = new HashMap<>();

    // AtomicLong je thread-safe counter pro generování ID
    private final AtomicLong idCounter = new AtomicLong(1);

    /**
     * Vrátí všechny úkoly.
     * List<Todo> = seznam Todo objektů (jako list v Pythonu)
     */
    public List<Todo> getAllTodos() {
        // Collection → Stream → List (jako list comprehension v Pythonu)
        return new ArrayList<>(todoStorage.values());
    }

    /**
     * Vrátí úkoly filtrované podle stavu dokončení.
     * Optional<Boolean> = může být null (nepovinný parametr)
     */
    public List<Todo> getTodosByStatus(boolean completed) {
        return todoStorage.values().stream()
                .filter(todo -> todo.isCompleted() == completed)  // lambda výraz
                .collect(Collectors.toList());
    }

    /**
     * Najde jeden úkol podle ID.
     * Optional<Todo> = buď obsahuje Todo, nebo je prázdný (null-safe)
     */
    public Optional<Todo> getTodoById(Long id) {
        return Optional.ofNullable(todoStorage.get(id));
    }

    /**
     * Vytvoří nový úkol.
     */
    public Todo createTodo(Todo todo) {
        Long newId = idCounter.getAndIncrement(); // ID++ atomicky
        todo.setId(newId);
        todo.setCompleted(false);
        todoStorage.put(newId, todo);
        return todo;
    }

    /**
     * Aktualizuje existující úkol.
     * Vrátí Optional – prázdný pokud úkol neexistuje.
     */
    public Optional<Todo> updateTodo(Long id, Todo updatedTodo) {
        if (!todoStorage.containsKey(id)) {
            return Optional.empty();
        }
        updatedTodo.setId(id);
        todoStorage.put(id, updatedTodo);
        return Optional.of(updatedTodo);
    }

    /**
     * Přepne stav dokončení (toggle).
     */
    public Optional<Todo> toggleComplete(Long id) {
        return getTodoById(id).map(todo -> {
            todo.setCompleted(!todo.isCompleted()); // přepni boolean
            todoStorage.put(id, todo);
            return todo;
        });
    }

    /**
     * Smaže úkol podle ID.
     * boolean = true pokud byl smazán, false pokud neexistoval
     */
    public boolean deleteTodo(Long id) {
        return todoStorage.remove(id) != null;
    }

    /**
     * Vrátí počet nedokončených úkolů.
     */
    public long countPending() {
        return todoStorage.values().stream()
                .filter(todo -> !todo.isCompleted())
                .count();
    }
}
