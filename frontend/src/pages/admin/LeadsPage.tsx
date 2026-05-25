import { useEffect, useState } from "react";
import { MessageSquareText, Phone } from "lucide-react";
import { api } from "../../lib/api";
import { demoProposals } from "../../lib/demo";
import type { Proposta, StatusProposta } from "../../types";
import { money } from "../../lib/utils";
import { AdminCard } from "../../components/ui/card";
import { AdminSelect } from "../../components/ui/input";

const statusColor: Record<StatusProposta, string> = {
  NOVO: "bg-blue-50 text-blue-700",
  EM_NEGOCIACAO: "bg-amber-50 text-amber-700",
  FINALIZADO: "bg-emerald-50 text-emerald-700",
  PERDIDO: "bg-red-50 text-red-700"
};

export function LeadsPage() {
  const [leads, setLeads] = useState<Proposta[]>(demoProposals);

  useEffect(() => {
    api.get<Proposta[]>("/admin/proposals").then(({ data }) => setLeads(data)).catch(() => setLeads(demoProposals));
  }, []);

  async function updateStatus(id: number, status: StatusProposta) {
    await api.patch(`/admin/proposals/${id}/status`, { status }).catch(() => undefined);
    setLeads((old) => old.map((lead) => lead.id === id ? { ...lead, status } : lead));
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold">Leads e propostas</h2>
        <p className="text-sm text-zinc-500">Interesses enviados pela vitrine publica para acompanhamento comercial.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {leads.map((lead) => (
          <AdminCard key={lead.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <MessageSquareText size={18} />
                  <h3 className="font-bold">{lead.cliente.nome}</h3>
                </div>
                <p className="mt-2 text-sm text-zinc-500">{lead.veiculo}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusColor[lead.status]}`}>{lead.status}</span>
            </div>
            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase text-zinc-400">Telefone</p>
                <p className="font-semibold">{lead.cliente.telefone}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-zinc-400">Entrada</p>
                <p className="font-semibold">{money(lead.entrada)}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-zinc-400">Parcelas</p>
                <p className="font-semibold">{lead.parcelas ?? "-"}x</p>
              </div>
            </div>
            {lead.mensagem && <p className="mt-4 rounded-md bg-zinc-50 p-3 text-sm text-zinc-600">{lead.mensagem}</p>}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <AdminSelect value={lead.status} onChange={(e) => updateStatus(lead.id, e.target.value as StatusProposta)}>
                {["NOVO", "EM_NEGOCIACAO", "FINALIZADO", "PERDIDO"].map((status) => <option key={status}>{status}</option>)}
              </AdminSelect>
              <a
                href={`https://wa.me/${lead.cliente.telefone.replace(/\D/g, "")}`}
                target="_blank"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white"
              >
                <Phone size={16} /> Chamar
              </a>
            </div>
          </AdminCard>
        ))}
      </div>
    </div>
  );
}

