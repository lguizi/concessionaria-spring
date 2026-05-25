package br.com.luxmotors.concessionaria.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "veiculos")
public class Veiculo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String marca;

    @Column(nullable = false)
    private String modelo;

    @Column(nullable = false)
    private String ano;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoVeiculo tipo = TipoVeiculo.SEDAN;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Cambio cambio = Cambio.AUTOMATICO;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Combustivel combustivel = Combustivel.FLEX;

    private String motor;
    private String cor;
    private String placaFinal;
    private Integer quilometragem = 0;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal valorCompra = BigDecimal.ZERO;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal valorVenda = BigDecimal.ZERO;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal valorFipe = BigDecimal.ZERO;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal custosExtras = BigDecimal.ZERO;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusVeiculo status = StatusVeiculo.DISPONIVEL;

    @Column(length = 1200)
    private String opcionais;

    @Column(length = 1600)
    private String descricao;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "veiculo_imagens", joinColumns = @JoinColumn(name = "veiculo_id"))
    @Column(name = "url", length = 900)
    private List<String> imagens = new ArrayList<>();

    @Column(nullable = false)
    private LocalDateTime criadoEm = LocalDateTime.now();

    public BigDecimal custoTotal() {
        return valorCompra.add(custosExtras);
    }

    public BigDecimal lucroProjetado() {
        return valorVenda.subtract(custoTotal());
    }
}
