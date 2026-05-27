package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.dto.CreateUsuarioRequest;
import cl.utem.ottorobot.dto.PageResponse;
import cl.utem.ottorobot.dto.UpdateUsuarioRequest;
import cl.utem.ottorobot.dto.UsuarioResponse;
import cl.utem.ottorobot.service.UsuarioService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/usuarios")
@PreAuthorize("hasRole('ADMIN')")
public class UsuarioAdminController {

    private final UsuarioService usuarioService;

    public UsuarioAdminController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    public ResponseEntity<PageResponse<UsuarioResponse>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(usuarioService.findAll(page, size));
    }

    @PostMapping
    public ResponseEntity<UsuarioResponse> create(@RequestBody @Valid CreateUsuarioRequest req,
            Authentication auth, HttpServletRequest httpReq) {
        String uid = (String) auth.getPrincipal();
        UsuarioResponse created = usuarioService.create(req, uid, resolveIp(httpReq));
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<UsuarioResponse> update(@PathVariable UUID id,
            @RequestBody UpdateUsuarioRequest req, Authentication auth, HttpServletRequest httpReq) {
        String uid = (String) auth.getPrincipal();
        return ResponseEntity.ok(usuarioService.update(id, req, uid, resolveIp(httpReq)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id, Authentication auth,
            HttpServletRequest httpReq) {
        String uid = (String) auth.getPrincipal();
        usuarioService.softDelete(id, uid, resolveIp(httpReq));
        return ResponseEntity.noContent().build();
    }

    private String resolveIp(HttpServletRequest req) {
        String forwarded = req.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return req.getRemoteAddr();
    }
}
