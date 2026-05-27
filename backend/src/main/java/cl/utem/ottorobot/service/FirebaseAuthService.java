package cl.utem.ottorobot.service;

import com.google.firebase.FirebaseApp;
import com.google.firebase.auth.ActionCodeSettings;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class FirebaseAuthService {

    public Optional<FirebaseToken> verifyIdToken(String idToken) {
        if (FirebaseApp.getApps().isEmpty()) {
            return Optional.empty();
        }
        try {
            return Optional.of(FirebaseAuth.getInstance().verifyIdToken(idToken));
        } catch (FirebaseAuthException e) {
            return Optional.empty();
        }
    }

    public boolean isConfigured() {
        return !FirebaseApp.getApps().isEmpty();
    }

    public Optional<String> generateSignInLink(String email, String continueUrl) {
        if (FirebaseApp.getApps().isEmpty()) {
            return Optional.empty();
        }
        try {
            ActionCodeSettings settings = ActionCodeSettings.builder()
                .setUrl(continueUrl)
                .setHandleCodeInApp(true)
                .build();
            return Optional.of(FirebaseAuth.getInstance().generateSignInWithEmailLink(email, settings));
        } catch (FirebaseAuthException e) {
            return Optional.empty();
        }
    }
}
