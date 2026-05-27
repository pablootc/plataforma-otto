package cl.utem.ottorobot.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import java.util.UUID;

public record KitBatchFrontendRequest(
    @NotBlank String prefix,
    @Min(1) @Max(500) @JsonAlias("count") int cantidad,
    String type,
    String school,
    String teacher,
    UUID cursoId
) {
    public CreateKitBatchRequest toServiceRequest() {
        return new CreateKitBatchRequest(prefix, cantidad, cursoId);
    }
}
