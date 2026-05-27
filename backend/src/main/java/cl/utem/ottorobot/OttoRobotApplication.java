package cl.utem.ottorobot;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class OttoRobotApplication {
  public static void main(String[] args) {
    SpringApplication.run(OttoRobotApplication.class, args);
  }
}
