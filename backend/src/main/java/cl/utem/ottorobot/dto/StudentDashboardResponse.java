package cl.utem.ottorobot.dto;

public record StudentDashboardResponse(
    String kitId,
    int puntajeTotal,
    int desafiosCompletados,
    int desafiosTotales,
    int progresoArmado,
    String nivel
) {
}
