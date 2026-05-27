package cl.utem.ottorobot.dto;

import cl.utem.ottorobot.model.entity.Actividad;
import cl.utem.ottorobot.model.enums.NivelEtario;
import cl.utem.ottorobot.model.enums.TipoActividad;

public record ActividadAdminView(
    String id,
    String titulo,
    String tipo,
    String nivel_etario,
    Integer duracion_min,
    String objetivo_aprendizaje,
    boolean activa
) {
    public static ActividadAdminView from(Actividad a) {
        return new ActividadAdminView(
            a.getId().toString(),
            a.getTitulo(),
            toFrontendTipo(a.getTipo()),
            toFrontendNivel(a.getNivelEtario()),
            a.getDuracionMin(),
            a.getObjetivo(),
            !a.getEliminado());
    }

    private static String toFrontendTipo(TipoActividad tipo) {
        return switch (tipo) {
            case ARMADO -> "Armado";
            case CODIGO -> "Programación";
            case DESAFIO -> "Desafío";
        };
    }

    private static String toFrontendNivel(NivelEtario nivel) {
        return switch (nivel) {
            case PARVULARIA -> "parvularia";
            case BASICA_INICIAL -> "basica_inicial";
            case BASICA_MEDIA -> "basica_media";
        };
    }
}
