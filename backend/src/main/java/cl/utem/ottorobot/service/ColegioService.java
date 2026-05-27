package cl.utem.ottorobot.service;

import cl.utem.ottorobot.dto.ColegioResponse;
import cl.utem.ottorobot.dto.CreateColegioRequest;
import cl.utem.ottorobot.dto.CreateCursoRequest;
import cl.utem.ottorobot.dto.CursoResponse;
import cl.utem.ottorobot.exception.NotFoundException;
import cl.utem.ottorobot.model.entity.Colegio;
import cl.utem.ottorobot.model.entity.Curso;
import cl.utem.ottorobot.model.entity.Usuario;
import cl.utem.ottorobot.repository.jpa.ColegioRepository;
import cl.utem.ottorobot.repository.jpa.CursoRepository;
import cl.utem.ottorobot.repository.jpa.UsuarioRepository;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ColegioService {

    private final ColegioRepository colegioRepository;
    private final CursoRepository cursoRepository;
    private final UsuarioRepository usuarioRepository;
    private final AuditService auditService;

    public ColegioService(ColegioRepository colegioRepository, CursoRepository cursoRepository,
            UsuarioRepository usuarioRepository, AuditService auditService) {
        this.colegioRepository = colegioRepository;
        this.cursoRepository = cursoRepository;
        this.usuarioRepository = usuarioRepository;
        this.auditService = auditService;
    }

    @Transactional(readOnly = true)
    public List<ColegioResponse> listAll() {
        return colegioRepository.findAll().stream().map(ColegioResponse::from).toList();
    }

    @Transactional
    public ColegioResponse create(CreateColegioRequest req, String uid, String ip) {
        Colegio colegio = new Colegio();
        colegio.setNombre(req.nombre());
        colegio.setComuna(req.comuna() != null ? req.comuna() : "Renca");
        colegioRepository.save(colegio);
        auditService.log(uid, "CREAR_COLEGIO", "colegios", colegio.getId().toString(), ip);
        return ColegioResponse.from(colegio);
    }

    @Transactional(readOnly = true)
    public List<CursoResponse> listCursos(UUID colegioId) {
        if (!colegioRepository.existsById(colegioId)) {
            throw new NotFoundException("Colegio no encontrado: " + colegioId);
        }
        return cursoRepository.findByColegioId(colegioId).stream()
            .map(CursoResponse::from).toList();
    }

    @Transactional
    public CursoResponse createCurso(CreateCursoRequest req, String uid, String ip) {
        Colegio colegio = colegioRepository.findById(req.colegioId())
            .orElseThrow(() -> new NotFoundException("Colegio no encontrado: " + req.colegioId()));
        Curso curso = new Curso();
        curso.setNombre(req.nombre());
        curso.setNivelEtario(req.nivelEtario());
        curso.setColegio(colegio);
        if (req.profesorId() != null) {
            Usuario profesor = usuarioRepository.findById(req.profesorId())
                .orElseThrow(() -> new NotFoundException("Profesor no encontrado: " + req.profesorId()));
            curso.setProfesor(profesor);
        }
        cursoRepository.save(curso);
        auditService.log(uid, "CREAR_CURSO", "cursos", curso.getId().toString(), ip);
        return CursoResponse.from(curso);
    }
}
