package br.com.luxmotors.concessionaria.dto;

import br.com.luxmotors.concessionaria.model.Proposta;
import br.com.luxmotors.concessionaria.model.StatusProposta;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PropostaDtos {
    public record PropostaRequest(
            @NotNull Long veiculoId,
            @Valid @NotNull ClienteDtos.ClienteRequest cliente,
            BigDecimal entrada,
            Integer parcelas,
            String mensagem
    ) {}

    public record AtualizarStatusRequest(@NotNull StatusProposta status) {}

    public record PropostaResponse(
            Long id,
            Long veiculoId,
            String veiculo,
            ClienteDtos.ClienteResponse cliente,
            BigDecimal entrada,
            Integer parcelas,
            String mensagem,
            StatusProposta status,
            LocalDateTime criadoEm
    ) {
        public static PropostaResponse from(Proposta proposta) {
            return new PropostaResponse(
                    proposta.getId(),
                    proposta.getVeiculo().getId(),
                    proposta.getVeiculo().getMarca() + " " + proposta.getVeiculo().getModelo(),
                    ClienteDtos.ClienteResponse.from(proposta.getCliente()),
                    proposta.getEntrada(),
                    proposta.getParcelas(),
                    proposta.getMensagem(),
                    proposta.getStatus(),
                    proposta.getCriadoEm()
            );
        }
    }
}

