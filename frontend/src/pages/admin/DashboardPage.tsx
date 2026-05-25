import { useEffect, useState } from "react";
import { AreaChart, Banknote, Car, DollarSign, TrendingUp, Wallet } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "../../lib/api";
import { demoDashboard } from "../../lib/demo";
import type { Dashboard } from "../../types";
import { money } from "../../lib/utils";
import { AdminCard } from "../../components/ui/card";

export function DashboardPage() {
  const [dashboard, setDashboard] = useState<Dashboard>(demoDashboard);

  useEffect(() => {
    api.get<Dashboard>("/admin/dashboard").then(({ data }) => setDashboard(data)).catch(() => setDashboard(demoDashboard));
  }, []);

  const cards = [
    { label: "Saldo em caixa", value: money(dashboard.kpis.saldoCaixa), icon: Wallet },
    { label: "Faturamento mensal", value: money(dashboard.kpis.faturamentoMensal), icon: Banknote },
    { label: "Lucro liquido", value: money(dashboard.kpis.lucroLiquido), icon: TrendingUp },
    { label: "Carros em estoque", value: dashboard.kpis.carrosEmEstoque, icon: Car },
    { label: "Patrimonio em patio", value: money(dashboard.kpis.patrimonioPatio), icon: DollarSign },
    { label: "Margem media", value: money(dashboard.kpis.margemMedia), icon: AreaChart }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <AdminCard key={card.label} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-500">{card.label}</p>
                <p className="mt-2 text-2xl font-extrabold">{card.value}</p>
              </div>
              <div className="rounded-md bg-zinc-950 p-3 text-champagne">
                <card.icon size={20} />
              </div>
            </div>
          </AdminCard>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <AdminCard className="p-5">
          <h2 className="font-bold">Vendas por mes</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboard.vendasPorMes}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip formatter={(value) => money(Number(value))} />
                <Bar dataKey="value" fill="#111113" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AdminCard>
        <AdminCard className="p-5">
          <h2 className="font-bold">Estoque por marca</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dashboard.estoquePorMarca} dataKey="value" nameKey="label" innerRadius={62} outerRadius={105}>
                  {dashboard.estoquePorMarca.map((_, index) => (
                    <Cell key={index} fill={["#111113", "#d8b46a", "#0e7c66", "#64748b", "#ef4444"][index % 5]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </AdminCard>
      </div>
    </div>
  );
}

