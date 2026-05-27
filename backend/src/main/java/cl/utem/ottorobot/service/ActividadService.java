package cl.utem.ottorobot.service;

import cl.utem.ottorobot.dto.ActividadAdminView;
import cl.utem.ottorobot.dto.ActividadMutationRequest;
import cl.utem.ottorobot.dto.ActividadResponse;
import cl.utem.ottorobot.dto.CreateActividadRequest;
import cl.utem.ottorobot.dto.PageResponse;
import cl.utem.ottorobot.dto.UpdateActividadRequest;
import cl.utem.ottorobot.exception.NotFoundException;
import cl.utem.ottorobot.model.entity.Actividad;
import cl.utem.ottorobot.model.enums.NivelEtario;
import cl.utem.ottorobot.repository.jpa.ActividadRepository;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ActividadService {

    private final ActividadRepository actividadRepository;
    private final AuditService auditService;

    public ActividadService(ActividadRepository actividadRepository, AuditService auditService) {
        this.actividadRepository = actividadRepository;
        this.auditService = auditService;
    }

    @Transactional(readOnly = true)
    public List<ActividadResponse> listByNivel(String nivelEtario) {
        if (nivelEtario != null && !nivelEtario.isBlank()) {
            NivelEtario nivel = NivelEtario.valueOf(nivelEtario.toUpperCase());
            return actividadRepository.findByNivelEtarioAndEliminadoFalse(nivel).stream()
                .map(ActividadResponse::from).toList();
        }
        return actividadRepository.findAll(Sort.by("titulo")).stream()
            .filter(a -> !a.getEliminado())
            .map(ActividadResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public PageResponse<ActividadResponse> listPaged(String nivelEtario, int page, int size) {
        int safeSize = Math.min(size, 100);
        PageRequest pageable = PageRequest.of(page, safeSize, Sort.by("titulo"));
        if (nivelEtario != null && !nivelEtario.isBlank()) {
            NivelEtario nivel = NivelEtario.valueOf(nivelEtario.toUpperCase());
            return PageResponse.from(
                actividadRepository.findByNivelEtarioAndEliminadoFalse(nivel, pageable)
                    .map(ActividadResponse::from));
        }
        return PageResponse.from(
            actividadRepository.findByEliminadoFalse(pageable).map(ActividadResponse::from));
    }

    @Transactional(readOnly = true)
    public List<ActividadAdminView> listAdmin() {
        return actividadRepository.findByEliminadoFalse(Sort.by("titulo")).stream()
            .map(ActividadAdminView::from).toList();
    }

    @Transactional
    public ActividadAdminView createAdmin(ActividadMutationRequest req, String uid, String ip) {
        Actividad actividad = new Actividad();
        actividad.setTitulo(req.titulo());
        actividad.setTipo(req.resolveTipo());
        actividad.setNivelEtario(req.resolveNivel());
        actividad.setDuracionMin(req.duracionMin());
        actividad.setObjetivo(req.objetivoAprendizaje());
        actividadRepository.save(actividad);
        auditService.log(uid, "CREAR_ACTIVIDAD", "actividades", actividad.getId().toString(), ip);
        return ActividadAdminView.from(actividad);
    }

    @Transactional
    public ActividadAdminView updateAdmin(UUID id, ActividadMutationRequest req, String uid, String ip) {
        Actividad actividad = actividadRepository.findById(id)
            .filter(a -> !a.getEliminado())
            .orElseThrow(() -> new NotFoundException("Actividad no encontrada: " + id));
        if (req.titulo() != null) {
            actividad.setTitulo(req.titulo());
        }
        if (req.tipo() != null) {
            actividad.setTipo(req.resolveTipo());
        }
        if (req.nivelEtario() != null) {
            actividad.setNivelEtario(req.resolveNivel());
        }
        if (req.duracionMin() != null) {
            actividad.setDuracionMin(req.duracionMin());
        }
        if (req.objetivoAprendizaje() != null) {
            actividad.setObjetivo(req.objetivoAprendizaje());
        }
        actividadRepository.save(actividad);
        auditService.log(uid, "ACTUALIZAR_ACTIVIDAD", "actividades", id.toString(), ip);
        return ActividadAdminView.from(actividad);
    }

    @Transactional
    public ActividadResponse create(CreateActividadRequest req, String uid, String ip) {
        Actividad actividad = new Actividad();
        actividad.setTitulo(req.titulo());
        actividad.setTipo(req.tipo());
        actividad.setNivelEtario(req.nivelEtario());
        actividad.setDuracionMin(req.duracionMin());
        actividad.setObjetivo(req.objetivo());
        actividadRepository.save(actividad);
        auditService.log(uid, "CREAR_ACTIVIDAD", "actividades", actividad.getId().toString(), ip);
        return ActividadResponse.from(actividad);
    }

    @Transactional
    public ActividadResponse update(UUID id, UpdateActividadRequest req, String uid, String ip) {
        Actividad actividad = actividadRepository.findById(id)
            .filter(a -> !a.getEliminado())
            .orElseThrow(() -> new NotFoundException("Actividad no encontrada: " + id));
        if (req.titulo() != null) {
            actividad.setTitulo(req.titulo());
        }
        if (req.tipo() != null) {
            actividad.setTipo(req.tipo());
        }
        if (req.nivelEtario() != null) {
            actividad.setNivelEtario(req.nivelEtario());
        }
        if (req.duracionMin() != null) {
            actividad.setDuracionMin(req.duracionMin());
        }
        if (req.objetivo() != null) {
            actividad.setObjetivo(req.objetivo());
        }
        actividadRepository.save(actividad);
        auditService.log(uid, "ACTUALIZAR_ACTIVIDAD", "actividades", id.toString(), ip);
        return ActividadResponse.from(actividad);
    }

    @Transactional
    public void softDelete(UUID id, String uid, String ip) {
        Actividad actividad = actividadRepository.findById(id)
            .filter(a -> !a.getEliminado())
            .orElseThrow(() -> new NotFoundException("Actividad no encontrada: " + id));
        actividad.setEliminado(true);
        actividadRepository.save(actividad);
        auditService.log(uid, "ELIMINAR_ACTIVIDAD", "actividades", id.toString(), ip);
    }
}
