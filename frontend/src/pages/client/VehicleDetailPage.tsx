import { FormEvent, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Calculator, Fuel, Gauge, MessageCircle, Send, ShieldCheck, Sparkles } from "lucide-react";
import { api } from "../../lib/api";
import { demoVehicles } from "../../lib/demo";
import type { Veiculo } from "../../types";
import { money, numberBr } from "../../lib/utils";
import { DEFAULT_VEHICLE_IMAGE, vehicleImages } from "../../lib/images";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input, Select } from "../../components/ui/input";

export function VehicleDetailPage() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState<Veiculo | null>(demoVehicles.find((v) => String(v.id) === id) ?? demoVehicles[0]);
  const [active, setActive] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nome: "", telefone: "", email: "", entrada: "", parcelas: "48", mensagem: "" });

  useEffect(() => {
    api.get<Veiculo>(`/public/vehicles/${id}`).then(({ data }) => setVehicle(data)).catch(() => {
      setVehicle(demoVehicles.find((v) => String(v.id) === id) ?? demoVehicles[0]);
    });
  }, [id]);

  const fipeDelta = useMemo(() => vehicle ? Number(vehicle.valorFipe) - Number(vehicle.valorVenda) : 0, [vehicle]);

  if (!vehicle) return null;
  const galleryImages = vehicleImages(vehicle.imagens);
  const activeImage = galleryImages[Math.min(active, galleryImages.length - 1)];

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!vehicle) return;
    await api.post("/public/proposals", {
      veiculoId: vehicle.id,
      cliente: { nome: form.nome, telefone: form.telefone, email: form.email },
      entrada: Number(form.entrada || 0),
      parcelas: Number(form.parcelas),
      mensagem: form.mensagem
    }).catch(() => undefined);
    setSent(true);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
        <section>
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                src={activeImage}
                alt={`${vehicle.marca} ${vehicle.modelo}`}
                className="aspect-[16/10] w-full object-cover"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = DEFAULT_VEHICLE_IMAGE;
                }}
              />
            </AnimatePresence>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {galleryImages.map((image, index) => (
              <button key={image} onClick={() => setActive(index)} className="overflow-hidden rounded-md border border-white/10">
                <img
                  src={image}
                  alt=""
                  className="aspect-[16/10] w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = DEFAULT_VEHICLE_IMAGE;
                  }}
                />
              </button>
            ))}
          </div>
        </section>

        <aside className="h-max rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <div className="flex flex-wrap gap-2">
            <Badge>{vehicle.tipo}</Badge>
            <Badge>{vehicle.status}</Badge>
            <Badge className="bg-racing/90">Laudo aprovado</Badge>
          </div>
          <h1 className="mt-5 text-3xl font-extrabold">{vehicle.marca} {vehicle.modelo}</h1>
          <p className="mt-2 text-zinc-400">{vehicle.descricao}</p>
          <div className="mt-6 rounded-lg bg-champagne p-5 text-zinc-950">
            <p className="text-sm font-semibold">Preco da loja</p>
            <p className="mt-1 text-3xl font-extrabold">{money(vehicle.valorVenda)}</p>
            <p className="mt-2 text-sm font-semibold">
              {fipeDelta >= 0 ? `${money(fipeDelta)} abaixo da FIPE` : `${money(Math.abs(fipeDelta))} acima da FIPE`}
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {[
              { icon: Gauge, label: "KM", value: `${numberBr(vehicle.quilometragem)} km` },
              { icon: Fuel, label: "Combustivel", value: vehicle.combustivel },
              { icon: Sparkles, label: "Cambio", value: vehicle.cambio },
              { icon: ShieldCheck, label: "Placa final", value: vehicle.placaFinal ?? "-" }
            ].map((item) => (
              <div key={item.label} className="rounded-md border border-white/10 bg-black/25 p-4">
                <item.icon size={18} className="text-champagne" />
                <p className="mt-3 text-xs uppercase text-zinc-500">{item.label}</p>
                <p className="font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
          <Button className="mt-5 w-full" size="lg" onClick={() => window.open(`https://wa.me/5500000000000?text=Tenho interesse no ${vehicle.marca} ${vehicle.modelo}`, "_blank")}>
            <MessageCircle size={18} /> Tenho interesse pelo WhatsApp
          </Button>
        </aside>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px]">
        <section className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-xl font-bold">Ficha tecnica completa</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ["Ano", vehicle.ano],
              ["Motor", vehicle.motor],
              ["Cor", vehicle.cor],
              ["Valor FIPE", money(vehicle.valorFipe)],
              ["Valor de venda", money(vehicle.valorVenda)],
              ["Opcionais", vehicle.opcionais]
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-white/10 p-4">
                <p className="text-xs uppercase text-zinc-500">{label}</p>
                <p className="mt-1 text-sm font-semibold text-zinc-100">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg border border-racing/40 bg-racing/10 p-5">
            <div className="flex items-center gap-3">
              <BadgeCheck className="text-emerald-300" />
              <div>
                <p className="font-bold">Comparativo FIPE automatico</p>
                <p className="text-sm text-zinc-400">O backend consulta a Tabela FIPE e armazena o valor de referencia no cadastro do estoque.</p>
              </div>
            </div>
          </div>
        </section>

        <form onSubmit={submit} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <div className="flex items-center gap-3">
            <Calculator className="text-champagne" />
            <h2 className="text-xl font-bold">Simular proposta</h2>
          </div>
          <div className="mt-5 space-y-3">
            <Input required placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
            <Input required placeholder="WhatsApp" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
            <Input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input type="number" placeholder="Entrada" value={form.entrada} onChange={(e) => setForm({ ...form, entrada: e.target.value })} />
            <Select value={form.parcelas} onChange={(e) => setForm({ ...form, parcelas: e.target.value })}>
              <option value="24">24 parcelas</option>
              <option value="36">36 parcelas</option>
              <option value="48">48 parcelas</option>
              <option value="60">60 parcelas</option>
            </Select>
            <Input placeholder="Mensagem" value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} />
            <Button className="w-full" type="submit"><Send size={18} /> Enviar proposta</Button>
            {sent && <p className="rounded-md bg-racing/20 px-3 py-2 text-sm text-emerald-200">Proposta enviada para o painel administrativo.</p>}
          </div>
        </form>
      </div>
    </main>
  );
}
