package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.dto.LoginRequest;
import cl.utem.ottorobot.dto.LoginResponse;
import cl.utem.ottorobot.exception.RateLimitExceededException;
import cl.utem.ottorobot.exception.UnauthorizedException;
import cl.utem.ottorobot.model.entity.Usuario;
import cl.utem.ottorobot.model.enums.EstadoUsuario;
import cl.utem.ottorobot.repository.jpa.UsuarioRepository;
import cl.utem.ottorobot.service.AuditService;
import cl.utem.ottorobot.service.FirebaseAuthService;
import cl.utem.ottorobot.service.RateLimitingService;
import com.google.firebase.auth.FirebaseToken;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.Optional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final FirebaseAuthService firebaseAuthService;
    private final UsuarioRepository usuarioRepository;
    private final RateLimitingService rateLimitingService;
    private final AuditService auditService;

    public AuthController(FirebaseAuthService firebaseAuthService, UsuarioRepository usuarioRepository,
            RateLimitingService rateLimitingService, AuditService auditService) {
        this.firebaseAuthService = firebaseAuthService;
        this.usuarioRepository = usuarioRepository;
        this.rateLimitingService = rateLimitingService;
        this.auditService = auditService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody @Valid LoginRequest req,
            HttpServletRequest httpReq) {
        String ip = resolveClientIp(httpReq);
        if (!rateLimitingService.tryConsumeLogin(ip)) {
            auditService.log("anonymous", "LOGIN_RATE_LIMITED", null, null, ip);
            throw new RateLimitExceededException("Demasiados intentos. Intente en 15 minutos.");
        }
        Optional<FirebaseToken> tokenOpt = firebaseAuthService.verifyIdToken(req.idToken());
        if (tokenOpt.isEmpty()) {
            auditService.log("anonymous", "LOGIN_TOKEN_INVALIDO", null, null, ip);
            throw new UnauthorizedException("Credenciales inválidas");
        }
        FirebaseToken decoded = tokenOpt.get();
        String uid = decoded.getUid();
        String email = decoded.getEmail();

        Optional<Usuario> userOpt = usuarioRepository.findByFirebaseUid(uid);
        if (userOpt.isEmpty() && email != null) {
            userOpt = usuarioRepository.findByEmail(email);
            userOpt.ifPresent(u -> {
                u.setFirebaseUid(uid);
                usuarioRepository.save(u);
            });
        }
        if (userOpt.isEmpty()) {
            auditService.log(uid, "LOGIN_USUARIO_NO_REGISTRADO", null, null, ip);
            throw new UnauthorizedException("Usuario no habilitado en el sistema");
        }
        Usuario usuario = userOpt.get();
        if (usuario.getEliminado() || usuario.getEstado() == EstadoUsuario.INACTIVO) {
            auditService.log(uid, "LOGIN_CUENTA_DESACTIVADA", null, null, ip);
            throw new UnauthorizedException("Cuenta desactivada");
        }
        auditService.log(uid, "LOGIN_EXITOSO", "usuarios", usuario.getId().toString(), ip);
        return ResponseEntity.ok(new LoginResponse(uid, email, usuario.getRol().name()));
    }

    private String resolveClientIp(HttpServletRequest req) {
        String forwarded = req.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return req.getRemoteAddr();
    }
}
