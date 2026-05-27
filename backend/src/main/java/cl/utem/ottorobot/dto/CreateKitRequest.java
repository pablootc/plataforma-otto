package cl.utem.ottorobot.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateKitRequest(
    @NotBlank String type,
    @NotBlank String school,
    @NotBlank String teacher,
    String status
) {
}
