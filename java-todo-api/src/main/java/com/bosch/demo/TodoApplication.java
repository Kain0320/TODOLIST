package com.bosch.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Hlavní vstupní bod aplikace.
 * 
 * @SpringBootApplication = kombinace tří anotací:
 *   - @Configuration      → třída obsahuje Spring konfiguraci
 *   - @EnableAutoConfiguration → Spring Boot automaticky nakonfiguruje aplikaci
 *   - @ComponentScan      → hledá @Component, @Service, @Controller třídy
 */
@SpringBootApplication
public class TodoApplication {

    public static void main(String[] args) {
        // Spustí embedded Tomcat server na portu 8080
        SpringApplication.run(TodoApplication.class, args);
        System.out.println("✅ Aplikace běží na http://localhost:8080");
    }
}
