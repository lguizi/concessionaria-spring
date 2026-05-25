import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BadgeCheck, Banknote, CarFront, Search, ShieldCheck, Sparkles } from "lucide-react";
import { api } from "../../lib/api";
import { demoVehicles } from "../../lib/demo";
import type { Veiculo } from "../../types";
import { Button } from "../../components/ui/button";
import { Input, Select } from "../../components/ui/input";
import { VehicleCard } from "../../components/client/VehicleCard";

export function HomePage() {
  const [vehicles, setVehicles] = useState<Veiculo[]>(demoVehicles);

  useEffect(() => {
    api.get<Veiculo[]>("/public/vehicles").then(({ data }) => setVehicles(data)).catch(() => setVehicles(demoVehicles));
  }, []);

  return (
    <main>
      <section className="relative min-h-[680px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=2200&q=90"
          alt="Showroom premium"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
        <div className="relative mx-auto flex min-h-[680px] max-w-7xl flex-col justify-center px-4 pb-20 pt-16 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-zinc-200 backdrop-blur">
              <Sparkles size={16} className="text-champagne" /> Seminovos selecionados com transparencia FIPE
            </div>
            <h1 className="text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
              Lux Motors
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-200">
              Uma vitrine premium para encontrar carros revisados, com procedencia, garantia e negociacao assistida por especialistas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-10 grid gap-3 rounded-lg border border-white/15 bg-black/55 p-3 backdrop-blur-xl md:grid-cols-[1fr_1fr_1fr_1fr_auto]"
          >
            <Input placeholder="Marca" />
            <Input placeholder="Modelo" />
            <Select defaultValue="">
              <option value="">Ano</option>
              <option>2024</option>
              <option>2023</option>
              <option>2022</option>
            </Select>
            <Select defaultValue="">
              <option value="">Faixa de preco</option>
              <option>Ate R$ 120 mil</option>
              <option>R$ 120 mil a R$ 200 mil</option>
              <option>Acima de R$ 200 mil</option>
            </Select>
            <Link to="/estoque">
              <Button className="h-11 w-full md:w-auto"><Search size={18} /> Buscar</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-champagne">Curadoria</p>
            <h2 className="mt-2 text-3xl font-bold">Destaques da semana</h2>
          </div>
          <Link to="/estoque">
            <Button variant="outline">Ver estoque completo</Button>
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {vehicles.slice(0, 3).map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
      </section>

      <section id="garantia" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: ShieldCheck, title: "Garantia e procedencia", text: "Laudo cautelar, revisao e historico documental antes de entrar na vitrine." },
            { icon: Banknote, title: "Financiamento assistido", text: "Simulacao com entrada, parcelas e acompanhamento do vendedor pelo painel." },
            { icon: BadgeCheck, title: "Preco transparente", text: "Comparativo com a Tabela FIPE para facilitar uma decisao segura." }
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-white/10 bg-black/30 p-6">
              <item.icon className="text-champagne" size={28} />
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-champagne">Negociacao premium</p>
          <h2 className="mt-2 text-3xl font-bold">Escolha seu proximo carro com seguranca, transparencia e atendimento de alto padrao.</h2>
          <p className="mt-4 text-zinc-400">Compare valores com a Tabela FIPE, conheca os detalhes de cada veiculo e envie sua proposta para receber uma simulacao personalizada.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-champagne p-6 text-zinc-950">
            <CarFront size={28} />
            <p className="mt-5 text-3xl font-extrabold">{vehicles.length}+</p>
            <p className="text-sm font-semibold">veiculos ativos</p>
          </div>
          <div className="rounded-lg bg-racing p-6 text-white">
            <p className="text-3xl font-extrabold">100%</p>
            <p className="mt-5 text-sm font-semibold">com laudo e revisao</p>
          </div>
          <div className="rounded-lg bg-white p-6 text-zinc-950">
            <p className="text-3xl font-extrabold">FIPE</p>
            <p className="mt-5 text-sm font-semibold">comparativo automatico</p>
          </div>
        </div>
      </section>
    </main>
  );
}
