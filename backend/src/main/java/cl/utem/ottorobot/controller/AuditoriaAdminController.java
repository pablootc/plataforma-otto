package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.dto.AuditLogView;
import cl.utem.ottorobot.dto.AuditoriaResponse;
import cl.utem.ottorobot.dto.PageResponse;
import cl.utem.ottorobot.repository.jpa.AuditoriaRepository;
import jakarta.servlet.http.HttpServletRequest;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@PreAuthorize("hasRole('ADMIN')")
public class AuditoriaAdminController {

    private final AuditoriaRepository auditoriaRepository;

    public AuditoriaAdminController(AuditoriaRepository auditoriaRepository) {
        this.auditoriaRepository = auditoriaRepository;
    }

    @GetMapping("/api/admin/audit")
    public ResponseEntity<Map<String, List<AuditLogView>>> listLegacy(
            @RequestParam(required = false) String desde,
            @RequestParam(required = false) String hasta,
            @RequestParam(required = false) String usuarioUid,
            @RequestParam(required = false) String accion,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        return ResponseEntity.ok(Map.of("data", queryLogs(desde, hasta, usuarioUid, accion, page, size)));
    }

    @GetMapping("/api/admin/auditoria")
    public ResponseEntity<Map<String, PageResponse<AuditoriaResponse>>> listPaged(
            @RequestParam(required = false) String desde,
            @RequestParam(required = false) String hasta,
            @RequestParam(required = false) String usuarioUid,
            @RequestParam(required = false) String accion,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        OffsetDateTime desdeDate = parseDate(desde);
        OffsetDateTime hastaDate = parseDate(hasta);
        int safeSize = Math.min(size, 100);
        PageRequest pageable = PageRequest.of(page, safeSize);
        PageResponse<AuditoriaResponse> result = PageResponse.from(
            auditoriaRepository.findFiltered(desdeDate, hastaDate, usuarioUid, accion, pageable)
                .map(AuditoriaResponse::from));
        return ResponseEntity.ok(Map.of("data", result));
    }

    private List<AuditLogView> queryLogs(String desde, String hasta, String usuarioUid,
            String accion, int page, int size) {
        int safeSize = Math.min(size, 100);
        return auditoriaRepository.findFiltered(parseDate(desde), parseDate(hasta),
                usuarioUid, accion, PageRequest.of(page, safeSize))
            .map(AuditLogView::from).getContent();
    }

    private OffsetDateTime parseDate(String value) {
        return value != null && !value.isBlank() ? OffsetDateTime.parse(value) : null;
    }
}
