package cl.utem.ottorobot.model.document;

import java.time.Instant;
import java.util.Map;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.CompoundIndexes;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "telemetria_eventos")
@CompoundIndexes({
    @CompoundIndex(name = "idx_kit_timestamp", def = "{'kitId': 1, 'timestamp': -1}"),
    @CompoundIndex(name = "idx_colegio_timestamp", def = "{'colegioId': 1, 'timestamp': -1}")
})
public class TelemetriaEvento {

    @Id
    private String id;

    private String tipo;
    private String kitId;
    private String colegioId;
    private Instant timestamp = Instant.now();
    private Map<String, Object> metadata;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }

    public String getKitId() { return kitId; }
    public void setKitId(String kitId) { this.kitId = kitId; }

    public String getColegioId() { return colegioId; }
    public void setColegioId(String colegioId) { this.colegioId = colegioId; }

    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }

    public Map<String, Object> getMetadata() { return metadata; }
    public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
}
