package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import jakarta.persistence.*;

@SpringBootApplication
@RestController
public class DemoApplication {

    private final ItemRepository repository;

    public DemoApplication(ItemRepository repository) {
        this.repository = repository;
    }

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }

    @GetMapping("/")
    public String home() {
        long count = repository.count();
        return "Spring Boot en linea y conectado a Postgres! Registros totales: " + count;
    }

    @PostMapping("/agregar/{nombre}")
    public String add(@PathVariable String nombre) {
        repository.save(new Item(nombre));
        return "Registro '" + nombre + "' guardado exitosamente en Postgres.";
    }
}

@Entity
@Table(name = "items")
class Item {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nombre;

    public Item() {}
    public Item(String nombre) { this.nombre = nombre; }
    public Long getId() { return id; }
    public String getNombre() { return nombre; }
}

@Repository
interface ItemRepository extends JpaRepository<Item, Long> {}
