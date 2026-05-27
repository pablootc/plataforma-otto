package cl.utem.ottorobot.repository.mongo;

import cl.utem.ottorobot.model.document.ChatbotLog;
import java.time.Instant;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChatbotLogRepository extends MongoRepository<ChatbotLog, String> {

    long countByProfesorUidAndTimestampAfter(String profesorUid, Instant desde);
}
