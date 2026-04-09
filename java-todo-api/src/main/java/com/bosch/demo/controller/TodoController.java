package com.bosch.demo.controller;

import com.bosch.demo.model.Todo;
import com.bosch.demo.service.TodoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:3000") 
public class TodoController {

    /**
     */
    @Autowired
    private TodoService todoService;

    // ═══════════════════════════════════════════════
    // ═══════════════════════════════════════════════
    @GetMapping
    public ResponseEntity<List<Todo>> getAllTodos(
            @RequestParam(required = false) Boolean completed) {

        List<Todo> todos;
        if (completed != null) {
            todos = todoService.getTodosByStatus(completed);
        } else {
            todos = todoService.getAllTodos();
        }
        return ResponseEntity.ok(todos); 
    }

    // ═══════════════════════════════════════════════
    // ═══════════════════════════════════════════════
    @GetMapping("/{id}")
    public ResponseEntity<Todo> getTodoById(@PathVariable Long id) {
        return todoService.getTodoById(id)
                .map(ResponseEntity::ok)                        
                .orElse(ResponseEntity.notFound().build());     
    }

    // ═══════════════════════════════════════════════
    // ═══════════════════════════════════════════════
    @PostMapping
    public ResponseEntity<Todo> createTodo(@RequestBody Todo todo) {
        if (todo.getTitle() == null || todo.getTitle().isBlank()) {
            return ResponseEntity.badRequest().build(); // HTTP 400
        }
        Todo created = todoService.createTodo(todo);
        return ResponseEntity.status(HttpStatus.CREATED).body(created); // HTTP 201
    }

    // ═══════════════════════════════════════════════
    // ═══════════════════════════════════════════════
    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(
            @PathVariable Long id,
            @RequestBody Todo todo) {

        return todoService.updateTodo(id, todo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ═══════════════════════════════════════════════
    // ═══════════════════════════════════════════════
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<Todo> toggleComplete(@PathVariable Long id) {
        return todoService.toggleComplete(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ═══════════════════════════════════════════════
    // ═══════════════════════════════════════════════
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        if (todoService.deleteTodo(id)) {
            return ResponseEntity.noContent().build(); // HTTP 204
        }
        return ResponseEntity.notFound().build();      // HTTP 404
    }

    // ═══════════════════════════════════════════════
    // ═══════════════════════════════════════════════
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        List<Todo> all = todoService.getAllTodos();
        long pending = todoService.countPending();

        Map<String, Object> stats = Map.of(
                "total", all.size(),
                "pending", pending,
                "completed", all.size() - pending
        );
        return ResponseEntity.ok(stats);
    }
}
