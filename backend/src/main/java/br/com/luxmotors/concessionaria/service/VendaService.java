package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.VendaDtos;
import br.com.luxmotors.concessionaria.model.*;
import br.com.luxmotors.concessionaria.repository.VendaRepository;
import br.com.luxmotors.concessionaria.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class VendaService {
    private final VendaRepository vendaRepository;
    private final VeiculoService veiculoService;
    private final VeiculoRepository veiculoRepository;
    private final ClienteService clienteService;
    private final UsuarioLogadoService usuarioLogadoService;

    public List<VendaDtos.VendaResponse> listar() {
        Usuario usuario = usuarioLogadoService.get();
        List<Venda> vendas = usuario.getRole() == Role.ADMIN
                ? vendaRepository.findAll()
                : vendaRepository.findByVendedorIdOrderByVendidoEmDesc(usuario.getId());
        return vendas.stream().map(VendaDtos.VendaResponse::from).toList();
    }

    public List<VendaDtos.VendaResponse> listarPendentes() {
        return vendaRepository.findByStatusOrderByVendidoEmDesc(StatusVenda.PENDENTE_APROVACAO).stream()
                .map(VendaDtos.VendaResponse::from)
                .toList();
    }

    @Transactional
    public VendaDtos.VendaResponse vender(VendaDtos.VendaRequest request) {
        Usuario usuario = usuarioLogadoService.get();
        Veiculo veiculo = veiculoService.buscarEntidade(request.veiculoId());
        if (veiculo.getStatus() == StatusVeiculo.VENDIDO) {
            throw new IllegalStateException("Veiculo ja vendido");
        }
        if (vendaRepository.existsByVeiculoIdAndStatusIn(veiculo.getId(), List.of(StatusVenda.PENDENTE_APROVACAO, StatusVenda.APROVADA))) {
            throw new IllegalStateException("Veiculo ja possui venda registrada ou pendente");
        }

        Cliente cliente = clienteService.obterOuCriar(request.cliente());
        Venda venda = new Venda();
        venda.setVeiculo(veiculo);
        venda.setCliente(cliente);
        venda.setValorFinal(request.valorFinal());
        venda.setFormaPagamento(request.formaPagamento());
        venda.setLucroReal(request.valorFinal().subtract(veiculo.custoTotal()));
        venda.setVendedor(usuario);

        if (usuario.getRole() == Role.ADMIN) {
            venda.setStatus(StatusVenda.APROVADA);
            venda.setAprovadoPor(usuario);
            venda.setAprovadoEm(LocalDateTime.now());
            veiculo.setStatus(StatusVeiculo.VENDIDO);
        } else {
            venda.setStatus(StatusVenda.PENDENTE_APROVACAO);
            veiculo.setStatus(StatusVeiculo.RESERVADO);
        }
        veiculoRepository.save(veiculo);
        return VendaDtos.VendaResponse.from(vendaRepository.save(venda));
    }

    @Transactional
    public VendaDtos.VendaResponse aprovar(Long id) {
        Usuario admin = usuarioLogadoService.get();
        if (admin.getRole() != Role.ADMIN) {
            throw new IllegalStateException("Apenas administradores podem aprovar vendas");
        }

        Venda venda = buscarVenda(id);
        if (venda.getStatus() != StatusVenda.PENDENTE_APROVACAO) {
            throw new IllegalStateException("Venda nao esta pendente");
        }

        venda.setStatus(StatusVenda.APROVADA);
        venda.setAprovadoPor(admin);
        venda.setAprovadoEm(LocalDateTime.now());
        venda.getVeiculo().setStatus(StatusVeiculo.VENDIDO);
        veiculoRepository.save(venda.getVeiculo());
        return VendaDtos.VendaResponse.from(vendaRepository.save(venda));
    }

    @Transactional
    public VendaDtos.VendaResponse reprovar(Long id) {
        Usuario admin = usuarioLogadoService.get();
        if (admin.getRole() != Role.ADMIN) {
            throw new IllegalStateException("Apenas administradores podem reprovar vendas");
        }

        Venda venda = buscarVenda(id);
        if (venda.getStatus() != StatusVenda.PENDENTE_APROVACAO) {
            throw new IllegalStateException("Venda nao esta pendente");
        }

        venda.setStatus(StatusVenda.REPROVADA);
        venda.setAprovadoPor(admin);
        venda.setAprovadoEm(LocalDateTime.now());
        venda.getVeiculo().setStatus(StatusVeiculo.DISPONIVEL);
        veiculoRepository.save(venda.getVeiculo());
        return VendaDtos.VendaResponse.from(vendaRepository.save(venda));
    }

    private Venda buscarVenda(Long id) {
        return vendaRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Venda nao encontrada"));
    }
}
