package cl.utem.ottorobot.service;

import cl.utem.ottorobot.model.entity.Kit;
import cl.utem.ottorobot.model.enums.EstadoKit;
import cl.utem.ottorobot.repository.jpa.KitRepository;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.CompletableFuture;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CsvImportService {

    private final KitRepository kitRepository;
    private final AuditService auditService;

    public CsvImportService(KitRepository kitRepository, AuditService auditService) {
        this.kitRepository = kitRepository;
        this.auditService = auditService;
    }

    @Async
    @Transactional
    public CompletableFuture<Void> processAsync(byte[] csvBytes, String requesterUid, String ip) {
        String content = new String(csvBytes, StandardCharsets.UTF_8);
        String[] lines = content.split("\\r?\\n");
        int creados = 0;
        int omitidos = 0;
        for (String raw : lines) {
            String line = raw.trim();
            if (line.isBlank() || line.startsWith("#") || line.equalsIgnoreCase("kit_id")) {
                continue;
            }
            if (kitRepository.existsByKitId(line)) {
                omitidos++;
                continue;
            }
            Kit kit = new Kit();
            kit.setKitId(line);
            kit.setEstado(EstadoKit.DISPONIBLE);
            kitRepository.save(kit);
            creados++;
        }
        auditService.log(requesterUid, "IMPORTAR_CSV_KITS", "kits",
            creados + " creados, " + omitidos + " omitidos", ip);
        return CompletableFuture.completedFuture(null);
    }
}
