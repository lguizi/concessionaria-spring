package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.PropostaDtos;
import br.com.luxmotors.concessionaria.model.Cliente;
import br.com.luxmotors.concessionaria.model.Proposta;
import br.com.luxmotors.concessionaria.repository.PropostaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PropostaService {
    private final PropostaRepository propostaRepository;
    private final VeiculoService veiculoService;
    private final ClienteService clienteService;

    @Transactional
    public PropostaDtos.PropostaResponse criar(PropostaDtos.PropostaRequest request) {
        Cliente cliente = clienteService.obterOuCriar(request.cliente());
        Proposta proposta = new Proposta();
        proposta.setCliente(cliente);
        proposta.setVeiculo(veiculoService.buscarEntidade(request.veiculoId()));
        proposta.setEntrada(request.entrada());
        proposta.setParcelas(request.parcelas());
        proposta.setMensagem(request.mensagem());
        return PropostaDtos.PropostaResponse.from(propostaRepository.save(proposta));
    }

    public List<PropostaDtos.PropostaResponse> listar() {
        return propostaRepository.findAll().stream().map(PropostaDtos.PropostaResponse::from).toList();
    }

    @Transactional
    public PropostaDtos.PropostaResponse atualizarStatus(Long id, PropostaDtos.AtualizarStatusRequest request) {
        Proposta proposta = propostaRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Proposta nao encontrada"));
        proposta.setStatus(request.status());
        return PropostaDtos.PropostaResponse.from(propostaRepository.save(proposta));
    }
}

