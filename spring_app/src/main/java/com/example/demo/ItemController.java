package com.example.demo;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class ItemController {

    private final ItemRepository repository;

    public ItemController(ItemRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("jugadores", repository.findAllByOrderByIdDesc());
        model.addAttribute("totalJugadores", repository.count());
        model.addAttribute("nuevoJugador", new Item());
        return "index";
    }

    @PostMapping("/agregar")
    public String agregar(@ModelAttribute("nuevoJugador") Item nuevoJugador, RedirectAttributes redirectAttributes) {
        if (nuevoJugador.getNombre() != null && !nuevoJugador.getNombre().isBlank()) {
            repository.save(new Item(
                nuevoJugador.getNombre(),
                nuevoJugador.getEquipo(),
                nuevoJugador.getPosicion(),
                nuevoJugador.getNumero()
            ));
            redirectAttributes.addFlashAttribute("mensaje", "⚽ Jugador '" + nuevoJugador.getNombre() + "' registrado exitosamente!");
        }
        return "redirect:/";
    }

    @PostMapping("/eliminar/{id}")
    public String eliminar(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            redirectAttributes.addFlashAttribute("mensaje", "🗑️ Jugador eliminado correctamente.");
        }
        return "redirect:/";
    }
}
