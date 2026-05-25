package br.com.luxmotors.concessionaria.dto;

import br.com.luxmotors.concessionaria.model.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class VeiculoDtos {
    public record DespesaRequest(
            @NotBlank String tipo,
            @NotBlank String descricao,
            @NotNull @DecimalMin("0.0") BigDecimal valor
    ) {}

    public record DespesaResponse(
            Long id,
            String tipo,
            String descricao,
            BigDecimal valor,
            LocalDate data
    ) {}

    public record VeiculoRequest(
            @NotBlank String marca,
            @NotBlank String modelo,
            @NotBlank String ano,
            @NotNull TipoVeiculo tipo,
            @NotNull Cambio cambio,
            @NotNull Combustivel combustivel,
            String motor,
            String cor,
            String placaFinal,
            @Min(0) Integer quilometragem,
            @NotNull @DecimalMin("0.0") BigDecimal valorCompra,
            @NotNull @DecimalMin("0.0") BigDecimal valorVenda,
            @NotNull @DecimalMin("0.0") BigDecimal valorFipe,
            @NotNull @DecimalMin("0.0") BigDecimal custosExtras,
            @NotNull StatusVeiculo status,
            String opcionais,
            String descricao,
            List<String> imagens,
            List<DespesaRequest> despesas
    ) {}

    public record VeiculoResponse(
            Long id,
            String marca,
            String modelo,
            String ano,
            TipoVeiculo tipo,
            Cambio cambio,
            Combustivel combustivel,
            String motor,
            String cor,
            String placaFinal,
            Integer quilometragem,
            BigDecimal valorCompra,
            BigDecimal valorVenda,
            BigDecimal valorFipe,
            BigDecimal custosExtras,
            BigDecimal custoTotal,
            BigDecimal lucroProjetado,
            StatusVeiculo status,
            String opcionais,
            String descricao,
            List<String> imagens,
            List<DespesaResponse> despesas
    ) {
        public static VeiculoResponse from(Veiculo v, List<DespesaResponse> despesas) {
            return new VeiculoResponse(
                    v.getId(),
                    v.getMarca(),
                    v.getModelo(),
                    v.getAno(),
                    v.getTipo(),
                    v.getCambio(),
                    v.getCombustivel(),
                    v.getMotor(),
                    v.getCor(),
                    v.getPlacaFinal(),
                    v.getQuilometragem(),
                    v.getValorCompra(),
                    v.getValorVenda(),
                    v.getValorFipe(),
                    v.getCustosExtras(),
                    v.custoTotal(),
                    v.lucroProjetado(),
                    v.getStatus(),
                    v.getOpcionais(),
                    v.getDescricao(),
                    v.getImagens(),
                    despesas
            );
        }
    }
}
