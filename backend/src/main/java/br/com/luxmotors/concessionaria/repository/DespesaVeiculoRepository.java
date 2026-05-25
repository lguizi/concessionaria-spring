package br.com.luxmotors.concessionaria.repository;

import br.com.luxmotors.concessionaria.model.DespesaVeiculo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DespesaVeiculoRepository extends JpaRepository<DespesaVeiculo, Long> {
    List<DespesaVeiculo> findByVeiculoId(Long veiculoId);
    void deleteByVeiculoId(Long veiculoId);
}
