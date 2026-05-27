package cl.utem.ottorobot.repository.jpa;

import cl.utem.ottorobot.model.entity.ProgresoEstudiante;
import cl.utem.ottorobot.model.enums.EstadoProgreso;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ProgresoEstudianteRepository extends JpaRepository<ProgresoEstudiante, UUID> {

    List<ProgresoEstudiante> findByKit_Id(UUID kitId);

    long countByKit_Id(UUID kitId);

    long countByKit_IdAndEstado(UUID kitId, EstadoProgreso estado);

    @Query("SELECT COALESCE(SUM(p.puntaje), 0) FROM ProgresoEstudiante p WHERE p.kit.id = :kitId")
    Long sumPuntajeByKit_Id(@Param("kitId") UUID kitId);

    List<ProgresoEstudiante> findByKit_Curso_Id(UUID cursoId);
}
