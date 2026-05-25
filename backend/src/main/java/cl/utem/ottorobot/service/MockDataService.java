package cl.utem.ottorobot.service;

import cl.utem.ottorobot.model.Models.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class MockDataService {
  private final AtomicInteger userId = new AtomicInteger(5);
  private final AtomicInteger resourceId = new AtomicInteger(7);
  private final AtomicInteger activityId = new AtomicInteger(6);
  private final AtomicInteger auditId = new AtomicInteger(4);
  private final AtomicInteger kitSeq = new AtomicInteger(1405);

  private final List<User> users = new ArrayList<>(List.of(
    new User(1, "Juan Perez", "p1@correo.cl", "Profesor", "Colegio Piloto Central", "Activo"),
    new User(2, "Maria Garcia", "m.garcia@utem.cl", "Admin", "UTEM - Innova", "Activo"),
    new User(3, "Pedro Soto", "psoto@colegio.cl", "Profesor", "Escuela Capitan Pastene", "Pendiente"),
    new User(4, "Fernanda Rojas", "frojas@redpiloto.org", "Agente Municipal", "Red territorial piloto", "Activo")
  ));

  private final List<Colegio> colegios = new ArrayList<>(List.of(
    new Colegio(1, "Colegio Piloto Central", "Av. Los Libertadores 1234", "Renca"),
    new Colegio(2, "Escuela Capitan Pastene", "Calle Pastene 456", "Renca"),
    new Colegio(3, "Instituto Cumbre de Condores", "Pasaje Condores 789", "Renca")
  ));

  private final List<Kit> kits = new ArrayList<>(List.of(
    new Kit("RC-1201", "OTTO DIY", "Colegio Piloto Central", "Juan Perez", "Activo"),
    new Kit("RC-1202", "OTTO DIY", "Colegio Piloto Central", "Juan Perez", "Activo"),
    new Kit("RC-1301", "OTTO Humanoid", "UTEM HUB", "Maria Garcia", "En Bodega"),
    new Kit("RC-1404", "OTTO DIY", "Escuela Capitan Pastene", "Pedro Soto", "Mantenimiento")
  ));

  private final List<Resource> resources = new ArrayList<>(List.of(
    new Resource(1, "Manual OTTO Introduccion", "PDF", "4.2 MB", "2026-03-10", "Sexto ano", "Manuales y Guias", 1250),
    new Resource(2, "Tutorial Primeros Pasos con OTTO", "PDF", "2.8 MB", "2026-03-15", "Sexto ano", "Tutoriales", 980),
    new Resource(3, "Guia de Programacion por Bloques", "PDF", "3.5 MB", "2026-03-20", "Sexto ano", "Manuales y Guias", 640),
    new Resource(4, "Solucion de Problemas Comunes", "PDF", "1.8 MB", "2026-03-25", "Docentes", "Manuales y Guias", 420),
    new Resource(5, "Actividades Extra Nivel Avanzado", "DOCX", "2.1 MB", "2026-03-28", "Sexto ano", "Tutoriales", 356),
    new Resource(6, "Planificacion Semanal (Mes 1)", "DOCX", "1.1 MB", "2026-03-30", "Docentes", "Manuales y Guias", 840)
  ));

  private final List<AuditLog> auditLogs = new ArrayList<>(List.of(
    new AuditLog(1, "admin", "Generacion de Batch RC-1400", "2026-03-29 12:45", "192.168.1.45"),
    new AuditLog(2, "p1@correo.cl", "Inicio de sesion", "2026-03-29 11:30", "200.54.12.3"),
    new AuditLog(3, "admin", "Modificacion de Guia de Armado", "2026-03-28 16:20", "192.168.1.45")
  ));

  private final List<Actividad> actividades = new ArrayList<>(List.of(
    new Actividad(1, "Armado Basico de OTTO", "Armado", "basica_inicial", 45, "El estudiante identifica y ensambla las piezas fundamentales del robot OTTO.", true),
    new Actividad(2, "Programacion por Bloques: Movimiento", "Programacion", "basica_media", 60, "El estudiante programa secuencias de movimiento usando bloques logicos.", true),
    new Actividad(3, "Desafio de Laberinto", "Desafio", "basica_media", 90, "El estudiante disena un algoritmo para resolver un laberinto fisico.", true),
    new Actividad(4, "Fracciones con OTTO", "Matematicas", "basica_inicial", 50, "El estudiante usa el desplazamiento del robot para representar fracciones.", false),
    new Actividad(5, "Sensores y el Mundo Natural", "Ciencias", "parvularia", 30, "El estudiante comprende como los sensores imitan organos de los sentidos.", true)
  ));

  public Map<String, Object> adminMetrics() {
    return Map.of(
      "activeKits", 1248,
      "teachers", (int) users.stream().filter(user -> "Profesor".equals(user.role())).count(),
      "schools", 12,
      "averageUsageMinutes", 145
    );
  }

  public List<User> listUsers() { return users; }

  public User addUser(Map<String, String> payload) {
    var next = new User(userId.getAndIncrement(), payload.get("name"), payload.get("email"), payload.get("role"), payload.get("school"), payload.getOrDefault("status", "Pendiente"));
    users.add(next);
    audit("admin", "Invitacion de usuario " + next.email());
    return next;
  }

  public User updateUser(Integer id, Map<String, String> payload) {
    for (int i = 0; i < users.size(); i++) {
      User current = users.get(i);
      if (current.id().equals(id)) {
        User updated = new User(id, payload.get("name"), payload.get("email"), payload.get("role"), payload.get("school"), payload.get("status"));
        users.set(i, updated);
        audit("admin", "Actualizacion de usuario " + updated.email());
        return updated;
      }
    }
    return null;
  }

  public boolean deleteUser(Integer id) {
    boolean removed = users.removeIf(u -> u.id().equals(id));
    if (removed) audit("admin", "Eliminacion de usuario " + id);
    return removed;
  }

  public List<Colegio> listColegios() { return colegios; }

  public List<Kit> listKits() { return kits; }

  public Kit addKit(Map<String, String> payload) {
    Kit next = new Kit("RC-" + kitSeq.getAndIncrement(), payload.get("type"), payload.get("school"), payload.get("teacher"), payload.getOrDefault("status", "En Bodega"));
    kits.add(next);
    audit("admin", "Creacion de kit " + next.id());
    return next;
  }

  public List<Kit> generateKitBatch(Map<String, Object> payload) {
    String prefix = String.valueOf(payload.getOrDefault("prefix", "RC"));
    int count = ((Number) payload.getOrDefault("count", 10)).intValue();
    String school = String.valueOf(payload.getOrDefault("school", "UTEM HUB"));
    String teacher = String.valueOf(payload.getOrDefault("teacher", "Docente"));
    String type = String.valueOf(payload.getOrDefault("type", "OTTO DIY"));
    List<Kit> created = new ArrayList<>();
    for (int i = 0; i < count; i++) {
      Kit kit = new Kit(prefix + "-" + kitSeq.getAndIncrement(), type, school, teacher, "En Bodega");
      kits.add(kit);
      created.add(kit);
    }
    audit("admin", "Generacion de lote de " + count + " kits (prefijo " + prefix + ")");
    return created;
  }

  public Kit updateKit(String id, Map<String, String> payload) {
    for (int i = 0; i < kits.size(); i++) {
      Kit current = kits.get(i);
      if (current.id().equals(id)) {
        Kit updated = new Kit(id, payload.get("type"), payload.get("school"), payload.get("teacher"), payload.get("status"));
        kits.set(i, updated);
        audit("admin", "Actualizacion de kit " + id);
        return updated;
      }
    }
    return null;
  }

  public boolean deleteKit(String id) {
    boolean removed = kits.removeIf(k -> k.id().equals(id));
    if (removed) audit("admin", "Eliminacion de kit " + id);
    return removed;
  }

  public List<Resource> listResources(String query) {
    if (query == null || query.isBlank()) return resources;
    String q = query.toLowerCase();
    return resources.stream()
      .filter(resource -> resource.title().toLowerCase().contains(q) || resource.category().toLowerCase().contains(q))
      .toList();
  }

  public Resource addResource(Map<String, String> payload) {
    Resource next = new Resource(resourceId.getAndIncrement(), payload.get("title"), payload.get("type"), payload.getOrDefault("size", "—"), payload.getOrDefault("date", LocalDate.now().toString()), payload.getOrDefault("level", "Docentes"), payload.getOrDefault("category", "Manuales y Guias"), 0);
    resources.add(next);
    audit("admin", "Creacion de recurso " + next.title());
    return next;
  }

  public Resource updateResource(Integer id, Map<String, String> payload) {
    for (int i = 0; i < resources.size(); i++) {
      Resource current = resources.get(i);
      if (current.id().equals(id)) {
        Resource updated = new Resource(id, payload.get("title"), payload.get("type"), payload.get("size"), payload.get("date"), payload.get("level"), payload.get("category"), current.downloads());
        resources.set(i, updated);
        audit("admin", "Actualizacion de recurso " + updated.title());
        return updated;
      }
    }
    return null;
  }

  public boolean deleteResource(Integer id) {
    boolean removed = resources.removeIf(r -> r.id().equals(id));
    if (removed) audit("admin", "Eliminacion de recurso " + id);
    return removed;
  }

  public List<AuditLog> listAuditLogs() {
    return auditLogs.stream().limit(20).toList();
  }

  public List<Actividad> listActividades() { return actividades; }

  public Actividad addActividad(Map<String, Object> payload) {
    Actividad next = new Actividad(
      activityId.getAndIncrement(),
      String.valueOf(payload.get("titulo")),
      String.valueOf(payload.get("tipo")),
      String.valueOf(payload.get("nivel_etario")),
      ((Number) payload.getOrDefault("duracion_min", 30)).intValue(),
      String.valueOf(payload.get("objetivo_aprendizaje")),
      Boolean.TRUE.equals(payload.get("activa")) || payload.get("activa") == null
    );
    actividades.add(next);
    audit("admin", "Creacion de actividad " + next.titulo());
    return next;
  }

  public Actividad updateActividad(Integer id, Map<String, Object> payload) {
    for (int i = 0; i < actividades.size(); i++) {
      Actividad current = actividades.get(i);
      if (current.id().equals(id)) {
        Actividad updated = new Actividad(id, String.valueOf(payload.get("titulo")), String.valueOf(payload.get("tipo")), String.valueOf(payload.get("nivel_etario")), ((Number) payload.getOrDefault("duracion_min", current.duracion_min())).intValue(), String.valueOf(payload.get("objetivo_aprendizaje")), Boolean.TRUE.equals(payload.get("activa")));
        actividades.set(i, updated);
        audit("admin", "Actualizacion de actividad " + updated.titulo());
        return updated;
      }
    }
    return null;
  }

  public boolean deleteActividad(Integer id) {
    boolean removed = actividades.removeIf(a -> a.id().equals(id));
    if (removed) audit("admin", "Eliminacion de actividad " + id);
    return removed;
  }

  public Map<String, Object> teacherDashboard() {
    return Map.of(
      "totalStudents", 90,
      "averageProgress", 65,
      "completedChallenges", 234,
      "activeToday", 79,
      "students", List.of(
        new StudentRow("RC-BN-01", "6A", "Intermedio", 450, 8, "2026-04-09", "Activo"),
        new StudentRow("RC-BN-02", "6A", "Avanzado", 720, 12, "2026-04-10", "Activo"),
        new StudentRow("RC-BN-03", "6B", "Basico", 180, 3, "2026-04-07", "Inactivo"),
        new StudentRow("RC-CP-10", "6A", "Intermedio", 390, 7, "2026-04-09", "Activo")
      )
    );
  }

  public List<Map<String, Object>> teacherResources(String query) {
    return listResources(query).stream()
      .map(resource -> Map.<String, Object>of(
        "id", resource.id(),
        "title", resource.title(),
        "type", resource.type(),
        "size", resource.size(),
        "date", resource.date(),
        "category", resource.category()
      ))
      .toList();
  }

  public Map<String, Object> municipalDashboard() {
    return Map.of(
      "headline", List.of(
        Map.of("label", "Kits en red", "value", "1,248", "tone", "dark"),
        Map.of("label", "Tasa de completitud", "value", "72%", "tone", "green"),
        Map.of("label", "Colegios activos", "value", "12", "tone", "innova")
      ),
      "filters", List.of("Renca", "6° básico", "Parvularia", "Últimos 30 días"),
      "schools", List.of(
        new MunicipalSchoolRow("Colegio Piloto Central - Renca", "Básica media", 24, 81, 148),
        new MunicipalSchoolRow("Escuela Capitán Pastene - Renca", "Básica inicial", 18, 67, 112),
        new MunicipalSchoolRow("Liceo Cumbre de Cóndores - Renca", "Básica media", 31, 86, 164),
        new MunicipalSchoolRow("Red territorial piloto - Renca", "Parvularia", 9, 54, 68)
      ),
      "notes", List.of(
        "Las métricas son agregadas y no exponen datos personales de estudiantes.",
        "La vista de agente municipal se alimenta de telemetría anonima por ID de kit.",
        "Los filtros permiten revisar tendencia por establecimiento y nivel etario."
      )
    );
  }

  public Map<String, Object> studentDashboard() {
    return Map.of(
      "streakPoints", 1250,
      "buildProgress", 66,
      "currentLevel", "Explorador",
      "levelProgress", 33
    );
  }

  public String chatbotReply(String prompt) {
    String input = prompt.toLowerCase();
    if (input.contains("servo")) {
      return "Para calibrar servos SG90, conecta el kit, ejecuta la rutina de calibracion y valida el centro mecanico antes de atornillar.";
    }
    if (input.contains("fraccion") || input.contains("matemat")) {
      return "Puedes usar OTTO para representar fracciones: cada avance equivale a una parte del total y luego comparar recorridos entre equipos.";
    }
    if (input.contains("bloque") || input.contains("program")) {
      return "Comienza con secuencias de 2 bloques (avanzar/girar) y luego agrega un bucle simple para reforzar patrones.";
    }
    return "Te recomiendo iniciar con una actividad corta de armado y cerrar con una pregunta guia: que cambiaria tu robot para mejorar?";
  }

  private void audit(String user, String action) {
    auditLogs.add(0, new AuditLog(auditId.getAndIncrement(), user, action, LocalDate.now() + " 12:00", "127.0.0.1"));
  }
}
