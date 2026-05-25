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
        model.addAttribute("items", repository.findAllByOrderByIdDesc());
        model.addAttribute("totalRegistros", repository.count());
        model.addAttribute("nuevoItem", new Item());
        return "index";
    }

    @PostMapping("/agregar")
    public String agregar(@ModelAttribute Item nuevoItem, RedirectAttributes redirectAttributes) {
        if (nuevoItem.getNombre() != null && !nuevoItem.getNombre().isBlank()) {
            repository.save(new Item(nuevoItem.getNombre(), nuevoItem.getDescripcion()));
            redirectAttributes.addFlashAttribute("mensaje", "Registro '" + nuevoItem.getNombre() + "' guardado exitosamente.");
        }
        return "redirect:/";
    }

    @PostMapping("/eliminar/{id}")
    public String eliminar(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            redirectAttributes.addFlashAttribute("mensaje", "Registro eliminado correctamente.");
        }
        return "redirect:/";
    }
}
