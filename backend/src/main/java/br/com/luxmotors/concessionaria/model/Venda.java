package br.com.luxmotors.concessionaria.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "vendas")
public class Venda {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Veiculo veiculo;

    @ManyToOne(optional = false, cascade = CascadeType.PERSIST)
    private Cliente cliente;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal valorFinal;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal lucroReal;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private FormaPagamento formaPagamento;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusVenda status = StatusVenda.PENDENTE_APROVACAO;

    @ManyToOne
    private Usuario vendedor;

    @ManyToOne
    private Usuario aprovadoPor;

    private LocalDateTime aprovadoEm;

    @Column(nullable = false)
    private LocalDateTime vendidoEm = LocalDateTime.now();
}
