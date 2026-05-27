package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Kit;
import java.time.OffsetDateTime;
import java.util.UUID;

public record KitResponse(
    UUID id, String kitId, String estado,
    UUID cursoId, String cursoNombre,
    UUID colegioId, String colegioNombre,
    String nivelEtario, OffsetDateTime creadoEn
) {
    public static KitResponse from(Kit k) {
        UUID cursoId = null;
        String cursoNombre = null;
        UUID colegioId = null;
        String colegioNombre = null;
        String nivel = null;
        if (k.getCurso() != null) {
            cursoId = k.getCurso().getId();
            cursoNombre = k.getCurso().getNombre();
            nivel = k.getCurso().getNivelEtario().name();
            if (k.getCurso().getColegio() != null) {
                colegioId = k.getCurso().getColegio().getId();
                colegioNombre = k.getCurso().getColegio().getNombre();
            }
        }
        return new KitResponse(k.getId(), k.getKitId(), k.getEstado().name(),
            cursoId, cursoNombre, colegioId, colegioNombre, nivel, k.getCreadoEn());
    }
}
