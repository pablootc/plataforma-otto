package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Usuario;
import java.time.OffsetDateTime;
import java.util.UUID;

public record UsuarioResponse(UUID id, String email, String rol, String estado, OffsetDateTime creadoEn) {

    public static UsuarioResponse from(Usuario u) {
        return new UsuarioResponse(u.getId(), u.getEmail(), u.getRol().name(), u.getEstado().name(), u.getCreadoEn());
    }
}
