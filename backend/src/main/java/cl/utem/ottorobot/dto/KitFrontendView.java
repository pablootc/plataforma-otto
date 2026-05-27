package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Kit;
import cl.utem.ottorobot.model.enums.EstadoKit;

public record KitFrontendView(
    String id,
    String type,
    String school,
    String teacher,
    String status
) {
    public static KitFrontendView from(Kit kit) {
        String school = "Sin asignar";
        String teacher = "—";
        if (kit.getCurso() != null) {
            if (kit.getCurso().getColegio() != null) {
                school = kit.getCurso().getColegio().getNombre();
            }
            if (kit.getCurso().getProfesor() != null) {
                teacher = kit.getCurso().getProfesor().getEmail();
            } else {
                teacher = kit.getCurso().getNombre();
            }
        }
        return new KitFrontendView(
            kit.getKitId(),
            "OTTO DIY",
            school,
            teacher,
            toFrontendStatus(kit.getEstado()));
    }

    static String toFrontendStatus(EstadoKit estado) {
        return switch (estado) {
            case ASIGNADO, PRESTADO -> "Activo";
            case MANTENIMIENTO -> "Mantenimiento";
            case DISPONIBLE, INACTIVO -> "En Bodega";
        };
    }

    public static EstadoKit fromFrontendStatus(String status) {
        if (status == null) {
            return EstadoKit.DISPONIBLE;
        }
        return switch (status) {
            case "Activo" -> EstadoKit.ASIGNADO;
            case "Mantenimiento" -> EstadoKit.MANTENIMIENTO;
            default -> EstadoKit.DISPONIBLE;
        };
    }
}
