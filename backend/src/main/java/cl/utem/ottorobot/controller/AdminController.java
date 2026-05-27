package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.service.MockDataService;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Endpoints admin legacy (métricas, usuarios mock, recursos) — Sprint 3.
 * Kits, colegios, actividades y auditoría viven en controladores dedicados Sprint 2.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {
  private final MockDataService service;

  public AdminController(MockDataService service) {
    this.service = service;
  }

  @GetMapping("/metrics")
  public Map<String, Object> metrics() { return Map.of("data", service.adminMetrics()); }

  @GetMapping("/users")
  public Map<String, Object> users() { return Map.of("data", service.listUsers()); }

  @PostMapping("/users")
  public Map<String, Object> addUser(@RequestBody Map<String, String> payload) {
    return Map.of("data", service.addUser(payload));
  }

  @PutMapping("/users/{id}")
  public ResponseEntity<Map<String, Object>> updateUser(@PathVariable Integer id,
      @RequestBody Map<String, String> payload) {
    var updated = service.updateUser(id, payload);
    return updated == null
      ? ResponseEntity.status(404).body(Map.of("error", "not found"))
      : ResponseEntity.ok(Map.of("data", updated));
  }

  @DeleteMapping("/users/{id}")
  public ResponseEntity<Map<String, Object>> deleteUser(@PathVariable Integer id) {
    return service.deleteUser(id)
      ? ResponseEntity.ok(Map.of("data", Map.of("deleted", true)))
      : ResponseEntity.status(404).body(Map.of("error", "not found"));
  }

  @GetMapping("/resources")
  public Map<String, Object> resources(@RequestParam(required = false) String q) {
    return Map.of("data", service.listResources(q));
  }

  @PostMapping("/resources")
  public Map<String, Object> addResource(@RequestBody Map<String, String> payload) {
    return Map.of("data", service.addResource(payload));
  }

  @PutMapping("/resources/{id}")
  public ResponseEntity<Map<String, Object>> updateResource(@PathVariable Integer id,
      @RequestBody Map<String, String> payload) {
    var updated = service.updateResource(id, payload);
    return updated == null
      ? ResponseEntity.status(404).body(Map.of("error", "not found"))
      : ResponseEntity.ok(Map.of("data", updated));
  }

  @DeleteMapping("/resources/{id}")
  public ResponseEntity<Map<String, Object>> deleteResource(@PathVariable Integer id) {
    return service.deleteResource(id)
      ? ResponseEntity.ok(Map.of("data", Map.of("deleted", true)))
      : ResponseEntity.status(404).body(Map.of("error", "not found"));
  }
}
