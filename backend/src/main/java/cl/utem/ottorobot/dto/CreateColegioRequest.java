package cl.utem.ottorobot.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateColegioRequest(
    @NotBlank(message = "nombre es obligatorio") String nombre,
    String comuna
) {
}
