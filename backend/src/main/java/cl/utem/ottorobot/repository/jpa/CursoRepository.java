package cl.utem.ottorobot.repository.jpa;

import cl.utem.ottorobot.model.entity.Curso;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CursoRepository extends JpaRepository<Curso, UUID> {

    List<Curso> findByColegioId(UUID colegioId);

    List<Curso> findByColegio_NombreIgnoreCase(String nombre);

    List<Curso> findByProfesorId(UUID profesorId);
}
