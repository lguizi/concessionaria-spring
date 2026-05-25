import { FormEvent, useEffect, useMemo, useState } from "react";
import { AlertCircle, BadgeDollarSign, Car, Filter, ImagePlus, Plus, Save, Search, ShieldCheck, Trash2, UploadCloud, Wrench } from "lucide-react";
import { api } from "../../lib/api";
import { demoVehicles } from "../../lib/demo";
import type { DespesaVeiculo, FipeItem, FipeValor, Veiculo } from "../../types";
import { money, numberBr } from "../../lib/utils";
import { Button } from "../../components/ui/button";
import { AdminCard } from "../../components/ui/card";
import { AdminInput, AdminSelect, AdminTextarea } from "../../components/ui/input";
import { useAuth } from "../../lib/auth";

const expenseTypes = ["FUNILARIA", "MECANICA", "DOCUMENTACAO", "MULTA", "LAVAGEM", "PREPARACAO", "OUTROS"];

const emptyExpense: DespesaVeiculo = { tipo: "PREPARACAO", descricao: "", valor: 0 };

const emptyForm = {
  marca: "",
  modelo: "",
  ano: "",
  tipo: "SEDAN",
  cambio: "AUTOMATICO",
  combustivel: "FLEX",
  motor: "",
  cor: "",
  placaFinal: "",
  quilometragem: "0",
  valorAvaliado: "0",
  valorCompra: "0",
  valorVenda: "0",
  valorFipe: "0",
  status: "DISPONIVEL",
  opcionais: "",
  descricao: "",
  imagens: "",
  despesas: [] as DespesaVeiculo[]
};

