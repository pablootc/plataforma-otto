package cl.utem.ottorobot.service;

import cl.utem.ottorobot.model.entity.Auditoria;
import cl.utem.ottorobot.repository.jpa.AuditoriaRepository;
import java.time.OffsetDateTime;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuditService {

    private final AuditoriaRepository auditoriaRepository;

    public AuditService(AuditoriaRepository auditoriaRepository) {
        this.auditoriaRepository = auditoriaRepository;
    }

    @Transactional
    public void log(String usuarioUid, String accion, String entidad, String entidadId, String ip) {
        Auditoria auditoria = new Auditoria();
        auditoria.setUsuarioUid(usuarioUid);
        auditoria.setAccion(accion);
        auditoria.setEntidad(entidad);
        auditoria.setEntidadId(entidadId);
        auditoria.setIp(ip);
        auditoria.setTimestamp(OffsetDateTime.now());
        auditoriaRepository.save(auditoria);
    }

    @Transactional
    public void log(String usuarioUid, String accion) {
        log(usuarioUid, accion, null, null, null);
    }
}
