package br.com.luxmotors.concessionaria.dto;

import br.com.luxmotors.concessionaria.model.FormaPagamento;
import br.com.luxmotors.concessionaria.model.StatusVenda;
import br.com.luxmotors.concessionaria.model.Venda;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class VendaDtos {
    public record VendaRequest(
            @NotNull Long veiculoId,
            @Valid @NotNull ClienteDtos.ClienteRequest cliente,
            @NotNull @DecimalMin("0.0") BigDecimal valorFinal,
            @NotNull FormaPagamento formaPagamento
    ) {}

    public record VendaResponse(
            Long id,
            Long veiculoId,
            String veiculo,
            ClienteDtos.ClienteResponse cliente,
            BigDecimal valorFinal,
            BigDecimal lucroReal,
            FormaPagamento formaPagamento,
            StatusVenda status,
            String vendedor,
            String aprovadoPor,
            LocalDateTime aprovadoEm,
            LocalDateTime vendidoEm
    ) {
        public static VendaResponse from(Venda venda) {
            return new VendaResponse(
                    venda.getId(),
                    venda.getVeiculo().getId(),
                    venda.getVeiculo().getMarca() + " " + venda.getVeiculo().getModelo(),
                    ClienteDtos.ClienteResponse.from(venda.getCliente()),
                    venda.getValorFinal(),
                    venda.getLucroReal(),
                    venda.getFormaPagamento(),
                    venda.getStatus(),
                    venda.getVendedor() == null ? null : venda.getVendedor().getNome(),
                    venda.getAprovadoPor() == null ? null : venda.getAprovadoPor().getNome(),
                    venda.getAprovadoEm(),
                    venda.getVendidoEm()
            );
        }
    }
}
