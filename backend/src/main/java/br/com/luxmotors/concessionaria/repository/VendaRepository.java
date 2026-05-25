package br.com.luxmotors.concessionaria.repository;

import br.com.luxmotors.concessionaria.model.Venda;
import br.com.luxmotors.concessionaria.model.StatusVenda;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Collection;

public interface VendaRepository extends JpaRepository<Venda, Long> {
    List<Venda> findByVendedorIdOrderByVendidoEmDesc(Long vendedorId);

    List<Venda> findByStatusOrderByVendidoEmDesc(StatusVenda status);

    boolean existsByVeiculoIdAndStatusIn(Long veiculoId, Collection<StatusVenda> status);

    @Query("select coalesce(sum(v.valorFinal), 0) from Venda v where v.status = 'APROVADA' and v.vendidoEm between :inicio and :fim")
    BigDecimal faturamentoEntre(LocalDateTime inicio, LocalDateTime fim);

    @Query("select coalesce(sum(v.valorFinal), 0) from Venda v where v.status = 'APROVADA'")
    BigDecimal faturamentoTotal();

    @Query("select coalesce(sum(v.lucroReal), 0) from Venda v where v.status = 'APROVADA'")
    BigDecimal lucroTotal();

    @Query("select coalesce(avg(v.lucroReal), 0) from Venda v where v.status = 'APROVADA'")
    BigDecimal margemMedia();

    @Query("""
        select year(v.vendidoEm), month(v.vendidoEm), sum(v.valorFinal)
        from Venda v
        where v.status = 'APROVADA'
        group by year(v.vendidoEm), month(v.vendidoEm)
        order by year(v.vendidoEm), month(v.vendidoEm)
    """)
    List<Object[]> vendasPorMes();
}
