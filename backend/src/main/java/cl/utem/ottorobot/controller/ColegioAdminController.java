package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.annotation.Audited;
import cl.utem.ottorobot.dto.ColegioResponse;
import cl.utem.ottorobot.dto.CreateColegioRequest;
import cl.utem.ottorobot.dto.CreateCursoRequest;
import cl.utem.ottorobot.dto.CursoResponse;
import cl.utem.ottorobot.service.ColegioService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class ColegioAdminController {

    private final ColegioService colegioService;

    public ColegioAdminController(ColegioService colegioService) {
        this.colegioService = colegioService;
    }

    @GetMapping("/colegios")
    @Audited(accion = "LISTAR_COLEGIOS", entidad = "colegios")
    public ResponseEntity<Map<String, List<ColegioResponse>>> listColegios() {
        return ResponseEntity.ok(Map.of("data", colegioService.listAll()));
    }

    @PostMapping("/colegios")
    @Audited(accion = "CREAR_COLEGIO", entidad = "colegios")
    public ResponseEntity<Map<String, ColegioResponse>> createColegio(
            @RequestBody @Valid CreateColegioRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        ColegioResponse created = colegioService.create(req, uid(auth), ip(httpReq));
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("data", created));
    }

    @GetMapping("/cursos")
    @Audited(accion = "LISTAR_CURSOS", entidad = "cursos")
    public ResponseEntity<Map<String, List<CursoResponse>>> listCursos(
            @RequestParam UUID colegioId) {
        return ResponseEntity.ok(Map.of("data", colegioService.listCursos(colegioId)));
    }

    @GetMapping("/colegios/{colegioId}/cursos")
    public ResponseEntity<Map<String, List<CursoResponse>>> listCursosByColegio(
            @PathVariable UUID colegioId) {
        return ResponseEntity.ok(Map.of("data", colegioService.listCursos(colegioId)));
    }

    @PostMapping("/cursos")
    @Audited(accion = "CREAR_CURSO", entidad = "cursos")
    public ResponseEntity<Map<String, CursoResponse>> createCurso(
            @RequestBody @Valid CreateCursoRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        CursoResponse created = colegioService.createCurso(req, uid(auth), ip(httpReq));
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("data", created));
    }

    private String uid(Authentication auth) {
        return (String) auth.getPrincipal();
    }

    private String ip(HttpServletRequest req) {
        String fwd = req.getHeader("X-Forwarded-For");
        return (fwd != null && !fwd.isBlank()) ? fwd.split(",")[0].trim() : req.getRemoteAddr();
    }
}
