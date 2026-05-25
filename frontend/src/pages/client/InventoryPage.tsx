import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { api } from "../../lib/api";
import { demoVehicles } from "../../lib/demo";
import type { TipoVeiculo, Veiculo } from "../../types";
import { VehicleCard } from "../../components/client/VehicleCard";
import { Input, Select } from "../../components/ui/input";

export function InventoryPage() {
  const [vehicles, setVehicles] = useState<Veiculo[]>(demoVehicles);
  const [filters, setFilters] = useState({
    marca: "",
    modelo: "",
    tipo: "",
    cor: "",
    preco: "9999999",
    ano: "",
    km: "9999999",
    sort: "menor-preco"
  });

  useEffect(() => {
    api.get<Veiculo[]>("/public/vehicles").then(({ data }) => setVehicles(data)).catch(() => setVehicles(demoVehicles));
  }, []);

  const marcas = [...new Set(vehicles.map((v) => v.marca))];
  const modelos = [...new Set(vehicles.map((v) => v.modelo))];

  const filtered = useMemo(() => {
    return vehicles
      .filter((v) => !filters.marca || v.marca === filters.marca)
      .filter((v) => !filters.modelo || v.modelo === filters.modelo)
      .filter((v) => !filters.tipo || v.tipo === filters.tipo)
      .filter((v) => !filters.cor || (v.cor ?? "").toLowerCase().includes(filters.cor.toLowerCase()))
      .filter((v) => !filters.ano || v.ano.includes(filters.ano))
      .filter((v) => Number(v.valorVenda) <= Number(filters.preco))
      .filter((v) => Number(v.quilometragem) <= Number(filters.km))
      .sort((a, b) => {
        if (filters.sort === "maior-preco") return b.valorVenda - a.valorVenda;
        if (filters.sort === "mais-novos") return Number(b.ano) - Number(a.ano);
        if (filters.sort === "menor-km") return a.quilometragem - b.quilometragem;
        return a.valorVenda - b.valorVenda;
      });
  }, [filters, vehicles]);

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[290px_1fr] lg:px-8">
      <aside className="h-max rounded-lg border border-white/10 bg-white/[0.04] p-5">
        <div className="mb-5 flex items-center gap-2">
          <SlidersHorizontal className="text-champagne" size={20} />
          <h2 className="font-bold">Filtros avancados</h2>
        </div>
        <div className="space-y-4">
          <Select value={filters.marca} onChange={(e) => setFilters({ ...filters, marca: e.target.value })}>
            <option value="">Marca</option>
            {marcas.map((m) => <option key={m}>{m}</option>)}
          </Select>
          <Select value={filters.modelo} onChange={(e) => setFilters({ ...filters, modelo: e.target.value })}>
            <option value="">Modelo</option>
            {modelos.map((m) => <option key={m}>{m}</option>)}
          </Select>
          <Select value={filters.tipo} onChange={(e) => setFilters({ ...filters, tipo: e.target.value as TipoVeiculo })}>
            <option value="">Tipo</option>
            {["SEDAN", "SUV", "HATCH", "ESPORTIVO", "PICAPE", "UTILITARIO"].map((t) => <option key={t}>{t}</option>)}
          </Select>
          <Input placeholder="Ano" value={filters.ano} onChange={(e) => setFilters({ ...filters, ano: e.target.value })} />
          <Input placeholder="Cor" value={filters.cor} onChange={(e) => setFilters({ ...filters, cor: e.target.value })} />
          <Input type="number" placeholder="Preco maximo" value={filters.preco} onChange={(e) => setFilters({ ...filters, preco: e.target.value })} />
          <Input type="number" placeholder="KM maximo" value={filters.km} onChange={(e) => setFilters({ ...filters, km: e.target.value })} />
          <Select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
            <option value="menor-preco">Menor preco</option>
            <option value="maior-preco">Maior preco</option>
            <option value="mais-novos">Mais novos</option>
            <option value="menor-km">Menor KM</option>
          </Select>
        </div>
      </aside>
      <section>
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-champagne">Estoque</p>
            <h1 className="mt-2 text-3xl font-bold">Veiculos disponiveis</h1>
          </div>
          <p className="text-sm text-zinc-400">{filtered.length} resultado(s)</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
      </section>
    </main>
  );
}

