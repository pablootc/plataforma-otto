package cl.utem.ottorobot.repository.mongo;

import cl.utem.ottorobot.model.document.TelemetriaEvento;
import java.time.Instant;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TelemetriaEventoRepository extends MongoRepository<TelemetriaEvento, String> {

    List<TelemetriaEvento> findByKitIdAndTimestampBetween(String kitId, Instant desde, Instant hasta);

    List<TelemetriaEvento> findByColegioIdAndTimestampBetween(String colegioId, Instant desde, Instant hasta);
}
