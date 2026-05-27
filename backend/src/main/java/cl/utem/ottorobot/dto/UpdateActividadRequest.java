package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.enums.NivelEtario;
import cl.utem.ottorobot.model.enums.TipoActividad;

public record UpdateActividadRequest(
    String titulo,
    TipoActividad tipo,
    NivelEtario nivelEtario,
    Integer duracionMin,
    String objetivo
) {
}
