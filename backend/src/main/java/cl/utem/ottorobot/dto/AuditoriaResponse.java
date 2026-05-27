package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Auditoria;
import java.time.OffsetDateTime;
import java.util.UUID;

public record AuditoriaResponse(
    UUID id, String usuarioUid, String accion,
    String entidad, String entidadId,
    String ip, OffsetDateTime timestamp
) {
    public static AuditoriaResponse from(Auditoria a) {
        return new AuditoriaResponse(a.getId(), a.getUsuarioUid(), a.getAccion(),
            a.getEntidad(), a.getEntidadId(), a.getIp(), a.getTimestamp());
    }
}
