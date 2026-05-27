package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.enums.EstadoKit;
import java.util.UUID;

public record UpdateKitRequest(UUID cursoId, EstadoKit estado) {
}
