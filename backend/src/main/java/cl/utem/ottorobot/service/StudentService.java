package cl.utem.ottorobot.service;

import cl.utem.ottorobot.dto.StudentDashboardResponse;
import cl.utem.ottorobot.exception.NotFoundException;
import cl.utem.ottorobot.model.entity.Kit;
import cl.utem.ottorobot.model.enums.EstadoKit;
import cl.utem.ottorobot.model.enums.EstadoProgreso;
import cl.utem.ottorobot.repository.jpa.KitRepository;
import cl.utem.ottorobot.repository.jpa.ProgresoEstudianteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StudentService {

    private final KitRepository kitRepository;
    private final ProgresoEstudianteRepository progresoRepository;

    public StudentService(KitRepository kitRepository, ProgresoEstudianteRepository progresoRepository) {
        this.kitRepository = kitRepository;
        this.progresoRepository = progresoRepository;
    }

    @Transactional(readOnly = true)
    public StudentDashboardResponse getDashboard(String kitId) {
        Kit kit = kitRepository.findByKitIdAndEliminadoFalse(kitId)
            .orElseThrow(() -> new NotFoundException("Kit no encontrado"));
        if (kit.getEstado() == EstadoKit.INACTIVO) {
            throw new NotFoundException("Kit no disponible");
        }

        long completados = progresoRepository.countByKit_IdAndEstado(kit.getId(), EstadoProgreso.COMPLETADO);
        long totales = progresoRepository.countByKit_Id(kit.getId());
        int puntaje = progresoRepository.sumPuntajeByKit_Id(kit.getId()).intValue();
        int progreso = totales > 0 ? (int) ((completados * 100) / totales) : 0;
        String nivel = resolveNivel(puntaje);

        return new StudentDashboardResponse(kitId, puntaje, (int) completados, (int) totales, progreso, nivel);
    }

    private String resolveNivel(int puntaje) {
        if (puntaje >= 1000) {
            return "Experto";
        }
        if (puntaje >= 500) {
            return "Avanzado";
        }
        if (puntaje >= 200) {
            return "Intermedio";
        }
        return "Explorador";
    }
}
