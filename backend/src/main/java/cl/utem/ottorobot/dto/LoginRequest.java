package cl.utem.ottorobot.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(@NotBlank(message = "idToken es obligatorio") String idToken) {
}
