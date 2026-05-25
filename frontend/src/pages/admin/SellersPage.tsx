import { FormEvent, useEffect, useState } from "react";
import { ShieldCheck, UserPlus, Users } from "lucide-react";
import { api } from "../../lib/api";
import type { Usuario } from "../../types";
import { Button } from "../../components/ui/button";
import { AdminCard } from "../../components/ui/card";
import { AdminInput } from "../../components/ui/input";

export function SellersPage() {
  const [sellers, setSellers] = useState<Usuario[]>([]);
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    load();
  }, []);

  function load() {
    api.get<Usuario[]>("/admin/users/sellers").then(({ data }) => setSellers(data)).catch(() => setSellers([]));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api.post("/admin/users/sellers", form);
      setForm({ nome: "", email: "", senha: "" });
      setMessage("Vendedor cadastrado com sucesso.");
      load();
    } catch {
      setError("Nao foi possivel cadastrar. Confira email unico e senha com pelo menos 6 caracteres.");
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <AdminCard className="h-max p-5">
        <div className="flex items-center gap-3">
          <UserPlus />
          <div>
            <h2 className="font-bold">Novo vendedor</h2>
            <p className="text-sm text-zinc-500">Crie contas para a equipe comercial solicitar vendas.</p>
          </div>
        </div>
        {message && <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}
        {error && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <form onSubmit={submit} className="mt-5 space-y-3">
          <AdminInput placeholder="Nome do vendedor" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required />
          <AdminInput type="email" placeholder="Email de acesso" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <AdminInput type="password" placeholder="Senha inicial" value={form.senha} onChange={(e) => setForm({ ...form, senha: e.target.value })} required />
          <Button className="w-full" type="submit"><UserPlus size={17} /> Cadastrar vendedor</Button>
        </form>
      </AdminCard>

      <AdminCard className="overflow-hidden">
        <div className="border-b border-zinc-200 p-5">
          <h2 className="font-bold">Equipe de vendas</h2>
          <p className="text-sm text-zinc-500">Vendedores podem reservar veiculos e solicitar vendas para aprovacao.</p>
        </div>
        <div className="divide-y divide-zinc-100">
          {sellers.map((seller) => (
            <div key={seller.id} className="flex items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-100">
                  <Users size={18} />
                </div>
                <div>
                  <p className="font-semibold">{seller.nome}</p>
                  <p className="text-sm text-zinc-500">{seller.email}</p>
                </div>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                <ShieldCheck size={14} /> Permissao limitada
              </span>
            </div>
          ))}
          {sellers.length === 0 && <p className="p-5 text-sm text-zinc-500">Nenhum vendedor cadastrado ainda.</p>}
        </div>
      </AdminCard>
    </div>
  );
}
