package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.annotation.Audited;
import cl.utem.ottorobot.dto.ActividadAdminView;
import cl.utem.ottorobot.dto.ActividadResponse;
import cl.utem.ottorobot.dto.ActividadMutationRequest;
import cl.utem.ottorobot.dto.PageResponse;
import cl.utem.ottorobot.service.ActividadService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ActividadController {

    private final ActividadService actividadService;

    public ActividadController(ActividadService actividadService) {
        this.actividadService = actividadService;
    }

    @GetMapping("/api/actividades")
    public ResponseEntity<Map<String, PageResponse<ActividadResponse>>> list(
            @RequestParam(required = false) String nivel,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        return ResponseEntity.ok(Map.of("data", actividadService.listPaged(nivel, page, size)));
    }

    @GetMapping("/api/admin/actividades")
    @PreAuthorize("hasRole('ADMIN')")
    @Audited(accion = "LISTAR_ACTIVIDADES", entidad = "actividades")
    public ResponseEntity<Map<String, List<ActividadAdminView>>> listAdmin() {
        return ResponseEntity.ok(Map.of("data", actividadService.listAdmin()));
    }

    @PostMapping("/api/admin/actividades")
    @PreAuthorize("hasRole('ADMIN')")
    @Audited(accion = "CREAR_ACTIVIDAD", entidad = "actividades")
    public ResponseEntity<Map<String, ActividadAdminView>> create(
            @RequestBody @Valid ActividadMutationRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        ActividadAdminView created = actividadService.createAdmin(req, uid(auth), ip(httpReq));
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("data", created));
    }

    @PutMapping("/api/admin/actividades/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Audited(accion = "ACTUALIZAR_ACTIVIDAD", entidad = "actividades")
    public ResponseEntity<Map<String, ActividadAdminView>> update(
            @PathVariable UUID id,
            @RequestBody ActividadMutationRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        return ResponseEntity.ok(Map.of("data",
            actividadService.updateAdmin(id, req, uid(auth), ip(httpReq))));
    }

    @DeleteMapping("/api/admin/actividades/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Audited(accion = "ELIMINAR_ACTIVIDAD", entidad = "actividades")
    public ResponseEntity<Map<String, Object>> delete(
            @PathVariable UUID id,
            Authentication auth, HttpServletRequest httpReq) {
        actividadService.softDelete(id, uid(auth), ip(httpReq));
        return ResponseEntity.ok(Map.of("data", Map.of("deleted", true)));
    }

    private String uid(Authentication auth) {
        return (String) auth.getPrincipal();
    }

    private String ip(HttpServletRequest req) {
        String fwd = req.getHeader("X-Forwarded-For");
        return (fwd != null && !fwd.isBlank()) ? fwd.split(",")[0].trim() : req.getRemoteAddr();
    }
}
