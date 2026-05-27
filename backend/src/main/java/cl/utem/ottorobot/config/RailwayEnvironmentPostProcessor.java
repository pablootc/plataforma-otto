package cl.utem.ottorobot.config;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;

/**
 * Maps Railway-injected variables (same style as Node apps: DATABASE_URL, MONGO_URL)
 * to Spring Boot property names when explicit SPRING_* / MONGODB_URI are not set.
 */
public class RailwayEnvironmentPostProcessor implements EnvironmentPostProcessor {

    private static final String SOURCE = "railwayEnv";

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        if (environment.acceptsProfiles(p -> p.test("test"))) {
            return;
        }

        Map<String, Object> mapped = new HashMap<>();

        if (isBlank(environment.getProperty("SPRING_DATASOURCE_URL"))) {
            mapPostgresFromDatabaseUrl(environment.getProperty("DATABASE_URL"), mapped);
        }

        if (isBlank(environment.getProperty("MONGODB_URI"))) {
            String mongo = environment.getProperty("MONGO_URL");
            if (!isBlank(mongo)) {
                mapped.put("MONGODB_URI", mongo.trim());
            }
        }

        if (!mapped.isEmpty()) {
            environment.getPropertySources().addFirst(new MapPropertySource(SOURCE, mapped));
        }
    }

    private static void mapPostgresFromDatabaseUrl(String databaseUrl, Map<String, Object> mapped) {
        if (isBlank(databaseUrl)) {
            return;
        }
        String raw = databaseUrl.trim();
        if (!raw.startsWith("postgresql://") && !raw.startsWith("postgres://")) {
            return;
        }

        try {
            URI uri = URI.create(raw.replace("postgres://", "postgresql://"));
            String userInfo = uri.getUserInfo();
            if (userInfo == null) {
                return;
            }
            String[] parts = userInfo.split(":", 2);
            String user = decode(parts[0]);
            String password = parts.length > 1 ? decode(parts[1]) : "";

            String host = uri.getHost();
            int port = uri.getPort() > 0 ? uri.getPort() : 5432;
            String db = uri.getPath();
            if (db != null && db.startsWith("/")) {
                db = db.substring(1);
            }
            if (isBlank(host) || isBlank(db)) {
                return;
            }

            mapped.put(
                    "SPRING_DATASOURCE_URL",
                    "jdbc:postgresql://" + host + ":" + port + "/" + db);
            mapped.put("SPRING_DATASOURCE_USERNAME", user);
            mapped.put("SPRING_DATASOURCE_PASSWORD", password);
        } catch (IllegalArgumentException ignored) {
            // leave Spring defaults / explicit SPRING_* vars
        }
    }

    private static String decode(String value) {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }

    private static boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}
