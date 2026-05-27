package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Colegio;
import java.util.UUID;

public record ColegioResponse(UUID id, String nombre, String comuna, boolean activo) {

    public static ColegioResponse from(Colegio c) {
        return new ColegioResponse(c.getId(), c.getNombre(), c.getComuna(), c.getActivo());
    }
}
