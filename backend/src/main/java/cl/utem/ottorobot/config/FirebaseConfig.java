package cl.utem.ottorobot.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import jakarta.annotation.PostConstruct;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class FirebaseConfig {

    @Value("${firebase.project-id:}")
    private String projectId;

    @Value("${firebase.credentials-path:}")
    private String credentialsPath;

    @PostConstruct
    public void initialize() {
        if (projectId == null || projectId.isBlank()) {
            return;
        }
        if (!FirebaseApp.getApps().isEmpty()) {
            return;
        }
        try {
            FirebaseOptions.Builder builder = FirebaseOptions.builder().setProjectId(projectId);
            if (credentialsPath != null && !credentialsPath.isBlank()) {
                try (InputStream is = new FileInputStream(credentialsPath)) {
                    builder.setCredentials(GoogleCredentials.fromStream(is));
                }
            } else {
                builder.setCredentials(GoogleCredentials.getApplicationDefault());
            }
            FirebaseApp.initializeApp(builder.build());
        } catch (IOException e) {
            System.err.println("[FirebaseConfig] Firebase no inicializado: " + e.getMessage());
        }
    }
}
