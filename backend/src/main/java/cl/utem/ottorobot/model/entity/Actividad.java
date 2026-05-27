package cl.utem.ottorobot.model.entity;

import cl.utem.ottorobot.model.enums.NivelEtario;
import cl.utem.ottorobot.model.enums.TipoActividad;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.UUID;

@Entity
@Table(name = "actividades")
public class Actividad {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 255)
    private String titulo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private TipoActividad tipo;

    @Enumerated(EnumType.STRING)
    @Column(name = "nivel_etario", nullable = false, length = 30)
    private NivelEtario nivelEtario;

    @Column(name = "duracion_min")
    private Integer duracionMin;

    @Column(columnDefinition = "TEXT")
    private String objetivo;

    @Column(nullable = false)
    private Boolean eliminado = false;

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }

    public TipoActividad getTipo() { return tipo; }
    public void setTipo(TipoActividad tipo) { this.tipo = tipo; }

    public NivelEtario getNivelEtario() { return nivelEtario; }
    public void setNivelEtario(NivelEtario nivelEtario) { this.nivelEtario = nivelEtario; }

    public Integer getDuracionMin() { return duracionMin; }
    public void setDuracionMin(Integer duracionMin) { this.duracionMin = duracionMin; }

    public String getObjetivo() { return objetivo; }
    public void setObjetivo(String objetivo) { this.objetivo = objetivo; }

    public Boolean getEliminado() { return eliminado; }
    public void setEliminado(Boolean eliminado) { this.eliminado = eliminado; }
}
