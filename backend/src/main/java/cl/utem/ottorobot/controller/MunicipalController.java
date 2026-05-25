package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.service.MockDataService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/municipal")
public class MunicipalController {
  private final MockDataService service;

  public MunicipalController(MockDataService service) {
    this.service = service;
  }

  @GetMapping("/dashboard")
  public Map<String, Object> dashboard() { return Map.of("data", service.municipalDashboard()); }
}
