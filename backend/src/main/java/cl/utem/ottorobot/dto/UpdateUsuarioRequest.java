package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.enums.EstadoUsuario;
import cl.utem.ottorobot.model.enums.Rol;

public record UpdateUsuarioRequest(Rol rol, EstadoUsuario estado) {
}
