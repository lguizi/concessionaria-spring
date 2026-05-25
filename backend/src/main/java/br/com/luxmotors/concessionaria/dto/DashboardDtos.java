package br.com.luxmotors.concessionaria.dto;

import java.math.BigDecimal;
import java.util.List;

public class DashboardDtos {
    public record Kpis(
            BigDecimal saldoCaixa,
            BigDecimal faturamentoMensal,
            BigDecimal lucroLiquido,
            long carrosEmEstoque,
            BigDecimal patrimonioPatio,
            BigDecimal margemMedia
    ) {}

    public record ChartPoint(String label, BigDecimal value) {}

    public record DashboardResponse(
            Kpis kpis,
            List<ChartPoint> vendasPorMes,
            List<ChartPoint> estoquePorMarca
    ) {}
}

