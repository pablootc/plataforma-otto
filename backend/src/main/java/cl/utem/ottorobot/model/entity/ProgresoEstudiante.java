package cl.utem.ottorobot.model.entity;

import cl.utem.ottorobot.model.enums.EstadoProgreso;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(
    name = "progreso_estudiante",
    uniqueConstraints = @UniqueConstraint(columnNames = {"kit_id", "actividad_id"})
)
public class ProgresoEstudiante {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "kit_id", nullable = false)
    private Kit kit;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "actividad_id", nullable = false)
    private Actividad actividad;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private EstadoProgreso estado = EstadoProgreso.PENDIENTE;

    @Column(nullable = false)
    private Integer puntaje = 0;

    @Column(nullable = false)
    private OffsetDateTime timestamp = OffsetDateTime.now();

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Kit getKit() { return kit; }
    public void setKit(Kit kit) { this.kit = kit; }

    public Actividad getActividad() { return actividad; }
    public void setActividad(Actividad actividad) { this.actividad = actividad; }

    public EstadoProgreso getEstado() { return estado; }
    public void setEstado(EstadoProgreso estado) { this.estado = estado; }

    public Integer getPuntaje() { return puntaje; }
    public void setPuntaje(Integer puntaje) { this.puntaje = puntaje; }

    public OffsetDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(OffsetDateTime timestamp) { this.timestamp = timestamp; }
}
