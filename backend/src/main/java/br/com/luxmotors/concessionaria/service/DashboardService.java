package br.com.luxmotors.concessionaria.service;

import br.com.luxmotors.concessionaria.dto.DashboardDtos;
import br.com.luxmotors.concessionaria.model.StatusVeiculo;
import br.com.luxmotors.concessionaria.repository.VendaRepository;
import br.com.luxmotors.concessionaria.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class DashboardService {
    private static final BigDecimal SALDO_INICIAL = new BigDecimal("5000000.00");
    private final VendaRepository vendaRepository;
    private final VeiculoRepository veiculoRepository;

    public DashboardDtos.DashboardResponse dashboard() {
        LocalDate hoje = LocalDate.now();
        BigDecimal faturamentoMensal = vendaRepository.faturamentoEntre(
                hoje.withDayOfMonth(1).atStartOfDay(),
                hoje.plusMonths(1).withDayOfMonth(1).atStartOfDay().minusSeconds(1)
        );
        BigDecimal lucroTotal = vendaRepository.lucroTotal();
        BigDecimal patrimonio = veiculoRepository.patrimonioEmPatio();
        BigDecimal saldoCaixa = SALDO_INICIAL.add(vendaRepository.faturamentoTotal());

        DashboardDtos.Kpis kpis = new DashboardDtos.Kpis(
                saldoCaixa,
                faturamentoMensal,
                lucroTotal,
                veiculoRepository.findByStatus(StatusVeiculo.DISPONIVEL).size(),
                patrimonio,
                vendaRepository.margemMedia()
        );

        return new DashboardDtos.DashboardResponse(kpis, vendasPorMes(), estoquePorMarca());
    }

    private List<DashboardDtos.ChartPoint> vendasPorMes() {
        Locale locale = new Locale("pt", "BR");
        return vendaRepository.vendasPorMes().stream().map(row -> {
            int mes = ((Number) row[1]).intValue();
            String label = LocalDate.of(((Number) row[0]).intValue(), mes, 1)
                    .getMonth()
                    .getDisplayName(TextStyle.SHORT, locale);
            return new DashboardDtos.ChartPoint(label, (BigDecimal) row[2]);
        }).toList();
    }

    private List<DashboardDtos.ChartPoint> estoquePorMarca() {
        return veiculoRepository.estoquePorMarca().stream()
                .map(row -> new DashboardDtos.ChartPoint((String) row[0], BigDecimal.valueOf(((Number) row[1]).longValue())))
                .toList();
    }
}
