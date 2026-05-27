package cl.utem.ottorobot.model.document;

import java.time.Instant;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "chatbot_logs")
public class ChatbotLog {

    @Id
    private String id;

    @Indexed
    private String profesorUid;

    private String prompt;
    private String respuesta;
    private Instant timestamp = Instant.now();
    private boolean exitoso = true;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getProfesorUid() { return profesorUid; }
    public void setProfesorUid(String profesorUid) { this.profesorUid = profesorUid; }

    public String getPrompt() { return prompt; }
    public void setPrompt(String prompt) { this.prompt = prompt; }

    public String getRespuesta() { return respuesta; }
    public void setRespuesta(String respuesta) { this.respuesta = respuesta; }

    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }

    public boolean isExitoso() { return exitoso; }
    public void setExitoso(boolean exitoso) { this.exitoso = exitoso; }
}
