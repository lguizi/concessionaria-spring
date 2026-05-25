import { FormEvent, useEffect, useMemo, useState } from "react";
import { BadgeDollarSign, Calculator, CheckCircle2, Clock3, Handshake, ReceiptText, ShieldCheck, XCircle } from "lucide-react";
import { api } from "../../lib/api";
import { demoSales, demoVehicles } from "../../lib/demo";
import type { Venda, Veiculo } from "../../types";
import { money } from "../../lib/utils";
import { Button } from "../../components/ui/button";
import { AdminCard } from "../../components/ui/card";
import { AdminInput, AdminSelect } from "../../components/ui/input";
import { useAuth } from "../../lib/auth";

export function SalesPage() {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState<Veiculo[]>(demoVehicles);
  const [sales, setSales] = useState<Venda[]>(demoSales);
  const [pending, setPending] = useState<Venda[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ veiculoId: "", nome: "", telefone: "", email: "", valorFinal: "", formaPagamento: "FINANCIAMENTO" });

  useEffect(() => {
    load();
  }, []);

  function load() {
    api.get<Veiculo[]>("/admin/vehicles").then(({ data }) => setVehicles(data.filter((v) => v.status !== "VENDIDO"))).catch(() => setVehicles(demoVehicles));
    api.get<Venda[]>("/admin/sales").then(({ data }) => setSales(data)).catch(() => setSales(demoSales));
    if (user?.role === "ADMIN") {
      api.get<Venda[]>("/admin/sales/pending").then(({ data }) => setPending(data)).catch(() => setPending([]));
    }
  }

  const selectedVehicle = useMemo(() => vehicles.find((vehicle) => String(vehicle.id) === form.veiculoId), [form.veiculoId, vehicles]);
  const valorFinal = Number(form.valorFinal || selectedVehicle?.valorVenda || 0);
  const custoTotal = selectedVehicle ? Number(selectedVehicle.custoTotal ?? selectedVehicle.valorCompra + selectedVehicle.custosExtras) : 0;
  const lucroPrevisto = valorFinal - custoTotal;

  function selectVehicle(id: string) {
    const vehicle = vehicles.find((item) => String(item.id) === id);
    setForm((old) => ({ ...old, veiculoId: id, valorFinal: vehicle ? String(vehicle.valorVenda) : "" }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api.post("/admin/sales", {
        veiculoId: Number(form.veiculoId),
        cliente: { nome: form.nome, telefone: form.telefone, email: form.email },
        valorFinal: Number(form.valorFinal),
        formaPagamento: form.formaPagamento
      });
      setForm({ veiculoId: "", nome: "", telefone: "", email: "", valorFinal: "", formaPagamento: "FINANCIAMENTO" });
      setMessage(user?.role === "ADMIN" ? "Venda confirmada e estoque baixado." : "Solicitacao enviada para aprovacao do administrador.");
      load();
    } catch {
      setError("Nao foi possivel registrar a venda. Confira o veiculo selecionado e o login.");
    }
  }

  async function reserveVehicle() {
    if (!selectedVehicle) return;
    setError("");
    setMessage("");
    try {
      await api.patch(`/admin/vehicles/${selectedVehicle.id}/reserve`);
      setMessage("Veiculo reservado no estoque.");
      load();
    } catch {
      setError("Nao foi possivel reservar este veiculo.");
    }
  }

  async function approval(id: number, action: "approve" | "reject") {
    setError("");
    setMessage("");
    try {
      await api.patch(`/admin/sales/${id}/${action}`);
      setMessage(action === "approve" ? "Venda aprovada e veiculo marcado como vendido." : "Venda reprovada e veiculo liberado no estoque.");
      load();
    } catch {
      setError("Nao foi possivel atualizar a aprovacao.");
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[440px_1fr]">
      <AdminCard className="h-max p-5">
        <div className="flex items-center gap-3">
          <Handshake />
          <div>
            <h2 className="font-bold">Registrar venda</h2>
            <p className="text-sm text-zinc-500">{user?.role === "ADMIN" ? "Baixa automatica no estoque e calculo de lucro real." : "Vendedores enviam a venda para aprovacao do administrador."}</p>
          </div>
        </div>
        {message && <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}
        {error && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <form onSubmit={submit} className="mt-5 space-y-3">
          <AdminSelect value={form.veiculoId} onChange={(e) => selectVehicle(e.target.value)} required>
            <option value="">Selecione o carro</option>
            {vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.marca} {vehicle.modelo} - {money(vehicle.valorVenda)}</option>)}
          </AdminSelect>

          {selectedVehicle && (
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <div className="flex items-center gap-2 font-semibold">
                <Calculator size={17} />
                Previa financeira
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Info label="Pago cliente" value={money(selectedVehicle.valorCompra)} />
                <Info label="Preparacao" value={money(selectedVehicle.custosExtras)} />
                <Info label="Custo total" value={money(custoTotal)} />
                <Info label="Lucro previsto" value={money(lucroPrevisto)} positive={lucroPrevisto >= 0} />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-md bg-white px-3 py-2 text-sm">
                <span className="font-semibold text-zinc-700">Status atual</span>
                <span className="font-bold text-zinc-950">{selectedVehicle.status}</span>
              </div>
              {selectedVehicle.status === "DISPONIVEL" && (
                <Button type="button" variant="dark" size="sm" className="mt-3 w-full" onClick={reserveVehicle}>
                  <ShieldCheck size={16} /> Reservar veiculo
                </Button>
              )}
            </div>
          )}

          <div className="rounded-lg border border-zinc-200 p-4">
            <p className="mb-3 flex items-center gap-2 font-semibold"><ReceiptText size={17} /> Cliente</p>
            <div className="space-y-3">
              <AdminInput placeholder="Nome do cliente" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required />
              <AdminInput placeholder="Telefone / WhatsApp" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} required />
              <AdminInput placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 p-4">
            <p className="mb-3 flex items-center gap-2 font-semibold"><BadgeDollarSign size={17} /> Negociacao</p>
            <div className="space-y-3">
              <AdminInput type="number" placeholder="Valor final negociado" value={form.valorFinal} onChange={(e) => setForm({ ...form, valorFinal: e.target.value })} required />
              <AdminSelect value={form.formaPagamento} onChange={(e) => setForm({ ...form, formaPagamento: e.target.value })}>
                {["PIX", "TRANSFERENCIA", "FINANCIAMENTO", "CARTAO", "DINHEIRO"].map((v) => <option key={v}>{v}</option>)}
              </AdminSelect>
            </div>
          </div>

          <Button className="w-full" type="submit">{user?.role === "ADMIN" ? "Confirmar venda" : "Solicitar aprovacao da venda"}</Button>
        </form>
      </AdminCard>

      <div className="space-y-6">
      {user?.role === "ADMIN" && (
        <AdminCard className="overflow-hidden">
          <div className="border-b border-zinc-200 p-5">
            <h2 className="flex items-center gap-2 font-bold"><Clock3 size={18} /> Aprovacoes pendentes</h2>
            <p className="text-sm text-zinc-500">Vendas enviadas por vendedores aguardando sua liberacao.</p>
          </div>
          <div className="divide-y divide-zinc-100">
            {pending.map((sale) => (
              <div key={sale.id} className="grid gap-4 p-5 lg:grid-cols-[1fr_auto]">
                <div>
                  <p className="font-semibold">{sale.veiculo}</p>
                  <p className="text-sm text-zinc-500">{sale.cliente.nome} - {sale.cliente.telefone}</p>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm">
                    <span>Vendedor: <strong>{sale.vendedor ?? "Equipe"}</strong></span>
                    <span>Valor: <strong>{money(sale.valorFinal)}</strong></span>
                    <span>Lucro: <strong className={sale.lucroReal >= 0 ? "text-emerald-700" : "text-red-700"}>{money(sale.lucroReal)}</strong></span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={() => approval(sale.id, "approve")}><CheckCircle2 size={16} /> Aprovar</Button>
                  <Button size="sm" variant="danger" onClick={() => approval(sale.id, "reject")}><XCircle size={16} /> Reprovar</Button>
                </div>
              </div>
            ))}
            {pending.length === 0 && <p className="p-5 text-sm text-zinc-500">Nenhuma venda aguardando aprovacao.</p>}
          </div>
        </AdminCard>
      )}

      <AdminCard className="overflow-hidden">
        <div className="border-b border-zinc-200 p-5">
          <h2 className="font-bold">Historico de vendas</h2>
          <p className="text-sm text-zinc-500">Cada venda preserva cliente, vendedor, status, valor final, forma de pagamento e lucro real.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead className="bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-3">Veiculo</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Vendedor</th>
                <th className="px-4 py-3">Pagamento</th>
                <th className="px-4 py-3">Valor</th>
                <th className="px-4 py-3">Lucro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {sales.map((sale) => (
                <tr key={sale.id}>
                  <td className="px-4 py-4 font-semibold">{sale.veiculo}</td>
                  <td className="px-4 py-4">
                    {sale.cliente.nome}
                    <p className="text-xs text-zinc-500">{sale.cliente.telefone}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${sale.status === "APROVADA" ? "bg-emerald-50 text-emerald-700" : sale.status === "PENDENTE_APROVACAO" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>{sale.status}</span>
                  </td>
                  <td className="px-4 py-4">{sale.vendedor ?? "-"}</td>
                  <td className="px-4 py-4">{sale.formaPagamento}</td>
                  <td className="px-4 py-4">{money(sale.valorFinal)}</td>
                  <td className={`px-4 py-4 font-semibold ${sale.lucroReal >= 0 ? "text-emerald-700" : "text-red-700"}`}>{money(sale.lucroReal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>
      </div>
    </div>
  );
}

function Info({ label, value, positive }: { label: string; value: string; positive?: boolean }) {
  return (
    <div>
      <p className="text-xs uppercase text-zinc-400">{label}</p>
      <p className={`font-semibold ${positive === undefined ? "" : positive ? "text-emerald-700" : "text-red-700"}`}>{value}</p>
    </div>
  );
}
