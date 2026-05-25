package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.service.MockDataService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/profesor")
public class ProfessorController {
  private final MockDataService service;

  public ProfessorController(MockDataService service) {
    this.service = service;
  }

  @GetMapping("/dashboard")
  public Map<String, Object> dashboard() { return Map.of("data", service.teacherDashboard()); }

  @GetMapping("/resources")
  public Map<String, Object> resources(@RequestParam(required = false) String q) { return Map.of("data", service.teacherResources(q)); }

  @GetMapping("/telemetria")
  public Map<String, Object> telemetria() {
    return Map.of("data", Map.of("stats", List.of(
      Map.of("label", "Kits en red", "value", "1,248", "tone", "dark"),
      Map.of("label", "Promedio Progreso", "value", "72%", "tone", "green"),
      Map.of("label", "Colegios Activos", "value", "12", "tone", "innova")
    )));
  }

  @PostMapping("/chatbot")
  public Map<String, Object> chatbot(@RequestBody Map<String, String> payload) {
    String prompt = payload.getOrDefault("prompt", "");
    return Map.of("data", Map.of("reply", service.chatbotReply(prompt)));
  }
}
