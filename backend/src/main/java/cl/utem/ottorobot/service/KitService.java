package cl.utem.ottorobot.service;

import cl.utem.ottorobot.dto.BatchResult;
import cl.utem.ottorobot.dto.CreateKitBatchRequest;
import cl.utem.ottorobot.dto.CreateKitRequest;
import cl.utem.ottorobot.dto.KitFrontendView;
import cl.utem.ottorobot.dto.KitListPayload;
import cl.utem.ottorobot.dto.KitResponse;
import cl.utem.ottorobot.dto.UpdateKitRequest;
import cl.utem.ottorobot.exception.NotFoundException;
import cl.utem.ottorobot.model.entity.Colegio;
import cl.utem.ottorobot.model.entity.Curso;
import cl.utem.ottorobot.model.entity.Kit;
import cl.utem.ottorobot.model.enums.EstadoKit;
import cl.utem.ottorobot.model.enums.NivelEtario;
import cl.utem.ottorobot.repository.jpa.ColegioRepository;
import cl.utem.ottorobot.repository.jpa.CursoRepository;
import cl.utem.ottorobot.repository.jpa.KitRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class KitService {

    private final KitRepository kitRepository;
    private final CursoRepository cursoRepository;
    private final ColegioRepository colegioRepository;

    public KitService(KitRepository kitRepository, CursoRepository cursoRepository,
            ColegioRepository colegioRepository) {
        this.kitRepository = kitRepository;
        this.cursoRepository = cursoRepository;
        this.colegioRepository = colegioRepository;
    }

    @Transactional(readOnly = true)
    public KitListPayload listForAdmin(String estado, UUID colegioId, String nivelEtario) {
        EstadoKit estadoEnum = parseEstado(estado);
        NivelEtario nivelEnum = parseNivel(nivelEtario);
        PageRequest pageable = PageRequest.of(0, 500, Sort.by("creadoEn").descending());
        List<Kit> kits = kitRepository.findFiltered(estadoEnum, colegioId, nivelEnum, pageable).getContent();
        List<KitFrontendView> views = kits.stream().map(KitFrontendView::from).toList();
        long activo = views.stream().filter(k -> "Activo".equals(k.status())).count();
        long bodega = views.stream().filter(k -> "En Bodega".equals(k.status())).count();
        long mant = views.stream().filter(k -> "Mantenimiento".equals(k.status())).count();
        return new KitListPayload(views, Map.of(
            "total", (long) views.size(),
            "activo", activo,
            "bodega", bodega,
            "mant", mant));
    }

    @Transactional
    public KitFrontendView create(CreateKitRequest req, String uid, String ip) {
        Curso curso = resolveCurso(req.school(), req.teacher());
        Kit kit = new Kit();
        kit.setKitId(generateUniqueKitId("RC"));
        kit.setEstado(KitFrontendView.fromFrontendStatus(req.status()));
        kit.setCurso(curso);
        kitRepository.save(kit);
        return KitFrontendView.from(kit);
    }

    @Transactional
    public BatchResult generateBatch(CreateKitBatchRequest req, String uid, String ip) {
        Curso curso = req.cursoId() != null
            ? cursoRepository.findById(req.cursoId())
                .orElseThrow(() -> new NotFoundException("Curso no encontrado: " + req.cursoId()))
            : null;
        List<String> kitIds = new ArrayList<>();
        for (int i = 0; i < req.cantidad(); i++) {
            String kitId = generateUniqueKitId(req.prefix());
            Kit kit = new Kit();
            kit.setKitId(kitId);
            kit.setEstado(EstadoKit.DISPONIBLE);
            kit.setCurso(curso);
            kitRepository.save(kit);
            kitIds.add(kitId);
        }
        return new BatchResult(kitIds.size(), 0, kitIds);
    }

    @Transactional
    public KitFrontendView updateByKitId(String kitId, UpdateKitRequest req, String uid, String ip) {
        Kit kit = kitRepository.findByKitIdAndEliminadoFalse(kitId)
            .orElseThrow(() -> new NotFoundException("Kit no encontrado: " + kitId));
        if (req.estado() != null) {
            kit.setEstado(req.estado());
        }
        if (req.cursoId() != null) {
            Curso curso = cursoRepository.findById(req.cursoId())
                .orElseThrow(() -> new NotFoundException("Curso no encontrado: " + req.cursoId()));
            kit.setCurso(curso);
        }
        kitRepository.save(kit);
        return KitFrontendView.from(kit);
    }

    @Transactional
    public KitFrontendView updateByKitIdFromFrontend(String kitId, CreateKitRequest req, String uid, String ip) {
        Kit kit = kitRepository.findByKitIdAndEliminadoFalse(kitId)
            .orElseThrow(() -> new NotFoundException("Kit no encontrado: " + kitId));
        kit.setEstado(KitFrontendView.fromFrontendStatus(req.status()));
        kit.setCurso(resolveCurso(req.school(), req.teacher()));
        kitRepository.save(kit);
        return KitFrontendView.from(kit);
    }

    @Transactional
    public void softDeleteByKitId(String kitId, String uid, String ip) {
        Kit kit = kitRepository.findByKitIdAndEliminadoFalse(kitId)
            .orElseThrow(() -> new NotFoundException("Kit no encontrado: " + kitId));
        kit.setEliminado(true);
        kit.setEstado(EstadoKit.INACTIVO);
        kitRepository.save(kit);
    }

    private Curso resolveCurso(String school, String teacher) {
        if (school == null || school.isBlank()) {
            return null;
        }
        Colegio colegio = colegioRepository.findByNombreIgnoreCase(school.trim())
            .orElseGet(() -> {
                Colegio nuevo = new Colegio();
                nuevo.setNombre(school.trim());
                nuevo.setComuna("Renca");
                return colegioRepository.save(nuevo);
            });
        List<Curso> cursos = cursoRepository.findByColegioId(colegio.getId());
        if (!cursos.isEmpty()) {
            return cursos.get(0);
        }
        Curso curso = new Curso();
        curso.setNombre(teacher != null && !teacher.isBlank() ? teacher.trim() : "Curso general");
        curso.setNivelEtario(NivelEtario.BASICA_MEDIA);
        curso.setColegio(colegio);
        return cursoRepository.save(curso);
    }

    private EstadoKit parseEstado(String estado) {
        if (estado == null || estado.isBlank()) {
            return null;
        }
        return KitFrontendView.fromFrontendStatus(estado);
    }

    private NivelEtario parseNivel(String nivelEtario) {
        if (nivelEtario == null || nivelEtario.isBlank()) {
            return null;
        }
        String normalized = nivelEtario.trim().toUpperCase().replace('-', '_');
        return NivelEtario.valueOf(normalized);
    }

    private String generateUniqueKitId(String prefix) {
        String candidate;
        int attempts = 0;
        do {
            int num = 1000 + ThreadLocalRandom.current().nextInt(9000);
            candidate = prefix + "-" + num;
            attempts++;
            if (attempts > 100) {
                candidate = prefix + "-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
            }
        } while (kitRepository.existsByKitId(candidate));
        return candidate;
    }
}
