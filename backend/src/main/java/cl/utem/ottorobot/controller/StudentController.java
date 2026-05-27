package cl.utem.ottorobot.controller;

import cl.utem.ottorobot.dto.StudentDashboardResponse;
import cl.utem.ottorobot.service.StudentService;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/estudiante")
@Validated
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<StudentDashboardResponse> dashboard(
            @RequestParam @NotBlank(message = "kitId es obligatorio") String kitId) {
        return ResponseEntity.ok(studentService.getDashboard(kitId));
    }
}
