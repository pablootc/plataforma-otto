package cl.utem.ottorobot.dto;

import java.util.List;

public record BatchResult(int generados, int fallidos, List<String> kitIds) {
}
