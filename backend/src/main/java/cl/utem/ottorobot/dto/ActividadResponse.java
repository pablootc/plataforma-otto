package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Actividad;
import java.util.UUID;

public record ActividadResponse(
    UUID id, String titulo, String tipo, String nivelEtario,
    Integer duracionMin, String objetivo
) {
    public static ActividadResponse from(Actividad a) {
        return new ActividadResponse(a.getId(), a.getTitulo(), a.getTipo().name(),
            a.getNivelEtario().name(), a.getDuracionMin(), a.getObjetivo());
    }
}
