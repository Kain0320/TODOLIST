package com.bosch.demo.model;
// import lombok.Data;
// import lombok.AllArgsConstructor;
// import lombok.NoArgsConstructor;


public class Todo {
    private Long id;
    private String title;
    private boolean completed;
    private String priority;

    public Todo() {}

    public Todo(Long id, String title, boolean completed, String priority) {
        this.id = id;
        this.title = title;
        this.completed = completed;
        this.priority = priority;
    }

    // Your existing custom constructor
    public Todo(String title, String priority) {
        this.title = title;
        this.completed = false;
        this.priority = priority;
    }

    // --- GETTERS & SETTERS (This is what the compiler is missing) ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
}
