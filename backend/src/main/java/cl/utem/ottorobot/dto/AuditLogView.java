package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Auditoria;
import java.time.format.DateTimeFormatter;

public record AuditLogView(
    String id,
    String user,
    String action,
    String date,
    String ip
) {
    private static final DateTimeFormatter FORMAT =
        DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    public static AuditLogView from(Auditoria a) {
        return new AuditLogView(
            a.getId().toString(),
            a.getUsuarioUid(),
            a.getAccion(),
            a.getTimestamp().format(FORMAT),
            a.getIp() != null ? a.getIp() : "—");
    }
}
