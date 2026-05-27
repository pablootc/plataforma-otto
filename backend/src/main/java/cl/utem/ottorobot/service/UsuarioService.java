package cl.utem.ottorobot.service;

import cl.utem.ottorobot.dto.CreateUsuarioRequest;
import cl.utem.ottorobot.dto.PageResponse;
import cl.utem.ottorobot.dto.UpdateUsuarioRequest;
import cl.utem.ottorobot.dto.UsuarioResponse;
import cl.utem.ottorobot.exception.ConflictException;
import cl.utem.ottorobot.exception.NotFoundException;
import cl.utem.ottorobot.model.entity.Usuario;
import cl.utem.ottorobot.model.enums.EstadoUsuario;
import cl.utem.ottorobot.repository.jpa.UsuarioRepository;
import java.util.UUID;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final AuditService auditService;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository usuarioRepository, AuditService auditService,
            PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.auditService = auditService;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public PageResponse<UsuarioResponse> findAll(int page, int size) {
        int safeSize = Math.min(size, 100);
        PageRequest pageable = PageRequest.of(page, safeSize, Sort.by("creadoEn").descending());
        return PageResponse.from(usuarioRepository.findAll(pageable).map(UsuarioResponse::from));
    }

    @Transactional
    public UsuarioResponse create(CreateUsuarioRequest req, String requesterUid, String ip) {
        if (usuarioRepository.existsByEmail(req.email())) {
            throw new ConflictException("Email ya registrado: " + req.email());
        }
        Usuario usuario = new Usuario();
        usuario.setEmail(req.email());
        usuario.setRol(req.rol());
        usuario.setEstado(EstadoUsuario.PENDIENTE);
        usuarioRepository.save(usuario);
        auditService.log(requesterUid, "CREAR_USUARIO", "usuarios", usuario.getId().toString(), ip);
        return UsuarioResponse.from(usuario);
    }

    @Transactional
    public UsuarioResponse update(UUID id, UpdateUsuarioRequest req, String requesterUid, String ip) {
        Usuario usuario = usuarioRepository.findById(id)
            .filter(u -> !u.getEliminado())
            .orElseThrow(() -> new NotFoundException("Usuario no encontrado: " + id));
        if (req.rol() != null) {
            usuario.setRol(req.rol());
        }
        if (req.estado() != null) {
            usuario.setEstado(req.estado());
        }
        usuarioRepository.save(usuario);
        auditService.log(requesterUid, "ACTUALIZAR_USUARIO", "usuarios", id.toString(), ip);
        return UsuarioResponse.from(usuario);
    }

    @Transactional
    public void softDelete(UUID id, String requesterUid, String ip) {
        Usuario usuario = usuarioRepository.findById(id)
            .filter(u -> !u.getEliminado())
            .orElseThrow(() -> new NotFoundException("Usuario no encontrado: " + id));
        usuario.setEliminado(true);
        usuario.setEstado(EstadoUsuario.INACTIVO);
        usuarioRepository.save(usuario);
        auditService.log(requesterUid, "ELIMINAR_USUARIO", "usuarios", id.toString(), ip);
    }
}
