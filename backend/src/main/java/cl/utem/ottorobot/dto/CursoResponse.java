package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Curso;
import java.util.UUID;

public record CursoResponse(
    UUID id, String nombre, String nivelEtario,
    UUID colegioId, String colegioNombre,
    UUID profesorId
) {
    public static CursoResponse from(Curso c) {
        UUID colegioId = c.getColegio() != null ? c.getColegio().getId() : null;
        String colegioNombre = c.getColegio() != null ? c.getColegio().getNombre() : null;
        UUID profesorId = c.getProfesor() != null ? c.getProfesor().getId() : null;
        return new CursoResponse(c.getId(), c.getNombre(), c.getNivelEtario().name(),
            colegioId, colegioNombre, profesorId);
    }
}
