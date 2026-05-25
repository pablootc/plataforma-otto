package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.service.MockDataService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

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
  public Map<String, Object> addUser(@RequestBody Map<String, String> payload) { return Map.of("data", service.addUser(payload)); }

  @PutMapping("/users/{id}")
  public ResponseEntity<Map<String, Object>> updateUser(@PathVariable Integer id, @RequestBody Map<String, String> payload) {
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

  @GetMapping("/colegios")
  public Map<String, Object> colegios() { return Map.of("data", service.listColegios()); }

  @GetMapping("/kits")
  public Map<String, Object> kits() { return Map.of("data", Map.of("kits", service.listKits())); }

  @PostMapping("/kits")
  public Map<String, Object> addKit(@RequestBody Map<String, String> payload) { return Map.of("data", service.addKit(payload)); }

  @PostMapping("/kits/batch")
  public Map<String, Object> batch(@RequestBody Map<String, Object> payload) {
    var created = service.generateKitBatch(payload);
    return Map.of("data", Map.of("count", created.size(), "kits", created));
  }

  @PutMapping("/kits/{id}")
  public ResponseEntity<Map<String, Object>> updateKit(@PathVariable String id, @RequestBody Map<String, String> payload) {
    var updated = service.updateKit(id, payload);
    return updated == null
      ? ResponseEntity.status(404).body(Map.of("error", "not found"))
      : ResponseEntity.ok(Map.of("data", updated));
  }

  @DeleteMapping("/kits/{id}")
  public ResponseEntity<Map<String, Object>> deleteKit(@PathVariable String id) {
    return service.deleteKit(id)
      ? ResponseEntity.ok(Map.of("data", Map.of("deleted", true)))
      : ResponseEntity.status(404).body(Map.of("error", "not found"));
  }

  @GetMapping("/resources")
  public Map<String, Object> resources(@RequestParam(required = false) String q) { return Map.of("data", service.listResources(q)); }

  @PostMapping("/resources")
  public Map<String, Object> addResource(@RequestBody Map<String, String> payload) { return Map.of("data", service.addResource(payload)); }

  @PutMapping("/resources/{id}")
  public ResponseEntity<Map<String, Object>> updateResource(@PathVariable Integer id, @RequestBody Map<String, String> payload) {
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

  @GetMapping("/actividades")
  public Map<String, Object> actividades() { return Map.of("data", service.listActividades()); }

  @PostMapping("/actividades")
  public Map<String, Object> addActividad(@RequestBody Map<String, Object> payload) { return Map.of("data", service.addActividad(payload)); }

  @PutMapping("/actividades/{id}")
  public ResponseEntity<Map<String, Object>> updateActividad(@PathVariable Integer id, @RequestBody Map<String, Object> payload) {
    var updated = service.updateActividad(id, payload);
    return updated == null
      ? ResponseEntity.status(404).body(Map.of("error", "not found"))
      : ResponseEntity.ok(Map.of("data", updated));
  }

  @DeleteMapping("/actividades/{id}")
  public ResponseEntity<Map<String, Object>> deleteActividad(@PathVariable Integer id) {
    return service.deleteActividad(id)
      ? ResponseEntity.ok(Map.of("data", Map.of("deleted", true)))
      : ResponseEntity.status(404).body(Map.of("error", "not found"));
  }

  @GetMapping("/audit")
  public Map<String, Object> audit() { return Map.of("data", service.listAuditLogs()); }
}