export function AdminInventoryPage() {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState<Veiculo[]>(demoVehicles);
  const [filters, setFilters] = useState({ busca: "", marca: "TODAS", status: "ATIVOS", tipo: "TODOS", precoMin: "", precoMax: "" });
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<Veiculo | null>(null);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [fipe, setFipe] = useState({
    marcas: [] as FipeItem[],
    modelos: [] as FipeItem[],
    anos: [] as FipeItem[],
    marcaCodigo: "",
    modeloCodigo: "",
    anoCodigo: "",
    loading: false
  });

  const totalDespesas = useMemo(() => form.despesas.reduce((sum, item) => sum + Number(item.valor || 0), 0), [form.despesas]);
  const valorPagoCliente = Math.max(Number(form.valorAvaliado || 0) - totalDespesas, 0);
  const custoTotal = Number(form.valorCompra || 0) + totalDespesas;
  const marcas = useMemo(() => Array.from(new Set(vehicles.map((vehicle) => vehicle.marca))).sort(), [vehicles]);
  const filteredVehicles = useMemo(() => {
    const text = filters.busca.trim().toLowerCase();
    const min = filters.precoMin ? Number(filters.precoMin) : 0;
    const max = filters.precoMax ? Number(filters.precoMax) : Number.MAX_SAFE_INTEGER;

    return vehicles.filter((vehicle) => {
      const haystack = `${vehicle.marca} ${vehicle.modelo} ${vehicle.ano} ${vehicle.cor ?? ""} ${vehicle.placaFinal ?? ""}`.toLowerCase();
      const statusOk = filters.status === "TODOS"
        || (filters.status === "ATIVOS" ? vehicle.status !== "VENDIDO" : vehicle.status === filters.status);
      return (!text || haystack.includes(text))
        && (filters.marca === "TODAS" || vehicle.marca === filters.marca)
        && statusOk
        && (filters.tipo === "TODOS" || vehicle.tipo === filters.tipo)
        && Number(vehicle.valorVenda) >= min
        && Number(vehicle.valorVenda) <= max;
    });
  }, [filters, vehicles]);

  useEffect(() => {
    load();
    api.get<FipeItem[]>("/admin/fipe/marcas").then(({ data }) => setFipe((old) => ({ ...old, marcas: data }))).catch(() => undefined);
  }, []);

  function load() {
    api.get<Veiculo[]>("/admin/vehicles")
      .then(({ data }) => setVehicles(data))
      .catch(() => setVehicles(demoVehicles));
  }

  async function selectMarca(codigo: string) {
    setFipe((old) => ({ ...old, marcaCodigo: codigo, modeloCodigo: "", anoCodigo: "", modelos: [], anos: [], loading: true }));
    const marca = fipe.marcas.find((item) => item.codigo === codigo);
    setForm((old) => ({ ...old, marca: marca?.nome ?? "", modelo: "", ano: "", valorFipe: "0" }));
    const { data } = await api.get<FipeItem[]>(`/admin/fipe/marcas/${codigo}/modelos`);
    setFipe((old) => ({ ...old, modelos: data, loading: false }));
  }

  async function selectModelo(codigo: string) {
    setFipe((old) => ({ ...old, modeloCodigo: codigo, anoCodigo: "", anos: [], loading: true }));
    const modelo = fipe.modelos.find((item) => item.codigo === codigo);
    setForm((old) => ({ ...old, modelo: modelo?.nome ?? "", ano: "", valorFipe: "0" }));
    const { data } = await api.get<FipeItem[]>(`/admin/fipe/marcas/${fipe.marcaCodigo}/modelos/${codigo}/anos`);
    setFipe((old) => ({ ...old, anos: data, loading: false }));
  }

  async function selectAno(codigo: string) {
    setFipe((old) => ({ ...old, anoCodigo: codigo, loading: true }));
    const { data } = await api.get<FipeValor>(`/admin/fipe/marcas/${fipe.marcaCodigo}/modelos/${fipe.modeloCodigo}/anos/${codigo}`);
    setForm((old) => ({
      ...old,
      marca: data.marca,
      modelo: data.modelo,
      ano: String(data.ano),
      valorFipe: String(data.valor),
      valorAvaliado: String(data.valor),
      valorCompra: String(data.valor),
      valorVenda: String(Math.round(Number(data.valor) * 1.08))
    }));
    setFipe((old) => ({ ...old, loading: false }));
  }

  function addExpense() {
    setForm((old) => ({ ...old, despesas: [...old.despesas, { ...emptyExpense }] }));
  }

  function updateExpense(index: number, patch: Partial<DespesaVeiculo>) {
    setForm((old) => ({
      ...old,
      despesas: old.despesas.map((item, i) => i === index ? { ...item, ...patch } : item)
    }));
  }

  function removeExpense(index: number) {
    setForm((old) => ({ ...old, despesas: old.despesas.filter((_, i) => i !== index) }));
  }

  async function uploadImages(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError("");
    setUploading(true);
    const data = new FormData();
    Array.from(files).forEach((file) => data.append("files", file));

    try {
      const response = await api.post<string[]>("/admin/uploads/images", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setForm((old) => {
        const current = old.imagens.trim();
        const next = response.data.join("\n");
        return { ...old, imagens: current ? `${current}\n${next}` : next };
      });
    } catch {
      setError("Nao foi possivel enviar as imagens. Use JPG, PNG, WEBP ou GIF.");
    } finally {
      setUploading(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const valorCompra = editing ? Number(form.valorCompra || 0) : valorPagoCliente;
    const payload = {
      marca: form.marca,
      modelo: form.modelo,
      ano: form.ano,
      tipo: form.tipo,
      cambio: form.cambio,
      combustivel: form.combustivel,
      motor: form.motor,
      cor: form.cor,
      placaFinal: form.placaFinal,
      quilometragem: Number(form.quilometragem),
      valorCompra,
      valorVenda: Number(form.valorVenda),
      valorFipe: Number(form.valorFipe),
      custosExtras: totalDespesas,
      status: form.status,
      opcionais: form.opcionais,
      descricao: form.descricao,
      imagens: form.imagens.split("\n").map((url) => url.trim()).filter(Boolean),
      despesas: form.despesas.filter((item) => Number(item.valor) > 0 && item.descricao.trim())
    };

    try {
      if (editing) {
        await api.put(`/admin/vehicles/${editing.id}`, payload);
      } else {
        await api.post("/admin/vehicles", payload);
      }
      setEditing(null);
      setForm(emptyForm);
      setFipe((old) => ({ ...old, modeloCodigo: "", anoCodigo: "", modelos: [], anos: [] }));
      load();
    } catch {
      setError("Nao foi possivel salvar. Confira se voce entrou com o backend ativo.");
    }
  }

  function edit(vehicle: Veiculo) {
    setEditing(vehicle);
    const despesas = vehicle.despesas ?? [];
    const total = despesas.reduce((sum, item) => sum + Number(item.valor || 0), 0);
    setForm({
      marca: vehicle.marca,
      modelo: vehicle.modelo,
      ano: vehicle.ano,
      tipo: vehicle.tipo,
      cambio: vehicle.cambio,
      combustivel: vehicle.combustivel,
      motor: vehicle.motor ?? "",
      cor: vehicle.cor ?? "",
      placaFinal: vehicle.placaFinal ?? "",
      quilometragem: String(vehicle.quilometragem),
      valorAvaliado: String(Number(vehicle.valorCompra) + total),
      valorCompra: String(vehicle.valorCompra),
      valorVenda: String(vehicle.valorVenda),
      valorFipe: String(vehicle.valorFipe),
      status: vehicle.status,
      opcionais: vehicle.opcionais ?? "",
      descricao: vehicle.descricao ?? "",
      imagens: vehicle.imagens.join("\n"),
      despesas
    });
  }

  async function remove(id: number) {
    setError("");
    try {
      await api.delete(`/admin/vehicles/${id}`);
      setVehicles((old) => old.filter((v) => v.id !== id));
      if (editing?.id === id) {
        setEditing(null);
        setForm(emptyForm);
      }
    } catch {
      setError("Nao foi possivel excluir. Veiculos com venda registrada ficam preservados no historico.");
    }
  }

  async function reserve(id: number) {
    setError("");
    try {
      await api.patch(`/admin/vehicles/${id}/reserve`);
      load();
    } catch {
      setError("Nao foi possivel reservar este veiculo.");
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_460px]">
      <AdminCard className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-200 p-5">
          <div>
            <h2 className="font-bold">Estoque da loja</h2>
            <p className="text-sm text-zinc-500">Vendidos ficam ocultos por padrao. Use os filtros para consultar historico.</p>
          </div>
          {user?.role === "ADMIN" && <Button size="sm" onClick={() => { setEditing(null); setForm(emptyForm); }}><Plus size={16} /> Novo</Button>}
        </div>
        {error && <p className="m-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <div className="border-b border-zinc-200 bg-zinc-50/60 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-700">
            <Filter size={16} /> Filtros do estoque
            <span className="ml-auto text-xs font-medium text-zinc-500">{filteredVehicles.length} de {vehicles.length} veiculos</span>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
            <div className="relative xl:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
              <AdminInput className="pl-9" placeholder="Pesquisar por modelo, cor, ano ou placa" value={filters.busca} onChange={(e) => setFilters({ ...filters, busca: e.target.value })} />
            </div>
            <AdminSelect value={filters.marca} onChange={(e) => setFilters({ ...filters, marca: e.target.value })}>
              <option value="TODAS">Todas as marcas</option>
              {marcas.map((marca) => <option key={marca} value={marca}>{marca}</option>)}
            </AdminSelect>
            <AdminSelect value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
              <option value="ATIVOS">Ativos no estoque</option>
              <option value="TODOS">Todos os status</option>
              {["DISPONIVEL", "RESERVADO", "EM_PREPARACAO", "VENDIDO"].map((status) => <option key={status} value={status}>{status}</option>)}
            </AdminSelect>
            <AdminSelect value={filters.tipo} onChange={(e) => setFilters({ ...filters, tipo: e.target.value })}>
              <option value="TODOS">Todos os tipos</option>
              {["SEDAN", "SUV", "HATCH", "ESPORTIVO", "PICAPE", "UTILITARIO"].map((tipo) => <option key={tipo} value={tipo}>{tipo}</option>)}
            </AdminSelect>
            <div className="grid grid-cols-2 gap-2">
              <AdminInput type="number" placeholder="Preco min." value={filters.precoMin} onChange={(e) => setFilters({ ...filters, precoMin: e.target.value })} />
              <AdminInput type="number" placeholder="Preco max." value={filters.precoMax} onChange={(e) => setFilters({ ...filters, precoMax: e.target.value })} />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-3">Veiculo</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Pago cliente</th>
                <th className="px-4 py-3">Despesas</th>
                <th className="px-4 py-3">Custo total</th>
                <th className="px-4 py-3">Venda</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-4">
                    <button className="text-left font-semibold" onClick={() => user?.role === "ADMIN" && edit(vehicle)}>{vehicle.marca} {vehicle.modelo}</button>
                    <p className="text-xs text-zinc-500">{vehicle.ano} • {vehicle.cor} • {numberBr(vehicle.quilometragem)} km</p>
                  </td>
                  <td className="px-4 py-4">{vehicle.status}</td>
                  <td className="px-4 py-4">{money(vehicle.valorCompra)}</td>
                  <td className="px-4 py-4">{money(vehicle.custosExtras)}</td>
                  <td className="px-4 py-4 font-semibold">{money(vehicle.custoTotal ?? Number(vehicle.valorCompra) + Number(vehicle.custosExtras))}</td>
                  <td className="px-4 py-4 font-semibold">{money(vehicle.valorVenda)}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      {vehicle.status === "DISPONIVEL" && <Button size="icon" variant="dark" title="Reservar" onClick={() => reserve(vehicle.id)}><ShieldCheck size={16} /></Button>}
                      {user?.role === "ADMIN" && <Button size="icon" variant="danger" onClick={() => remove(vehicle.id)}><Trash2 size={16} /></Button>}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredVehicles.length === 0 && (
                <tr>
                  <td className="px-4 py-8 text-center text-sm text-zinc-500" colSpan={7}>Nenhum veiculo encontrado com estes filtros.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {user?.role === "ADMIN" ? <AdminCard className="h-max p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-bold">{editing ? "Editar operacao" : "Comprar veiculo com FIPE"}</h2>
            <p className="mt-1 text-sm text-zinc-500">
              {editing ? "Dados FIPE e identificacao ficam bloqueados apos entrada no estoque." : "Selecione marca, modelo e ano para puxar o valor de referencia."}
            </p>
          </div>
          {editing && <Car className="text-zinc-400" />}
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          {!editing ? (
            <div className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <div className="grid grid-cols-1 gap-3">
                <AdminSelect value={fipe.marcaCodigo} onChange={(e) => selectMarca(e.target.value)} required>
                  <option value="">Marca FIPE</option>
                  {fipe.marcas.map((item) => <option key={item.codigo} value={item.codigo}>{item.nome}</option>)}
                </AdminSelect>
                <AdminSelect value={fipe.modeloCodigo} onChange={(e) => selectModelo(e.target.value)} disabled={!fipe.marcaCodigo} required>
                  <option value="">Modelo FIPE</option>
                  {fipe.modelos.map((item) => <option key={item.codigo} value={item.codigo}>{item.nome}</option>)}
                </AdminSelect>
                <AdminSelect value={fipe.anoCodigo} onChange={(e) => selectAno(e.target.value)} disabled={!fipe.modeloCodigo} required>
                  <option value="">Ano FIPE</option>
                  {fipe.anos.map((item) => <option key={item.codigo} value={item.codigo}>{item.nome}</option>)}
                </AdminSelect>
              </div>
              <p className="text-xs text-zinc-500">{fipe.loading ? "Consultando FIPE..." : "Apos escolher o ano, marca, modelo e valor FIPE sao preenchidos automaticamente."}</p>
            </div>
          ) : (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              <div className="flex gap-2">
                <AlertCircle size={18} />
                <p><strong>{form.marca} {form.modelo} {form.ano}</strong>. Identificacao bloqueada para preservar historico.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <AdminInput placeholder="Marca" value={form.marca} disabled />
            <AdminInput placeholder="Modelo" value={form.modelo} disabled />
            <AdminInput placeholder="Ano" value={form.ano} disabled />
            <AdminInput placeholder="Valor FIPE" value={form.valorFipe} disabled />
            <AdminSelect value={form.tipo} disabled={!!editing} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
              {["SEDAN", "SUV", "HATCH", "ESPORTIVO", "PICAPE", "UTILITARIO"].map((v) => <option key={v}>{v}</option>)}
            </AdminSelect>
            <AdminSelect value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {["DISPONIVEL", "VENDIDO", "EM_PREPARACAO", "RESERVADO"].map((v) => <option key={v}>{v}</option>)}
            </AdminSelect>
            <AdminSelect value={form.cambio} disabled={!!editing} onChange={(e) => setForm({ ...form, cambio: e.target.value })}>
              {["MANUAL", "AUTOMATICO", "CVT", "AUTOMATIZADO"].map((v) => <option key={v}>{v}</option>)}
            </AdminSelect>
            <AdminSelect value={form.combustivel} disabled={!!editing} onChange={(e) => setForm({ ...form, combustivel: e.target.value })}>
              {["FLEX", "GASOLINA", "DIESEL", "HIBRIDO", "ELETRICO"].map((v) => <option key={v}>{v}</option>)}
            </AdminSelect>
            <AdminInput placeholder="Motor" value={form.motor} disabled={!!editing} onChange={(e) => setForm({ ...form, motor: e.target.value })} />
            <AdminInput placeholder="Cor" value={form.cor} disabled={!!editing} onChange={(e) => setForm({ ...form, cor: e.target.value })} />
            <AdminInput placeholder="Placa final" value={form.placaFinal} onChange={(e) => setForm({ ...form, placaFinal: e.target.value })} />
            <AdminInput type="number" placeholder="KM" value={form.quilometragem} onChange={(e) => setForm({ ...form, quilometragem: e.target.value })} />
          </div>

          <div className="rounded-lg border border-zinc-200 p-4">
            <div className="mb-3 flex items-center gap-2">
              <BadgeDollarSign size={18} />
              <p className="font-semibold">Valores da compra</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {!editing && <AdminInput type="number" placeholder="Valor combinado com o cliente" value={form.valorAvaliado} onChange={(e) => setForm({ ...form, valorAvaliado: e.target.value })} />}
              <AdminInput type="number" placeholder="Valor pago ao cliente" value={editing ? form.valorCompra : String(valorPagoCliente)} disabled={!editing} onChange={(e) => setForm({ ...form, valorCompra: e.target.value })} />
              <AdminInput type="number" placeholder="Valor de venda" value={form.valorVenda} onChange={(e) => setForm({ ...form, valorVenda: e.target.value })} />
              <AdminInput type="text" value={`Custo total: ${money(editing ? custoTotal : Number(form.valorAvaliado || 0))}`} disabled />
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wrench size={18} />
                <p className="font-semibold">Descontos e preparacao</p>
              </div>
              <Button type="button" size="sm" variant="dark" onClick={addExpense}>Adicionar</Button>
            </div>
            <div className="space-y-3">
              {form.despesas.map((despesa, index) => (
                <div key={index} className="grid grid-cols-[1fr_1fr_100px_40px] gap-2">
                  <AdminSelect value={despesa.tipo} onChange={(e) => updateExpense(index, { tipo: e.target.value })}>
                    {expenseTypes.map((type) => <option key={type}>{type}</option>)}
                  </AdminSelect>
                  <AdminInput placeholder="Justificativa" value={despesa.descricao} onChange={(e) => updateExpense(index, { descricao: e.target.value })} />
                  <AdminInput type="number" placeholder="Valor" value={despesa.valor} onChange={(e) => updateExpense(index, { valor: Number(e.target.value) })} />
                  <Button type="button" size="icon" variant="danger" onClick={() => removeExpense(index)}><Trash2 size={15} /></Button>
                </div>
              ))}
              <p className="text-xs text-zinc-500">Total de despesas/descontos: {money(totalDespesas)}. No cadastro, esse total reduz o valor pago ao cliente e entra como custo de preparacao.</p>
            </div>
          </div>

          <AdminTextarea placeholder="Opcionais" value={form.opcionais} onChange={(e) => setForm({ ...form, opcionais: e.target.value })} />
          <AdminTextarea placeholder="Descricao" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
          <div className="rounded-lg border border-zinc-200 p-4">
            <div className="mb-3 flex items-center gap-2">
              <ImagePlus size={18} />
              <p className="font-semibold">Fotos do veiculo</p>
            </div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-3 py-4 text-sm font-semibold text-zinc-700 hover:bg-zinc-100">
              <UploadCloud size={18} />
              {uploading ? "Enviando imagens..." : "Fazer upload de imagens"}
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={(e) => {
                  uploadImages(e.target.files);
                  e.currentTarget.value = "";
                }}
              />
            </label>
            <AdminTextarea className="mt-3" placeholder="Ou cole URLs das imagens, uma por linha" value={form.imagens} onChange={(e) => setForm({ ...form, imagens: e.target.value })} />
            <p className="mt-2 text-xs text-zinc-500">Se nenhum upload ou link for informado, a vitrine exibira automaticamente uma imagem padrao de sem imagem.</p>
          </div>
          <Button className="w-full" type="submit"><Save size={17} /> Salvar no estoque</Button>
        </form>
      </AdminCard> : (
        <AdminCard className="h-max p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 text-amber-600" />
            <div>
              <h2 className="font-bold">Permissao de vendedor</h2>
              <p className="mt-1 text-sm text-zinc-500">Voce pode consultar o estoque, aplicar filtros, reservar veiculos disponiveis e solicitar vendas para aprovacao.</p>
            </div>
          </div>
        </AdminCard>
      )}
    </div>
  );
}
