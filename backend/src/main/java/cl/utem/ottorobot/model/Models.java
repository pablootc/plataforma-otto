package cl.utem.ottorobot.model;

import java.util.List;

public final class Models {
  private Models() {}

  public record ApiResponse<T>(T data) {}
  public record Metric(String label, String value, String tone) {}
  public record User(Integer id, String name, String email, String role, String school, String status) {}
  public record Colegio(Integer id, String nombre, String direccion, String comuna) {}
  public record Kit(String id, String type, String school, String teacher, String status) {}
  public record Resource(Integer id, String title, String type, String size, String date, String level, String category, Integer downloads) {}
  public record AuditLog(Integer id, String user, String action, String date, String ip) {}
  public record Actividad(Integer id, String titulo, String tipo, String nivel_etario, Integer duracion_min, String objetivo_aprendizaje, Boolean activa) {}
  public record StudentRow(String kitId, String course, String level, Integer points, Integer challenges, String lastActivity, String status) {}
  public record MunicipalSchoolRow(String school, String level, Integer activeKits, Integer completionRate, Integer avgMinutes) {}
  public record MunicipalDashboard(List<Metric> headline, List<String> filters, List<MunicipalSchoolRow> schools, List<String> notes) {}
}
