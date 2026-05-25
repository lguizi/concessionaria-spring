package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.VeiculoDtos;
import br.com.luxmotors.concessionaria.model.DespesaVeiculo;
import br.com.luxmotors.concessionaria.model.StatusVeiculo;
import br.com.luxmotors.concessionaria.model.Veiculo;
import br.com.luxmotors.concessionaria.repository.DespesaVeiculoRepository;
import br.com.luxmotors.concessionaria.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class VeiculoService {
    private final VeiculoRepository veiculoRepository;
    private final DespesaVeiculoRepository despesaVeiculoRepository;

    @Transactional(readOnly = true)
    public List<VeiculoDtos.VeiculoResponse> listarPublico() {
        return veiculoRepository.findByStatus(StatusVeiculo.DISPONIVEL).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<VeiculoDtos.VeiculoResponse> listarAdmin() {
        return veiculoRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public VeiculoDtos.VeiculoResponse buscar(Long id) {
        return toResponse(buscarEntidade(id));
    }

    public Veiculo buscarEntidade(Long id) {
        return veiculoRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Veiculo nao encontrado"));
    }

    @Transactional
    public VeiculoDtos.VeiculoResponse criar(VeiculoDtos.VeiculoRequest request) {
        Veiculo veiculo = veiculoRepository.save(preencherCadastro(new Veiculo(), request));
        salvarDespesas(veiculo, request.despesas());
        atualizarCustosExtras(veiculo);
        return toResponse(veiculoRepository.save(veiculo));
    }

    @Transactional
    public VeiculoDtos.VeiculoResponse atualizar(Long id, VeiculoDtos.VeiculoRequest request) {
        Veiculo veiculo = buscarEntidade(id);
        preencherEdicaoPermitida(veiculo, request);
        salvarDespesas(veiculo, request.despesas());
        atualizarCustosExtras(veiculo);
        return toResponse(veiculoRepository.save(veiculo));
    }

    @Transactional
    public void remover(Long id) {
        despesaVeiculoRepository.deleteByVeiculoId(id);
        veiculoRepository.delete(buscarEntidade(id));
    }

    @Transactional
    public VeiculoDtos.VeiculoResponse reservar(Long id) {
        Veiculo veiculo = buscarEntidade(id);
        if (veiculo.getStatus() != StatusVeiculo.DISPONIVEL) {
            throw new IllegalStateException("Apenas veiculos disponiveis podem ser reservados");
        }
        veiculo.setStatus(StatusVeiculo.RESERVADO);
        return toResponse(veiculoRepository.save(veiculo));
    }

    private Veiculo preencherCadastro(Veiculo v, VeiculoDtos.VeiculoRequest r) {
        v.setMarca(r.marca());
        v.setModelo(r.modelo());
        v.setAno(r.ano());
        v.setTipo(r.tipo());
        v.setCambio(r.cambio());
        v.setCombustivel(r.combustivel());
        v.setMotor(r.motor());
        v.setCor(r.cor());
        preencherEdicaoPermitida(v, r);
        return v;
    }

    private void preencherEdicaoPermitida(Veiculo v, VeiculoDtos.VeiculoRequest r) {
        v.setPlacaFinal(r.placaFinal());
        v.setQuilometragem(r.quilometragem());
        v.setValorCompra(r.valorCompra());
        v.setValorVenda(r.valorVenda());
        v.setValorFipe(r.valorFipe());
        v.setStatus(r.status());
        v.setOpcionais(r.opcionais());
        v.setDescricao(r.descricao());
        v.getImagens().clear();
        if (r.imagens() != null) {
            v.getImagens().addAll(r.imagens().stream().filter(s -> s != null && !s.isBlank()).toList());
        }
    }

    private void salvarDespesas(Veiculo veiculo, List<VeiculoDtos.DespesaRequest> despesas) {
        despesaVeiculoRepository.deleteByVeiculoId(veiculo.getId());
        if (despesas == null) {
            return;
        }
        despesas.stream()
                .filter(d -> d.valor() != null && d.valor().compareTo(BigDecimal.ZERO) > 0)
                .forEach(d -> {
                    DespesaVeiculo despesa = new DespesaVeiculo();
                    despesa.setVeiculo(veiculo);
                    despesa.setTipo(d.tipo());
                    despesa.setDescricao(d.descricao());
                    despesa.setValor(d.valor());
                    despesaVeiculoRepository.save(despesa);
                });
    }

    private void atualizarCustosExtras(Veiculo veiculo) {
        BigDecimal total = despesaVeiculoRepository.findByVeiculoId(veiculo.getId()).stream()
                .map(DespesaVeiculo::getValor)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        veiculo.setCustosExtras(total);
    }

    private VeiculoDtos.VeiculoResponse toResponse(Veiculo veiculo) {
        List<VeiculoDtos.DespesaResponse> despesas = despesaVeiculoRepository.findByVeiculoId(veiculo.getId()).stream()
                .map(d -> new VeiculoDtos.DespesaResponse(d.getId(), d.getTipo(), d.getDescricao(), d.getValor(), d.getData()))
                .toList();
        return VeiculoDtos.VeiculoResponse.from(veiculo, despesas);
    }
}
