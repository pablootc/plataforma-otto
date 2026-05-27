package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.enums.Rol;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateUsuarioRequest(
    @NotBlank(message = "email es obligatorio")
    @Email(message = "email debe ser válido")
    String email,

    @NotNull(message = "rol es obligatorio")
    Rol rol
) {
}
