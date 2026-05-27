package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.enums.NivelEtario;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record CreateCursoRequest(
    @NotBlank(message = "nombre es obligatorio") String nombre,
    @NotNull(message = "nivelEtario es obligatorio") NivelEtario nivelEtario,
    @NotNull(message = "colegioId es obligatorio") UUID colegioId,
    UUID profesorId
) {
}
