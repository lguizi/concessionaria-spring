package br.com.luxmotors.concessionaria.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "propostas")
public class Proposta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, cascade = CascadeType.PERSIST)
    private Cliente cliente;

    @ManyToOne(optional = false)
    private Veiculo veiculo;

    @Column(precision = 14, scale = 2)
    private BigDecimal entrada;

    private Integer parcelas;

    @Column(length = 1000)
    private String mensagem;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusProposta status = StatusProposta.NOVO;

    @Column(nullable = false)
    private LocalDateTime criadoEm = LocalDateTime.now();
}

