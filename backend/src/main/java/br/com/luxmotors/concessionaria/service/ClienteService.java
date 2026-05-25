package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.ClienteDtos;
import br.com.luxmotors.concessionaria.model.Cliente;
import br.com.luxmotors.concessionaria.repository.ClienteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ClienteService {
    private final ClienteRepository clienteRepository;

    public Cliente obterOuCriar(ClienteDtos.ClienteRequest request) {
        return clienteRepository.findByTelefone(request.telefone()).orElseGet(() -> {
            Cliente cliente = new Cliente();
            cliente.setNome(request.nome());
            cliente.setTelefone(request.telefone());
            cliente.setEmail(request.email());
            cliente.setCpf(request.cpf());
            return clienteRepository.save(cliente);
        });
    }
}

