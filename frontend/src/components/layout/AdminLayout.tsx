import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BarChart3, Car, Handshake, LayoutDashboard, LogOut, MessageSquareText, Users } from "lucide-react";
import { useAuth } from "../../lib/auth";
import { cn } from "../../lib/utils";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/estoque", label: "Estoque", icon: Car },
  { to: "/admin/vendas", label: "Vendas", icon: Handshake },
  { to: "/admin/leads", label: "Leads", icon: MessageSquareText },
  { to: "/admin/vendedores", label: "Vendedores", icon: Users, adminOnly: true }
];

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="admin-surface min-h-screen text-zinc-950">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-zinc-200 bg-zinc-950 text-white lg:block">
        <div className="flex h-full flex-col p-5">
          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="text-lg font-bold">Lux Motors</p>
            <p className="mt-1 text-xs text-zinc-400">Painel de gestao</p>
          </div>
          <nav className="mt-8 space-y-2">
            {links.filter((item) => !item.adminOnly || user?.role === "ADMIN").map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/admin"}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white",
                  isActive && "bg-champagne text-zinc-950 hover:bg-champagne hover:text-zinc-950"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold">{user?.nome}</p>
            <p className="text-xs text-zinc-400">{user?.email}</p>
            <p className="mt-1 text-xs font-semibold uppercase text-champagne">{user?.role}</p>
            <button
              className="mt-4 flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
              onClick={() => {
                logout();
                navigate("/admin/login");
              }}
            >
              <LogOut size={16} /> Sair
            </button>
          </div>
        </div>
      </aside>
      <main className="lg:pl-72">
        <div className="border-b border-zinc-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-500">Operacao comercial</p>
              <h1 className="text-xl font-bold">Central do dono da loja</h1>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-700">
              <BarChart3 size={16} /> Caixa em tempo real
            </div>
          </div>
        </div>
        <div className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
