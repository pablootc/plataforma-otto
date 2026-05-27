package cl.utem.ottorobot.repository.jpa;

import cl.utem.ottorobot.model.entity.Auditoria;
import java.time.OffsetDateTime;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface AuditoriaRepository extends JpaRepository<Auditoria, UUID> {

    @Query("SELECT a FROM Auditoria a WHERE "
        + "(:desde IS NULL OR a.timestamp >= :desde) "
        + "AND (:hasta IS NULL OR a.timestamp <= :hasta) "
        + "AND (:usuarioUid IS NULL OR a.usuarioUid = :usuarioUid) "
        + "AND (:accion IS NULL OR a.accion = :accion) "
        + "ORDER BY a.timestamp DESC")
    Page<Auditoria> findFiltered(
        @Param("desde") OffsetDateTime desde,
        @Param("hasta") OffsetDateTime hasta,
        @Param("usuarioUid") String usuarioUid,
        @Param("accion") String accion,
        Pageable pageable);
}
