package cl.utem.ottorobot.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import java.util.UUID;

public record CreateKitBatchRequest(
    @NotBlank(message = "prefix es obligatorio") String prefix,
    @Min(value = 1, message = "cantidad mínima es 1")
    @Max(value = 500, message = "cantidad máxima por lote es 500") int cantidad,
    UUID cursoId
) {
}
