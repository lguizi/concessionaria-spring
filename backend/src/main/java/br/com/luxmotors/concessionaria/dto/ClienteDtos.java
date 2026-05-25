package br.com.luxmotors.concessionaria.dto;

import br.com.luxmotors.concessionaria.model.Cliente;
import jakarta.validation.constraints.NotBlank;

public class ClienteDtos {
    public record ClienteRequest(
            @NotBlank String nome,
            @NotBlank String telefone,
            String email,
            String cpf
    ) {}

    public record ClienteResponse(Long id, String nome, String telefone, String email, String cpf) {
        public static ClienteResponse from(Cliente c) {
            return new ClienteResponse(c.getId(), c.getNome(), c.getTelefone(), c.getEmail(), c.getCpf());
        }
    }
}

