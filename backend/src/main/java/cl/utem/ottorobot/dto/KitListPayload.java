package cl.utem.ottorobot.dto;

import java.util.List;
import java.util.Map;

public record KitListPayload(List<KitFrontendView> kits, Map<String, Long> stats) {
}
