package cl.utem.ottorobot.repository.jpa;

import cl.utem.ottorobot.model.entity.Actividad;
import cl.utem.ottorobot.model.enums.NivelEtario;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ActividadRepository extends JpaRepository<Actividad, UUID> {

    List<Actividad> findByNivelEtarioAndEliminadoFalse(NivelEtario nivelEtario);

    List<Actividad> findByEliminadoFalse(Sort sort);

    Page<Actividad> findByNivelEtarioAndEliminadoFalse(NivelEtario nivelEtario, Pageable pageable);

    Page<Actividad> findByEliminadoFalse(Pageable pageable);
}
