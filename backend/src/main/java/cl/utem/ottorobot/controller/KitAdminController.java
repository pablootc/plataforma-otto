package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.annotation.Audited;
import cl.utem.ottorobot.dto.BatchResult;
import cl.utem.ottorobot.dto.CreateKitRequest;
import cl.utem.ottorobot.dto.KitBatchFrontendRequest;
import cl.utem.ottorobot.dto.KitFrontendView;
import cl.utem.ottorobot.dto.KitListPayload;
import cl.utem.ottorobot.service.CsvImportService;
import cl.utem.ottorobot.service.KitService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin/kits")
@PreAuthorize("hasRole('ADMIN')")
public class KitAdminController {

    private final KitService kitService;
    private final CsvImportService csvImportService;

    public KitAdminController(KitService kitService, CsvImportService csvImportService) {
        this.kitService = kitService;
        this.csvImportService = csvImportService;
    }

    @GetMapping
    @Audited(accion = "LISTAR_KITS", entidad = "kits")
    public ResponseEntity<Map<String, KitListPayload>> list(
            @RequestParam(required = false) String estado,
            @RequestParam(required = false) UUID colegioId,
            @RequestParam(required = false) String nivelEtario) {
        return ResponseEntity.ok(Map.of("data", kitService.listForAdmin(estado, colegioId, nivelEtario)));
    }

    @PostMapping
    @Audited(accion = "CREAR_KIT", entidad = "kits")
    public ResponseEntity<Map<String, KitFrontendView>> create(
            @RequestBody @Valid CreateKitRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        KitFrontendView created = kitService.create(req, uid(auth), ip(httpReq));
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("data", created));
    }

    @PostMapping("/batch")
    @Audited(accion = "GENERAR_LOTE_KITS", entidad = "kits")
    public ResponseEntity<Map<String, Object>> batch(
            @RequestBody @Valid KitBatchFrontendRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        BatchResult result = kitService.generateBatch(req.toServiceRequest(), uid(auth), ip(httpReq));
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "data", Map.of("count", result.generados(), "kits", result.kitIds())));
    }

    @PostMapping(value = "/import", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Audited(accion = "IMPORTAR_CSV_KITS", entidad = "kits")
    public ResponseEntity<Map<String, String>> importCsv(
            @RequestParam("file") MultipartFile file,
            Authentication auth, HttpServletRequest httpReq) throws Exception {
        csvImportService.processAsync(file.getBytes(), uid(auth), ip(httpReq));
        return ResponseEntity.accepted().body(Map.of("data", Map.of("mensaje", "Importación en proceso")));
    }

    @PostMapping(value = "/csv", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> importCsvAlias(
            @RequestParam("file") MultipartFile file,
            Authentication auth, HttpServletRequest httpReq) throws Exception {
        return importCsv(file, auth, httpReq);
    }

    @PutMapping("/{kitId}")
    @Audited(accion = "ACTUALIZAR_KIT", entidad = "kits")
    public ResponseEntity<Map<String, KitFrontendView>> update(
            @PathVariable String kitId,
            @RequestBody CreateKitRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        KitFrontendView updated = kitService.updateByKitIdFromFrontend(kitId, req, uid(auth), ip(httpReq));
        return ResponseEntity.ok(Map.of("data", updated));
    }

    @DeleteMapping("/{kitId}")
    @Audited(accion = "ELIMINAR_KIT", entidad = "kits")
    public ResponseEntity<Map<String, Object>> delete(
            @PathVariable String kitId,
            Authentication auth, HttpServletRequest httpReq) {
        kitService.softDeleteByKitId(kitId, uid(auth), ip(httpReq));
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
