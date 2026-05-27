package cl.utem.ottorobot.repository.jpa;

import cl.utem.ottorobot.model.entity.Kit;
import cl.utem.ottorobot.model.enums.EstadoKit;
import cl.utem.ottorobot.model.enums.NivelEtario;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface KitRepository extends JpaRepository<Kit, UUID> {

    Optional<Kit> findByKitIdAndEliminadoFalse(String kitId);

    List<Kit> findByCurso_IdAndEliminadoFalse(UUID cursoId);

    boolean existsByKitId(String kitId);

    @Query(value = "SELECT k FROM Kit k "
        + "LEFT JOIN FETCH k.curso c LEFT JOIN FETCH c.colegio co LEFT JOIN FETCH c.profesor "
        + "WHERE k.eliminado = false "
        + "AND (:estado IS NULL OR k.estado = :estado) "
        + "AND (:colegioId IS NULL OR co.id = :colegioId) "
        + "AND (:nivelEtario IS NULL OR c.nivelEtario = :nivelEtario)",
        countQuery = "SELECT COUNT(k) FROM Kit k "
        + "LEFT JOIN k.curso c LEFT JOIN c.colegio co "
        + "WHERE k.eliminado = false "
        + "AND (:estado IS NULL OR k.estado = :estado) "
        + "AND (:colegioId IS NULL OR co.id = :colegioId) "
        + "AND (:nivelEtario IS NULL OR c.nivelEtario = :nivelEtario)")
    Page<Kit> findFiltered(
        @Param("estado") EstadoKit estado,
        @Param("colegioId") UUID colegioId,
        @Param("nivelEtario") NivelEtario nivelEtario,
        Pageable pageable);
}
