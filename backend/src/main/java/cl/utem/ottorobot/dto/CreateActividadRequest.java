package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.enums.NivelEtario;
import cl.utem.ottorobot.model.enums.TipoActividad;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateActividadRequest(
    @NotBlank(message = "titulo es obligatorio") String titulo,
    @NotNull(message = "tipo es obligatorio") TipoActividad tipo,
    @NotNull(message = "nivelEtario es obligatorio") NivelEtario nivelEtario,
    Integer duracionMin,
    String objetivo
) {
}
