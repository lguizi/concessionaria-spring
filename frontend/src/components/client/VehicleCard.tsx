import { Link } from "react-router-dom";
import { Gauge, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import type { Veiculo } from "../../types";
import { money, numberBr } from "../../lib/utils";
import { Badge } from "../ui/badge";
import { DEFAULT_VEHICLE_IMAGE, vehicleImages } from "../../lib/images";

export function VehicleCard({ vehicle }: { vehicle: Veiculo }) {
  const belowFipe = Number(vehicle.valorFipe) - Number(vehicle.valorVenda);
  const cover = vehicleImages(vehicle.imagens)[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]"
    >
      <Link to={`/veiculos/${vehicle.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
          <img
            src={cover}
            alt={`${vehicle.marca} ${vehicle.modelo}`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = DEFAULT_VEHICLE_IMAGE;
            }}
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge>{vehicle.tipo}</Badge>
            {belowFipe > 0 && <Badge className="bg-racing/90 text-white">Abaixo da FIPE</Badge>}
          </div>
        </div>
        <div className="space-y-4 p-4">
          <div>
            <p className="text-sm text-zinc-400">{vehicle.ano} • {vehicle.cor}</p>
            <h3 className="mt-1 text-lg font-bold text-white">{vehicle.marca} {vehicle.modelo}</h3>
          </div>
          <div className="flex items-center justify-between text-sm text-zinc-300">
            <span className="flex items-center gap-2"><Gauge size={16} /> {numberBr(vehicle.quilometragem)} km</span>
            <span className="flex items-center gap-2"><Sparkles size={16} /> {vehicle.cambio}</span>
          </div>
          <div className="flex items-end justify-between border-t border-white/10 pt-4">
            <div>
              <p className="text-xs uppercase text-zinc-500">Preco</p>
              <p className="text-xl font-extrabold text-champagne">{money(vehicle.valorVenda)}</p>
            </div>
            <p className="text-xs text-zinc-400">FIPE {money(vehicle.valorFipe)}</p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
