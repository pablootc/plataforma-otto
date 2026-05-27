package cl.utem.ottorobot.repository.jpa;

import cl.utem.ottorobot.model.entity.Colegio;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ColegioRepository extends JpaRepository<Colegio, UUID> {

    List<Colegio> findByActivoTrue();

    Optional<Colegio> findByNombreIgnoreCase(String nombre);
}
