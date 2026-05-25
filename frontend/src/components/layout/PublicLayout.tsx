import { Link, NavLink, Outlet } from "react-router-dom";
import { Car, Menu, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#080809] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080809]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-champagne text-zinc-950">
              <Car size={22} />
            </span>
            <div>
              <p className="text-base font-bold tracking-wide">Lux Motors</p>
              <p className="text-xs text-zinc-400">Premium seminovos</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <NavLink to="/" className={({ isActive }) => isActive ? "text-champagne" : "hover:text-white"}>Home</NavLink>
            <NavLink to="/estoque" className={({ isActive }) => isActive ? "text-champagne" : "hover:text-white"}>Estoque</NavLink>
            <a href="#garantia" className="hover:text-white">Garantia</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Button variant="outline" size="sm" onClick={() => window.open("https://wa.me/5500000000000", "_blank")}>
              <MessageCircle size={16} /> WhatsApp
            </Button>
            <Link to="/admin/login">
              <Button size="sm" variant="default">
                <ShieldCheck size={16} /> Admin
              </Button>
            </Link>
          </div>
          <button className="rounded-md border border-white/10 p-2 md:hidden" aria-label="Abrir menu">
            <Menu size={20} />
          </button>
        </div>
      </header>
      <Outlet />
      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-zinc-400 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-lg font-bold text-white">Lux Motors</p>
            <p className="mt-2">Curadoria premium, laudo cautelar, transparencia FIPE e atendimento consultivo.</p>
          </div>
          <div>
            <p className="font-semibold text-white">Atendimento</p>
            <p className="mt-2">Segunda a sabado, 9h as 19h</p>
            <p>Av. das Nacoes, 1500</p>
          </div>
          <div>
            <p className="font-semibold text-white">Compra segura</p>
            <p className="mt-2">Todos os veiculos passam por inspecao, revisao e conferencia documental.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
