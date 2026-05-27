package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.enums.NivelEtario;
import cl.utem.ottorobot.model.enums.TipoActividad;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;

public record ActividadMutationRequest(
    @NotBlank String titulo,
    String tipo,
    @JsonProperty("nivel_etario") String nivelEtario,
    @JsonProperty("duracion_min") Integer duracionMin,
    @JsonProperty("objetivo_aprendizaje") String objetivoAprendizaje,
    Boolean activa
) {
    public TipoActividad resolveTipo() {
        if (tipo == null) {
            return TipoActividad.ARMADO;
        }
        return switch (tipo) {
            case "Programación" -> TipoActividad.CODIGO;
            case "Desafío" -> TipoActividad.DESAFIO;
            case "Armado", "Matemáticas", "Ciencias" -> TipoActividad.ARMADO;
            default -> TipoActividad.valueOf(tipo.toUpperCase());
        };
    }

    public NivelEtario resolveNivel() {
        if (nivelEtario == null) {
            return NivelEtario.BASICA_INICIAL;
        }
        return NivelEtario.valueOf(nivelEtario.trim().toUpperCase());
    }
}
