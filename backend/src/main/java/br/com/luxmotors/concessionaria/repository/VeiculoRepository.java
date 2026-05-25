package br.com.luxmotors.concessionaria.repository;

import br.com.luxmotors.concessionaria.model.StatusVeiculo;
import br.com.luxmotors.concessionaria.model.Veiculo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface VeiculoRepository extends JpaRepository<Veiculo, Long> {
    List<Veiculo> findByStatus(StatusVeiculo status);

    @Query(value = "select coalesce(sum(valor_compra + custos_extras), 0) from veiculos where status <> 'VENDIDO'", nativeQuery = true)
    BigDecimal patrimonioEmPatio();

    @Query(value = "select coalesce(sum(valor_compra), 0) from veiculos", nativeQuery = true)
    BigDecimal totalInvestidoHistorico();

    @Query(value = "select marca, count(*) from veiculos where status <> 'VENDIDO' group by marca order by count(*) desc", nativeQuery = true)
    List<Object[]> estoquePorMarca();
}
